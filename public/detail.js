document.addEventListener('DOMContentLoaded', () => {
  const gadgetDetailContainer = document.getElementById('gadget-detail-container');
  const gadgetId = new URLSearchParams(window.location.search).get('id');

  if (gadgetId) {
    fetch(`/api/gadgets/${gadgetId}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Gadget not found');
        }
        return response.json();
      })
      .then(gadget => {
        gadgetDetailContainer.innerHTML = `
          <div class="gadget-detail">
            <img src="${gadget.imageUrl}" alt="${gadget.name}">
            <div class="gadget-info">
              <h2>${gadget.name}</h2>
              <p><strong>Brand:</strong> ${gadget.brand}</p>
              <p><strong>Type:</strong> ${gadget.type}</p>
              <p>This is a detailed description of the ${gadget.name}. It is a high-quality product from ${gadget.brand}, perfect for all your needs.</p>
            </div>
          </div>
        `;
      })
      .catch(error => {
        gadgetDetailContainer.innerHTML = `<p>${error.message}</p>`;
      });
  } else {
    gadgetDetailContainer.innerHTML = '<p>No gadget ID provided.</p>';
  }
});
