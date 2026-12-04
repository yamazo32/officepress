//
// トップページへの矢印がフェードイン
//
(() => {
  const pagetop = document.querySelector(".pagetop");
  const goTop = document.querySelector(".go-top");
  if (!pagetop) return;

  const threshold = 500;
  let ticking = false;

  const togglePagetop = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    pagetop.classList.toggle("is-visible", scrollY > threshold);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(togglePagetop);
        ticking = true;
      }
    },
    { passive: true },
  );

  togglePagetop();

  if (goTop) {
    goTop.addEventListener("click", (event) => {
      event.preventDefault();
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }
})();

// jQuery(function() {
//     var pagetop = jQuery('.pagetop');
//     jQuery(window).scroll(function () {
//         if (jQuery(window).scrollTop() > 500) {
//             pagetop.fadeIn();
//         } else {
//             pagetop.fadeOut();
//         }
//     });
//     var gotop = jQuery('.go-top');
//     gotop.click(function () {
//         jQuery('body, html').animate({ scrollTop: 0 }, 500);
//         return false;
//     });
// });


//
// ぱんくずが上部に張り付く用
//
(() => {
  const sentinel = document.querySelector(".sticky-sentinel");
  const target = document.querySelector(".breadcrumb-sticky");
  if (!sentinel || !target) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      // sentinel が上端より上に抜けて見えなくなったら張り付き状態
      const isStuck = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      target.classList.toggle("is-sticky", isStuck);
    },
    { threshold: [0] },
  );

  observer.observe(sentinel);
})();
