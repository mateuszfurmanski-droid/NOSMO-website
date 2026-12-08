import {liveEnabled, tileTemplate} from './fleet-config.js';
import {createMap, validPosition} from './fleet-map.js';

const $ = id => document.getElementById(id);
const formatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London'
});
const statusLabel = {online: 'Online', offline: 'Offline', unknown: 'Unknown'};
const demo = [
  {id: 11, name: 'Van 01 · Leeds', code: '01', status: 'online', route: [[53.7825, -1.6124], [53.7786, -1.5838], [53.7834, -1.5557], [53.7945, -1.5463], [53.8008, -1.5491]]},
  {id: 12, name: 'Van 02 · Bradford', code: '02', status: 'online', route: [[53.7822, -1.6765], [53.7767, -1.7119], [53.7869, -1.7321], [53.7959, -1.7594]]},
  {id: 13, name: 'Van 03 · Wakefield', code: '03', status: 'offline', route: [[53.7134, -1.5534], [53.7025, -1.5404], [53.6919, -1.5207], [53.6821, -1.4979]]},
  {id: 14, name: 'Van 04 · Morley', code: '04', status: 'online', route: [[53.7298, -1.5622], [53.739, -1.5721], [53.7448, -1.5982]]}
];
const sampleTime = Date.now();
let vehicles = [];
let selectedId = null;
let filter = 'all';
let route = [];
let routeRequest;
let refreshRequest;
let signedIn = false;
let firstLoad = true;

const map = createMap({tileTemplate, onSelect: selectVehicle});

function shownVehicles() {
  return vehicles.filter(vehicle => filter === 'all' || vehicle.status === filter);
}

function formatTime(value) {
  const time = Date.parse(value);
  return Number.isFinite(time) ? formatter.format(time) + ' UK' : 'No position received';
}

function render(reframe = false) {
  const visible = shownVehicles();
  const focusedId = document.activeElement?.dataset.vehicleId;
  const list = $('vehicles');
  list.replaceChildren();
  $('vehicle-total').textContent = filter === 'all' ? vehicles.length : visible.length + ' / ' + vehicles.length;
  $('no-vehicles').hidden = visible.length > 0;
  $('no-vehicles').textContent = vehicles.length ? 'No vehicles match this filter.' : 'No vehicles assigned to this account.';
  for (const vehicle of visible) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'vehicle';
    button.dataset.vehicleId = vehicle.id;
    button.setAttribute('aria-pressed', String(vehicle.id === selectedId));
    const name = document.createElement('strong');
    name.textContent = vehicle.name;
    const badge = document.createElement('span');
    badge.className = 'status ' + vehicle.status;
    badge.textContent = statusLabel[vehicle.status];
    const date = document.createElement('small');
    date.textContent = validPosition(vehicle.position) ? 'Last GPS fix ' + formatTime(vehicle.position.fixTime) : 'No GPS position';
    button.append(name, badge, date);
    button.addEventListener('click', () => selectVehicle(vehicle.id));
    item.append(button);
    list.append(item);
    if (String(vehicle.id) === focusedId) button.focus({preventScroll: true});
  }
  const vehicle = visible.find(candidate => candidate.id === selectedId);
  $('location-summary').textContent = !vehicle ? 'Select a vehicle to see its latest position.'
    : validPosition(vehicle.position)
      ? vehicle.name + ' · Last GPS fix ' + formatTime(vehicle.position.fixTime)
      : vehicle.name + ' · No GPS position received';
  map.show(visible, route, selectedId, reframe);
}

function demoRoute(vehicle, hours) {
  const profile = demo.find(sample => sample.id === vehicle.id);
  const latest = sampleTime - (profile.status === 'offline' ? 112 : vehicle.id - 10) * 60_000;
  const recent = profile.route.map(([latitude, longitude], index) => ({
    latitude, longitude, fixTime: new Date(latest - (profile.route.length - 1 - index) * 6 * 60_000).toISOString()
  }));
  if (hours === 24) return recent;
  const earlier = recent.map(point => ({...point, fixTime: new Date(Date.parse(point.fixTime) - 48 * 3600_000).toISOString()}));
  return [...earlier, ...recent];
}

async function api(path, options) {
  const response = await fetch('/api/' + path, {cache: 'no-store', ...options});
  if (!response.ok) throw Object.assign(new Error('Request failed'), {status: response.status});
  return response.status === 204 ? null : response.json();
}

async function loadVehicles(signal) {
  if (!liveEnabled) return demo.map(vehicle => ({...vehicle, position: demoRoute(vehicle, 24).at(-1)}));
  const [devices, positions] = await Promise.all([api('devices', {signal}), api('positions', {signal})]);
  const byDevice = new Map();
  for (const point of positions) {
    if (!validPosition(point)) continue;
    const existing = byDevice.get(point.deviceId);
    if (!existing || Date.parse(point.fixTime) > Date.parse(existing.fixTime)) byDevice.set(point.deviceId, point);
  }
  return devices.map((device, index) => ({
    id: device.id,
    name: device.name,
    code: String(index + 1).padStart(2, '0'),
    status: Object.hasOwn(statusLabel, device.status) ? device.status : 'unknown',
    position: byDevice.get(device.id)
  }));
}

async function refresh() {
  refreshRequest?.abort();
  const request = new AbortController();
  refreshRequest = request;
  $('refresh').disabled = true;
  try {
    const updated = await loadVehicles(request.signal);
    if (request.signal.aborted) return;
    vehicles = updated;
    if (selectedId !== null && !shownVehicles().some(vehicle => vehicle.id === selectedId)) selectVehicle(null);
    $('fleet-message').textContent = liveEnabled
      ? 'Updated ' + formatTime(new Date().toISOString()) + ' · Refreshes every 30 seconds'
      : 'Sample fleet in West Yorkshire';
    render(firstLoad);
    firstLoad = false;
  } catch (error) {
    if (request.signal.aborted) return;
    if (error.status === 401) showLogin('Your session ended. Sign in again.');
    else $('fleet-message').textContent = vehicles.length
      ? 'Connection interrupted. Showing last received positions.'
      : 'Vehicle data unavailable. Use Refresh to try again.';
  } finally {
    if (refreshRequest === request) $('refresh').disabled = false;
  }
}

async function selectVehicle(id) {
  routeRequest?.abort();
  selectedId = id;
  route = [];
  $('clear-route').hidden = true;
  $('route-time').hidden = true;
  const vehicle = vehicles.find(candidate => candidate.id === id);
  $('route-message').textContent = vehicle ? 'Loading route…' : 'Select a vehicle to see its recorded route.';
  render();
  if (!vehicle) return;
  const request = new AbortController();
  routeRequest = request;
  try {
    const hours = Number($('period').value);
    const now = new Date();
    const query = new URLSearchParams({
      deviceId: id, from: new Date(now - hours * 3600_000).toISOString(), to: now.toISOString()
    });
    const positions = liveEnabled
      ? await api('reports/route?' + query, {signal: request.signal})
      : demoRoute(vehicle, hours);
    if (request.signal.aborted) return;
    route = positions.filter(point => validPosition(point) && Number.isFinite(Date.parse(point.fixTime)))
      .sort((a, b) => Date.parse(a.fixTime) - Date.parse(b.fixTime));
    const count = route.length;
    $('route-message').textContent = vehicle.name + (count ? ' · ' + count + ' recorded GPS ' + (count === 1 ? 'point' : 'points') : ' · No recorded positions in this period');
    $('clear-route').hidden = !count;
    if (count) {
      $('route-time').textContent = formatTime(route[0].fixTime) + ' to ' + formatTime(route.at(-1).fixTime);
      $('route-time').hidden = false;
    }
    render(count ? 'route' : false);
  } catch (error) {
    if (request.signal.aborted) return;
    if (error.status === 401) showLogin('Your session ended. Sign in again.');
    else $('route-message').textContent = 'Route unavailable. Select the vehicle to retry.';
  }
}

function showLogin(message = '') {
  signedIn = false;
  refreshRequest?.abort();
  routeRequest?.abort();
  vehicles = [];
  selectedId = null;
  route = [];
  filter = 'all';
  for (const button of $('filters').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  $('vehicles').replaceChildren();
  $('fleet-message').textContent = 'Loading vehicles…';
  $('location-summary').textContent = '';
  $('route-message').textContent = 'Select a vehicle to see its recorded route.';
  $('route-time').textContent = '';
  $('route-time').hidden = true;
  $('clear-route').hidden = true;
  $('vehicle-total').textContent = '';
  map.show([], [], null, true);
  $('dashboard').hidden = true;
  $('sign-out').hidden = true;
  $('login-panel').hidden = false;
  $('login-message').textContent = message;
  firstLoad = true;
}

function showDashboard() {
  signedIn = true;
  $('dashboard').hidden = false;
  $('login-panel').hidden = true;
  $('sign-out').hidden = !liveEnabled;
  refresh();
}

$('refresh').addEventListener('click', refresh);
$('period').addEventListener('change', () => selectVehicle(selectedId));
$('clear-route').addEventListener('click', () => {
  $('period').focus();
  selectVehicle(null);
  render(true);
});
$('filters').addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  filter = button.dataset.filter;
  for (const candidate of $('filters').querySelectorAll('button')) {
    candidate.setAttribute('aria-pressed', String(candidate === button));
  }
  if (selectedId !== null && !shownVehicles().some(vehicle => vehicle.id === selectedId)) selectVehicle(null);
  render(true);
});

if (liveEnabled) {
  $('mode').textContent = 'Fleet account';
  $('offer-link').hidden = true;
  $('fleet-brand').href = './';
  $('login').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button');
    const password = form.elements.password;
    button.disabled = true;
    $('login-message').textContent = 'Signing in…';
    try {
      await api('session', {method: 'POST', body: new URLSearchParams(new FormData(form))});
      showDashboard();
    } catch (error) {
      $('login-message').textContent = error.status === 401 ? 'Check your email and password.' : error.status === 403 ? 'Use a fleet viewer account.' : 'Sign-in unavailable. Try again shortly.';
    } finally {
      password.value = '';
      button.disabled = false;
    }
  });
  $('sign-out').addEventListener('click', async () => {
    $('sign-out').disabled = true;
    try {
      await api('session', {method: 'DELETE'});
      showLogin();
    } catch (error) {
      if (error.status === 401 || error.status === 404) showLogin();
      else $('fleet-message').textContent = 'Sign-out could not connect. Try again.';
    } finally {
      $('sign-out').disabled = false;
    }
  });
  try {
    await api('session');
    showDashboard();
  } catch (error) {
    showLogin([401, 404].includes(error.status) ? '' : 'Sign-in service unavailable. Try again shortly.');
  }
  setInterval(() => {
    if (signedIn && !document.hidden) refresh();
  }, 30_000);
} else {
  showDashboard();
}
