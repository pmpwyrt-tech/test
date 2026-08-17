document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. Lucide Icons 初期化
  // ==========================================================================
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================================================
  // 2. AOS (Animate On Scroll) 初期化
  // ==========================================================================
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });
  }

  // ==========================================================================
  // 3. Swiper.js (おすすめ名物スライダー) 初期化
  // ==========================================================================
  if (typeof Swiper !== 'undefined') {
    const pickupSwiper = new Swiper('.pickup-swiper', {
      slidesPerView: 1.15,
      spaceBetween: 20,
      centeredSlides: false,
      loop: true,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
    });
  }

  // ==========================================================================
  // 4. GLightbox (高画質モーダルプレビュー) 初期化
  // ==========================================================================
  if (typeof GLightbox !== 'undefined') {
    const lightbox = GLightbox({
      touchNavigation: true,
      loop: true,
      autoplayVideos: false,
      zoomable: true,
      skin: 'clean'
    });
  }

  // ==========================================================================
  // 5. リアルタイム営業時間判定 (10:00 - 19:00 / 日曜定休)
  // ==========================================================================
  function updateBusinessStatus() {
    const now = new Date();
    // 日本標準時 (JST) を計算
    const jstOffset = 9 * 60;
    const localOffset = now.getTimezoneOffset();
    const jstTime = new Date(now.getTime() + (jstOffset + localOffset) * 60 * 1000);

    const day = jstTime.getDay(); // 0: 日曜日
    const hour = jstTime.getHours();
    const minute = jstTime.getMinutes();
    const currentTimeInMinutes = hour * 60 + minute;

    const openTimeInMinutes = 10 * 60;      // 10:00
    const closeTimeInMinutes = 19 * 60;     // 19:00

    const isSunday = day === 0;
    const isOpen = !isSunday && (currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes);

    const headerStatusText = document.querySelector('.header-status .live-status-text');
    const headerStatusDot = document.querySelector('.header-status .status-dot');
    const infoBadge = document.querySelector('.info-table .live-status-badge');

    if (isOpen) {
      if (headerStatusText) headerStatusText.textContent = '本日営業中 (19:00まで)';
      if (headerStatusDot) headerStatusDot.classList.remove('closed');
      if (infoBadge) {
        infoBadge.textContent = '只今 営業中';
        infoBadge.classList.remove('closed');
      }
    } else {
      const closedMsg = isSunday ? '本日定休日 (日曜日)' : '営業時間外 (10:00開店)';
      if (headerStatusText) headerStatusText.textContent = closedMsg;
      if (headerStatusDot) headerStatusDot.classList.add('closed');
      if (infoBadge) {
        infoBadge.textContent = isSunday ? '本日定休日' : '営業時間外';
        infoBadge.classList.add('closed');
      }
    }
  }

  updateBusinessStatus();
  setInterval(updateBusinessStatus, 60000); // 1分ごとに更新

  // ==========================================================================
  // 6. ヘッダースクロール監視
  // ==========================================================================
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // ==========================================================================
  // 7. モバイルナビゲーション開閉
  // ==========================================================================
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isExpanded = navMenu.classList.contains('active');
      menuToggle.setAttribute('aria-expanded', isExpanded);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ==========================================================================
  // 8. メニュータブ切り替え
  // ==========================================================================
  const tabBtns = document.querySelectorAll('.tab-btn');
  const categoryPanels = document.querySelectorAll('.menu-category-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetCategory = btn.getAttribute('data-target');

      tabBtns.forEach(b => b.classList.remove('active'));
      categoryPanels.forEach(panel => panel.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(`category-${targetCategory}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
});
