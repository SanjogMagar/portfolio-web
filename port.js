// Tab switching functionality
const tabs = document.querySelectorAll('.Tabbutton');
const cards = document.querySelectorAll('.card');

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    document.querySelector('.Tabbutton.active').classList.remove('active');
    tab.classList.add('active');

    // Optional: Update the cards based on the active tab (if necessary)
  });
});