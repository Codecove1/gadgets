document.addEventListener('DOMContentLoaded', () => {
  const gadgetGrid = document.getElementById('gadget-grid');

  fetch('/api/gadgets')
    .then(response => response.json())
    .then(gadgets => {
      gadgets.forEach(gadget => {
        const card = document.createElement('div');
        card.className = 'gadget-card';

        const image = document.createElement('img');
        image.src = gadget.imageUrl;
        image.alt = gadget.name;

        const name = document.createElement('h3');
        name.textContent = gadget.name;

        const type = document.createElement('p');
        type.textContent = gadget.type;

        const price = document.createElement('p');
        price.textContent = `$${gadget.price.toFixed(2)}`;
        price.className = 'gadget-price';

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(type);
        card.appendChild(price);

        // Add click event to navigate to detail page
        card.addEventListener('click', () => {
          window.location.href = `detail.html?id=${gadget.id}`;
        });

        gadgetGrid.appendChild(card);
      });
    })
    .catch(error => console.error('Error fetching gadgets:', error));
});
