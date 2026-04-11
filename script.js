document.addEventListener('DOMContentLoaded', () => {
  const tabBar = document.querySelector('.tab-bar');
  const tabPill = document.querySelector('.tab-pill');
  const tabItems = document.querySelectorAll('.tab-item');
  const subMenu = document.querySelector('.sub-menu');
  const subMenuPill = document.querySelector('.sub-menu-pill');
  const subMenuItems = document.querySelectorAll('.sub-menu-item');

  // Move the tab bar pill to a given tab
  function moveTabPill(tab) {
    tabPill.style.left = tab.offsetLeft + 'px';
    tabPill.style.width = tab.offsetWidth + 'px';
  }

  // Move the sub-menu pill to a given item
  function moveSubPill(item) {
    subMenuPill.style.left = item.offsetLeft + 'px';
    subMenuPill.style.width = item.offsetWidth + 'px';
  }

  // Tab click handler
  tabItems.forEach(tab => {
    tab.addEventListener('click', () => {
      tabItems.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      moveTabPill(tab);

      // Toggle sub-menu
      if (tab.dataset.submenu === 'true') {
        subMenu.classList.add('visible');
      } else {
        subMenu.classList.remove('visible');
      }
    });
  });

  // Sub-menu item click handler
  subMenuItems.forEach(item => {
    item.addEventListener('click', () => {
      subMenuItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      moveSubPill(item);
    });
  });

  // Initialize positions
  const activeTab = document.querySelector('.tab-item.active');
  if (activeTab) {
    moveTabPill(activeTab);
    if (activeTab.dataset.submenu === 'true') {
      subMenu.classList.add('visible');
    }
  }

  const activeSubItem = document.querySelector('.sub-menu-item.active');
  if (activeSubItem) {
    // Small delay so the sub-menu is rendered before measuring
    requestAnimationFrame(() => {
      moveSubPill(activeSubItem);
    });
  }

  // Recalculate on resize
  window.addEventListener('resize', () => {
    const currentTab = document.querySelector('.tab-item.active');
    if (currentTab) moveTabPill(currentTab);
    const currentSub = document.querySelector('.sub-menu-item.active');
    if (currentSub) moveSubPill(currentSub);
  });
});
