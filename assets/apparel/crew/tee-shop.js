function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function mountTeeShop(dialog) {
  const form = dialog.querySelector('form');
  const title = dialog.querySelector('h2');
  const photo = dialog.querySelector('img');
  const colour = dialog.querySelector('#tee-colour');
  const sizes = dialog.querySelector('#tee-sizes');
  const note = dialog.querySelector('#tee-note');
  const action = dialog.querySelector('#tee-action');
  const price = dialog.querySelector('#tee-price');
  let activeProduct;

  function open(product) {
    activeProduct = product;
    title.textContent = product.name;
    photo.src = product.image;
    colour.textContent = product.colour;
    note.textContent = product.note;
    action.textContent = product.action;
    price.textContent = product.price;
    sizes.replaceChildren(...product.sizes.map(size => {
      const option = element('label', 'tee-size');
      const input = element('input');
      input.type = 'radio';
      input.name = 'size';
      input.value = size;
      input.required = true;
      input.checked = product.sizes.length === 1;
      option.append(input, element('span', '', size));
      return option;
    }));
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  dialog.querySelector('#tee-close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    window.location.assign(activeProduct.order(form.elements.size.value));
  });

  return product => {
    const card = element('article', 'tee-card');
    card.dataset.tee = product.id;
    const media = element('div', 'tee-card-media');
    const details = element(product.openDetails ? 'button' : 'a', 'photo-zoom');
    details.setAttribute('aria-label', 'View ' + product.name);
    if (product.openDetails) {
      details.type = 'button';
      details.setAttribute('aria-haspopup', 'dialog');
      details.onclick = () => product.openDetails(details);
    } else {
      details.href = product.details;
    }
    const image = element('img');
    image.src = product.image;
    image.alt = product.imageAlt || '';
    image.loading = 'lazy';
    image.decoding = 'async';
    details.append(image);
    const quick = element('button', 'tee-quick');
    quick.type = 'button';
    quick.setAttribute('aria-label', 'Choose size for ' + product.name);
    quick.setAttribute('aria-haspopup', 'dialog');
    quick.setAttribute('aria-controls', dialog.id);
    quick.onclick = () => open(product);
    media.append(details, quick);
    card.append(media, element('h3', '', product.name), element('p', 'tee-card-price', product.price));
    return card;
  };
}
