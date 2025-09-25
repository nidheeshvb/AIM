import * as bootstrap from "bootstrap";

// Fixed header
document.addEventListener("DOMContentLoaded", function () {
  const mainHeader = document.querySelector(".site-header");
  if (mainHeader) {
    const stickyPoint = mainHeader.offsetTop + 200;
    const updateHeaderState = () => {
      const scrollY = window.scrollY;
      if (scrollY > stickyPoint) {
        mainHeader.classList.add("fixed-header");
      } else {
        mainHeader.classList.remove("fixed-header");
      }
    };
    updateHeaderState();
    let resizeTimeout;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(updateHeaderState, 100);
    });
    window.addEventListener("scroll", updateHeaderState);
  }
});

// Mobile menu
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const menu = document.querySelector(".header__content");
  const body = document.body;
  hamburger.addEventListener("click", () => {
    const isActive = hamburger.classList.toggle("is-active");
    menu.classList.toggle("mob-menu-active");
    body.classList.toggle("mob-menu-active");
    if (!isActive) {
      document
        .querySelectorAll("li")
        .forEach((li) => li.classList.remove("active"));
      document
        .querySelectorAll(".nav-mega-menu.sub-menu-active")
        .forEach((submenu) => submenu.classList.remove("sub-menu-active"));
    }
  });
  document.querySelectorAll(".menu-arrow").forEach((arrow) => {
    arrow.addEventListener("click", () => {
      const navDropdown = arrow.nextElementSibling;
      const parentLi = arrow.closest("li");
      if (navDropdown && navDropdown.classList.contains("sub-menu-active")) {
        navDropdown.classList.remove("sub-menu-active");
        parentLi.classList.remove("active");
      } else {
        document
          .querySelectorAll(".nav-mega-menu.sub-menu-active")
          .forEach((submenu) => submenu.classList.remove("sub-menu-active"));
        document
          .querySelectorAll("li")
          .forEach((li) => li.classList.remove("active"));
        navDropdown.classList.add("sub-menu-active");
        parentLi.classList.add("active");
      }
    });
  });
});

// Header top slider
document.addEventListener("DOMContentLoaded", function () {
  if (typeof Swiper === "undefined") return;
  new Swiper(".header-topbar .text-slider", {
    slidesPerView: 1,
    spaceBetween: 0,
    loop: true,
    centeredSlides: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: false,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    effect: "fade",
    fadeEffect: { crossFade: true },
    speed: 500,
    breakpoints: {
      640: { spaceBetween: 0 },
      768: { spaceBetween: 0 },
      1024: { spaceBetween: 0 },
    },
  });
});

// News slider
gsap.registerPlugin(ScrollTrigger);
const swiperInstances = {};
const lpNewsSlider = document.querySelector(".news-slider");
const newsSlides = document.querySelectorAll(".news-listing .swiper-slide");
const newsPagination = document.querySelector(
  ".news-slider .swiper-pagination"
);
if (lpNewsSlider && newsSlides.length > 0 && newsPagination) {
  const lpNewsSwiper = new Swiper(".news-slider", {
    slidesPerView: 1.5,
    spaceBetween: 20,
    breakpoints: {
      500: { slidesPerView: 2, spaceBetween: 13 },
      800: { slidesPerView: 3, spaceBetween: 43 },
    },
    pagination: {
      el: ".news-slider .swiper-pagination",
      clickable: true,
    },
  });
  swiperInstances["lpNewsSwiper"] = lpNewsSwiper;
  gsap.from(newsSlides, {
    scrollTrigger: {
      trigger: ".news-listing",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    ease: "power2.out",
  });
  lpNewsSwiper.on("slideChangeTransitionStart", () => {
    const activeSlide = lpNewsSwiper.slides[lpNewsSwiper.activeIndex];
    if (activeSlide) {
      gsap.fromTo(
        activeSlide,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
      );
    }
  });
}

// Hero slider
const heroSliderEl = document.querySelector(".hero-slider");
if (heroSliderEl) {
  const heroSlider = new Swiper(".hero-slider", {
    loop: true,
    speed: 500,
    autoplay: {
      delay: 6000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".hero-slider .swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".hero-slider .swiper-button-next",
      prevEl: ".hero-slider .swiper-button-prev",
    },
    on: {
      init: function () {
        animateIn(this.slides[this.activeIndex]);
        animateArrows();
      },
      slideChangeTransitionStart: function () {
        animateOut(this.slides[this.previousIndex]);
        const nextSlide = this.slides[this.activeIndex];
        gsap.set(nextSlide.querySelectorAll("h1, p, a"), { opacity: 0, y: 10 });
        gsap.set(
          ".hero-slider .swiper-button-prev, .hero-slider .swiper-button-next",
          {
            opacity: 0,
            y: 10,
          }
        );
      },
      slideChangeTransitionEnd: function () {
        animateIn(this.slides[this.activeIndex]);
        animateArrows();
      },
    },
  });
  function animateIn(slide) {
    if (!slide) return;
    const elements = slide.querySelectorAll("h1, p, a");
    gsap.to(elements, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "power3.out",
      overwrite: "auto",
    });
  }
  function animateOut(slide) {
    if (!slide) return;
    const elements = slide.querySelectorAll("h1, p, a");
    gsap.to(elements, {
      opacity: 0,
      y: -10,
      duration: 0.5,
      stagger: 0.1,
      ease: "power3.in",
      overwrite: "auto",
    });
  }
  function animateArrows() {
    gsap.to(
      ".hero-slider .swiper-button-prev, .hero-slider .swiper-button-next",
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.5,
        ease: "power2.out",
      }
    );
  }
}

// Insights slider
document.addEventListener("DOMContentLoaded", function () {
  const insightsSlider = document.querySelector(".insights-slider");
  let insightsSwiper = null;
  function initInsightsSwiper() {
    if (!insightsSlider) return;
    if (window.innerWidth < 800) {
      if (!insightsSwiper) {
        insightsSwiper = new Swiper(".insights-slider", {
          slidesPerView: 1.5,
          spaceBetween: 40,
          breakpoints: {
            500: { slidesPerView: 2, spaceBetween: 30 },
          },
          pagination: {
            el: ".insights-slider .swiper-pagination",
            clickable: true,
          },
        });
        swiperInstances["insightsSwiper"] = insightsSwiper;
      }
    } else {
      if (insightsSwiper) {
        insightsSwiper.destroy(true, true);
        insightsSwiper = null;
        delete swiperInstances["insightsSwiper"];
      }
    }
  }
  if (insightsSlider) {
    initInsightsSwiper();
    window.addEventListener("resize", () => {
      initInsightsSwiper();
    });
  }
});
gsap.registerPlugin(ScrollTrigger);
const insightsSlides = document.querySelectorAll(
  ".insights-block .swiper-slide"
);
if (insightsSlides.length > 0) {
  gsap.from(insightsSlides, {
    scrollTrigger: {
      trigger: ".insights-block",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    y: 50,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.2,
  });
}

// Pricing table slider
document.addEventListener("DOMContentLoaded", function () {
  const pricingSlider = document.querySelector(".pricing-table-slider");
  let pricingSwiper = null;
  function initPricingSwiper() {
    if (!pricingSlider) return;
    if (window.innerWidth < 800) {
      if (!pricingSwiper) {
        pricingSwiper = new Swiper(".pricing-table-slider", {
          slidesPerView: 1.2,
          spaceBetween: 0,
          breakpoints: {
            500: { slidesPerView: 1.5, spaceBetween: 14 },
          },
          pagination: {
            el: ".pricing-table-slider .swiper-pagination",
            clickable: true,
          },
        });
        swiperInstances["pricingSwiper"] = pricingSwiper;
      }
    } else {
      if (pricingSwiper) {
        pricingSwiper.destroy(true, true);
        pricingSwiper = null;
        delete swiperInstances["pricingSwiper"];
      }
    }
  }
  if (pricingSlider) {
    initPricingSwiper();
    window.addEventListener("resize", () => {
      initPricingSwiper();
    });
  }
});

// Video player
document.addEventListener("DOMContentLoaded", () => {
  const posters = document.querySelectorAll(".video-poster");
  if (!posters.length) return;
  posters.forEach((poster) => {
    poster.addEventListener("click", () => {
      const videoURL = poster.dataset.video;
      const videoType = poster.dataset.type;
      const wrapper = poster.closest(".video-wrapper");
      if (!wrapper || !videoURL || !videoType) return;
      document.querySelectorAll("video").forEach((vid) => {
        if (!vid.paused) vid.pause();
      });
      document.querySelectorAll("iframe").forEach((frame) => {
        try {
          frame.contentWindow?.postMessage(
            JSON.stringify({ event: "command", func: "pauseVideo", args: "" }),
            "*"
          );
        } catch (e) {}
      });
      let embedCode = "";
      if (videoType === "youtube") {
        const youtubeURL = new URL(videoURL, window.location.origin);
        youtubeURL.searchParams.set("enablejsapi", "1");
        embedCode = `
          <iframe src="${youtubeURL.toString()}"
                  allow="autoplay; encrypted-media"
                  allowfullscreen></iframe>
        `;
      } else if (videoType === "mp4") {
        embedCode = `
          <video controls autoplay width="100%" height="100%">
            <source src="${videoURL}" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        `;
      }
      wrapper.innerHTML = embedCode;
    });
  });
});

// Counter animation
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".count");
  if (!counters.length) return;
  const speed = 2000;
  const animateCounter = (el) => {
    let raw = el.innerText.trim();
    let target = parseFloat(raw.replace(/\./g, "").replace(",", ".")) || 0;
    let decimalPlaces = (raw.split(",")[1] || "").length;
    let startTime = null;
    function updateCounter(timestamp) {
      if (!startTime) startTime = timestamp;
      let progress = Math.min((timestamp - startTime) / speed, 1);
      let value = target * progress;
      if (decimalPlaces > 0) {
        el.innerText = value.toFixed(decimalPlaces).replace(".", ",");
      } else {
        el.innerText = Math.floor(value).toLocaleString("it-IT");
      }
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        if (decimalPlaces > 0) {
          el.innerText = target.toFixed(decimalPlaces).replace(".", ",");
        } else {
          el.innerText = target.toLocaleString("it-IT");
        }
      }
    }
    requestAnimationFrame(updateCounter);
  };
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((counter) => observer.observe(counter));
});

// GSAP animations
gsap.registerPlugin(ScrollTrigger);
const linkListItems = document.querySelectorAll(".link-list .col-6.col-md-3");
if (linkListItems.length > 0) {
  gsap.from(linkListItems, {
    scrollTrigger: {
      trigger: ".link-list",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    y: 50,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.2,
  });
}
const programListItems = document.querySelectorAll(
  ".program-listing .col-md-4"
);
if (programListItems.length > 0) {
  gsap.from(programListItems, {
    scrollTrigger: {
      trigger: ".program-listing",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    y: 50,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.2,
  });
}
const twoColsItems = document.querySelectorAll(".two-cols-block .col-md-6");
if (twoColsItems.length > 0) {
  gsap.from(twoColsItems, {
    scrollTrigger: {
      trigger: ".two-cols-block",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    y: 50,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.2,
  });
}
const downloadAppsCol = document.querySelectorAll(
  ".block-download-apps .col-md-7"
);
if (downloadAppsCol.length > 0) {
  gsap.from(downloadAppsCol, {
    scrollTrigger: {
      trigger: ".block-download-apps",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
  });
}
const downloadAppsImg = document.querySelectorAll(
  ".block-download-apps .img-holder img"
);
if (downloadAppsImg.length > 0) {
  gsap.from(downloadAppsImg, {
    scrollTrigger: {
      trigger: ".block-download-apps",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    opacity: 0,
    scale: 0.9,
    duration: 1.5,
    ease: "power2.out",
    delay: 0.2,
  });
}
const partnersHeading = document.querySelectorAll(
  ".partners-listing .heading-block"
);
if (partnersHeading.length > 0) {
  gsap.from(partnersHeading, {
    scrollTrigger: {
      trigger: ".partners-listing",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
  });
}
const partnersLogos = document.querySelectorAll(
  ".partners-listing .partner-logo img"
);
if (partnersLogos.length > 0) {
  gsap.from(partnersLogos, {
    scrollTrigger: {
      trigger: ".partners-listing",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    opacity: 0,
    scale: 0.8,
    duration: 0.6,
    ease: "back.out(1.7)",
    stagger: 0.2,
  });
}

// Accordion additional class
const accordionCollapses = document.querySelectorAll(".accordion-collapse");
if (accordionCollapses.length > 0) {
  accordionCollapses.forEach((el) => {
    el.addEventListener("show.bs.collapse", function () {
      this.closest(".accordion-item").classList.add("active-item");
    });
    el.addEventListener("hide.bs.collapse", function () {
      this.closest(".accordion-item").classList.remove("active-item");
    });
  });
}

// Custom select
const selectElements = document.querySelectorAll("select");
if (selectElements.length > 0) {
  selectElements.forEach((el) => {
    new Choices(el, {
      searchEnabled: false,
      itemSelectText: "",
    });
  });
}

// File upload
const uploadTemplateEl = document.getElementById("uploadTemplate");
const fileUploadEl = document.querySelector("#fileUpload");
if (uploadTemplateEl && fileUploadEl) {
  const customLabel = uploadTemplateEl.innerHTML;
  FilePond.create(fileUploadEl, {
    allowMultiple: true,
    maxFileSize: "5MB",
    credits: false,
    labelIdle: customLabel,
  });
}

// Phone code selector
const countrySelectEl = document.getElementById("country");
const dialCodeBox = document.getElementById("dialCode");
if (countrySelectEl) {
  const countrySelect = new Choices(countrySelectEl, {
    searchEnabled: true,
    itemSelectText: "",
    shouldSort: false,
  });
  if (dialCodeBox && countrySelectEl.selectedOptions.length) {
    const selectedOption = countrySelectEl.selectedOptions[0];
    const dial = selectedOption.getAttribute("data-dial");
    if (dial) dialCodeBox.value = dial;
  }
  countrySelectEl.addEventListener("change", function () {
    if (dialCodeBox && this.selectedOptions.length) {
      const selectedOption = this.selectedOptions[0];
      const dial = selectedOption.getAttribute("data-dial");
      dialCodeBox.value = dial || "";
    }
  });
}
