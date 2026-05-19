(function () {
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  const navbar = document.getElementById("navbar");
  if (navbar) {
    const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    onScroll();
  }

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (menuIconOpen) menuIconOpen.classList.toggle("hidden", open);
      if (menuIconClose) menuIconClose.classList.toggle("hidden", !open);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        if (menuIconOpen) menuIconOpen.classList.remove("hidden");
        if (menuIconClose) menuIconClose.classList.add("hidden");
      });
    });
  }

  const videoPlay = document.getElementById("video-play");
  const videoPlayer = document.getElementById("video-player");
  const videoThumbnail = document.getElementById("video-thumbnail");

  if (videoPlay && videoPlayer) {
    videoPlay.addEventListener("click", () => {
      videoPlayer.classList.remove("hidden");
      if (videoThumbnail) videoThumbnail.classList.add("hidden");
      const iframe = videoPlayer.querySelector("iframe");
      if (iframe && !iframe.src.includes("autoplay=1")) {
        iframe.src = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";
      }
    });
  }

  document.querySelectorAll("[data-faq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });

  function animateCounter(el) {
    const end = parseInt(el.getAttribute("data-counter"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 2000;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * end);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll("[data-counter]").forEach((el) => counterObserver.observe(el));
})();
