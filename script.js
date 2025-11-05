document.addEventListener('DOMContentLoaded', () => {
  // --- Dark Mode ---
  const darkModeToggle = document.getElementById('dark-mode-toggle');
  const htmlElement = document.documentElement;

  darkModeToggle.addEventListener('click', () => {
    // 1. Toggle the 'dark' class on the root <html> element.
    htmlElement.classList.toggle('dark');

    // 2. Save the user's preference to localStorage.
    localStorage.setItem('darkMode', htmlElement.classList.contains('dark'));

    // 3. IMPORTANT: Force the Tailwind CDN script to re-evaluate the styles.
    // This is the critical step that was missing. It tells Tailwind to look
    // for the class change and apply the correct 'dark:' utility classes.
    tailwind.config.darkMode = 'class';
    tailwind.config.media = false; // This is often needed when toggling
  });

  // --- Add Plant Modal ---
  const addPlantBtn = document.getElementById('add-plant-btn');
  const addPlantModal = document.getElementById('add-plant-modal');
  const closeModalBtn = document.getElementById('modal-close-btn');
  const cancelModalBtn = document.getElementById('modal-cancel-btn');
  const addPlantForm = document.getElementById('add-plant-form');

  const openModal = () => addPlantModal.classList.remove('hidden');
  const closeModal = () => addPlantModal.classList.add('hidden');

  addPlantBtn.addEventListener('click', openModal);
  closeModalBtn.addEventListener('click', closeModal);
  cancelModalBtn.addEventListener('click', closeModal);

  // Close modal if clicking outside of it
  addPlantModal.addEventListener('click', (event) => {
    if (event.target === addPlantModal) {
      closeModal();
    }
  });

  // --- Add New Plant Functionality ---
  addPlantForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const plantName = document.getElementById('plant-name').value;
    const wateringDays = document.getElementById('watering-days').value;
    const plantGrid = document.getElementById('plant-grid');

    const newPlantCard = `
      <div class="plant-card group overflow-hidden rounded-xl border border-stone-200 bg-white shadow-lg transition-all hover:shadow-xl dark:border-gray-700 dark:bg-gray-800">
        <div class="flex h-48 w-full items-center justify-center bg-stone-200 dark:bg-gray-700">
          <span class="material-icons-outlined text-5xl text-stone-400">add_photo_alternate</span>
        </div>
        <div class="p-4">
          <h4 class="mb-1 text-lg font-semibold text-stone-800 group-hover:text-green-600">${plantName}</h4>
          <p class="flex items-center text-sm text-stone-600">
            <span class="material-icons-outlined mr-1.5 text-base text-blue-500">water_drop</span>
            Water in ${wateringDays} days
          </p>
        </div>
      </div>
    `;

    plantGrid.insertAdjacentHTML('beforeend', newPlantCard);
    addPlantForm.reset();
    closeModal();
  });

  // --- Search Functionality ---
  const searchInput = document.getElementById('search-input');
  const searchInputMobile = document.getElementById('search-input-mobile');

  const filterPlants = (searchTerm) => {
    const plantCards = document.querySelectorAll('.plant-card');
    const term = searchTerm.toLowerCase();

    plantCards.forEach((card) => {
      const title = card.querySelector('h4').textContent.toLowerCase();
      // Use the 'hidden' class instead of manipulating the display style directly.
      // This prevents conflicts with Tailwind's grid system.
      const isMatch = title.includes(term);
      card.classList.toggle('hidden', !isMatch);
    });
  };

  searchInput.addEventListener('input', (e) => filterPlants(e.target.value));
  searchInputMobile.addEventListener('input', (e) => filterPlants(e.target.value));
});