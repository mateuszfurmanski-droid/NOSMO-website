# NOSMO Fleet GPS

The shop page is at [assets/apparel/crew/fleet-gps/](../../assets/apparel/crew/fleet-gps/). It publishes pilot information and composes a customer-controlled email to the existing NOSMO inbox. Its public demo uses four sample vans. It does not accept orders or payments.

## Run the demo locally

From the repository root, run:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080/assets/apparel/crew/fleet-gps/. The demo uses OpenStreetMap raster tiles with attribution. The shop preview shows demo data.

## Connect a pilot fleet

Use Node.js 24 and a dedicated HTTPS origin for the private dashboard. Configure an existing Traccar server on a private admin network and point the test FMC920 at its Teltonika device listener. Verify the settings against the [manufacturer](https://www.teltonika-gps.com/products/trackers/basic/fmc920) and [Traccar device list](https://www.traccar.org/devices/). Use an unlocked unit and confirm the IoT data plan, UK coverage, installation and commercial terms before quoting. HTTPS on the web dashboard is separate from the tracker uplink. For production confirm a private APN, VPN or a supported encrypted tracker configuration. Keep the Traccar admin web interface private.

    FLEET_ORIGIN=https://fleet.example.com \
    TRACCAR_URL=http://127.0.0.1:8082 \
    FLEET_PORT=8090 \
    node integrations/fleet-gps/server.mjs

Proxy the app origin to port 8090 through an HTTPS reverse proxy, with rate limiting on sign-in. Keep access logs free of report query strings and cookies. The gateway only exposes the Traccar session, devices, positions and route report endpoints and passes through the user's own session. Create a separate standard **Read Only** user per fleet operator, with User Limit set to zero and access only to that company's devices. Create and assign devices from the private Traccar admin console. Never share an administrator or cross-company account.

For live maps, configure a licensed or self-hosted tile service on the same origin under /map-tiles/. Set FLEET_TILE_TEMPLATE to /map-tiles/{z}/{x}/{y}.png. Configure the proxy to serve the tiles and confirm on-map attribution for the selected service. With no tile service configured the dashboard plots GPS points and journeys on a grid.

### Before accepting orders

- Confirm unlocked hardware, SIM/data, UK direct fulfilment and a fitting partner. Quote hardware and fitting separately from the monthly app and data service.
- On a company-owned test van log first fix, ignition on/off, lost signal, reconnection and route recovery. Check permission separation with two real Traccar test accounts and verify login, sign-out and mobile layout.
- Agree the monitoring purpose and retention with the fleet operator. Inform drivers and passengers. If private use is allowed, configure and prove that switching to private mode stops position collection, including queued uploads, before enrolling those vehicles. See the [ICO vehicle monitoring guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/specific-data-protection-considerations-for-different-ways-or-methods-of-monitoring-workers/#can-we-monitor-work-vehicles).
