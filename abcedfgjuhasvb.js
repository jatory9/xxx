document.addEventListener("DOMContentLoaded", function() {
  const searchToggleBtn = document.querySelector('.mobile-search-toggle');
  const searchContainer = document.querySelector('.search-container');
  const searchWrapper = document.querySelector('.search-wrapper');
  const mobileSearchWrapper = document.querySelector('.mobile-search-wrapper');
  const conResu = document.getElementById('conResu');
  const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
  const sidebar = document.querySelector('.sidebar');

  let isSearchVisible = false;
  let wasMobile = window.innerWidth <= 768;
  let wasResultsActive = false;

  const restoreToDesktop = () => {
    searchWrapper.insertBefore(searchContainer, searchWrapper.querySelector('#conResu'));
    mobileSearchWrapper.classList.remove('active');
    isSearchVisible = false;
  };

  const toggleResults = (visible) => {
    conResu.classList.toggle('active', visible);
  };

  searchToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // evita que el clic cierre de inmediato
    if (sidebar.classList.contains('sidebar-open')) {
      sidebar.classList.remove('sidebar-open');
    }

    if (!isSearchVisible) {
      mobileSearchWrapper.appendChild(searchContainer);
      mobileSearchWrapper.classList.add('active');
      isSearchVisible = true;
      toggleResults(false);
    } else {
      mobileSearchWrapper.classList.remove('active');
      restoreToDesktop();
      toggleResults(false);
    }
  });

  window.addEventListener('resize', (() => {
    let timeout;
    return () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        const isMobile = window.innerWidth <= 768;
        if (isMobile !== wasMobile) {
          wasResultsActive = conResu.classList.contains('active');
          if (!isMobile && mobileSearchWrapper.contains(searchContainer)) {
            restoreToDesktop();
            if (wasResultsActive) toggleResults(true);
          }
          if (isMobile) toggleResults(false);
          wasMobile = isMobile;
        }
      }, 100); 
    };
  })());

  const images = document.querySelectorAll('.lazy-img');
  images.forEach(img => {
    if (img.complete) {
      removeSkeleton(img);
    } else {
      img.addEventListener('load', () => removeSkeleton(img));
    }
  });

  function removeSkeleton(img) {
    img.classList.add('loaded');
    const skeleton = img.previousElementSibling;
    if (skeleton && skeleton.classList.contains('skeleton')) {
      skeleton.remove();
    }
  }

  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // evita cierre inmediato
    sidebar.classList.toggle('sidebar-open');

    if (mobileSearchWrapper.classList.contains('active')) {
      mobileSearchWrapper.classList.remove('active');
      conResu.classList.remove('active');
      isSearchVisible = false;
    }
  });

  // 🔹 Detectar clics fuera del sidebar y buscador para cerrarlos
  document.addEventListener('click', (e) => {
    const clickedInsideSidebar = sidebar.contains(e.target) || mobileMenuBtn.contains(e.target);
    const clickedInsideSearch = mobileSearchWrapper.contains(e.target) || searchToggleBtn.contains(e.target);

    if (!clickedInsideSidebar && sidebar.classList.contains('sidebar-open')) {
      sidebar.classList.remove('sidebar-open');
    }

    if (!clickedInsideSearch && mobileSearchWrapper.classList.contains('active')) {
      mobileSearchWrapper.classList.remove('active');
      restoreToDesktop();
      toggleResults(false);
    }
  });

  document.addEventListener("contextmenu", e => e.preventDefault());
  document.addEventListener("keydown", function(e) {
    const forbidden =
      (e.ctrlKey && ['s','u','p'].includes(e.key.toLowerCase())) || 
      (e.ctrlKey && e.shiftKey && ['i','j','c'].includes(e.key.toLowerCase())) ||
      (e.key === 'F12'); 

    if (forbidden) {
      e.preventDefault();
      e.stopPropagation();
      alert("🚫 Esta acción está deshabilitada en este sitio.");
    }
  });

  // 🔒 Evita el uso de console.log
  (function() {
    let check = function() {
      if (window.console && console.log) {
        console.log = function() {};
      }
      setTimeout(check, 2000);
    };
    check();
  })();
});
