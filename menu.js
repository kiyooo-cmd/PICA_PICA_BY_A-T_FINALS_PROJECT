const modal = document.getElementById('menuModal');
const closeBtn = document.getElementById('closeMenuModal');
const openButtons = document.querySelectorAll('.open-modal-btn');

const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescOne = document.getElementById('modalDescOne');
const modalDescTwo = document.getElementById('modalDescTwo');
const modalPrice = document.getElementById('modalPrice');

function openMenuModal(button) {
  const title = button.dataset.title || '';
  const image = button.dataset.image || '';
  const descOne = button.dataset.descOne || '';
  const descTwo = button.dataset.descTwo || '';
  const price = button.dataset.price || '';

  modalTitle.textContent = title;
  modalImage.src = image;
  modalImage.alt = title;
  modalDescOne.textContent = descOne;
  modalDescTwo.textContent = descTwo;
  modalPrice.textContent = price;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeMenuModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

openButtons.forEach((button) => {
  button.addEventListener('click', () => {
    openMenuModal(button);
  });
});

closeBtn.addEventListener('click', closeMenuModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeMenuModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) {
    closeMenuModal();
  }
});