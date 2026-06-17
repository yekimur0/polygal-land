document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".po-colors__tab");
  const displayImg = document.querySelector(".po-colors__display img");

  if (tabs.length > 0 && displayImg) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("po-colors__tab--active"));
        tab.classList.add("po-colors__tab--active");
        const newSrc = tab.getAttribute("data-image");
        if (newSrc) displayImg.src = newSrc;
      });
    });
  }

  const popularSlider = new Swiper(".po-popular__slider", {
    slidesPerView: 1,
    spaceBetween: 20,
    navigation: {
      nextEl: ".po-popular__next",
      prevEl: ".po-popular__prev",
    },
    breakpoints: {
      576: {
        slidesPerView: 1,
      },
      992: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 4,
      },
    },
  });

  // Quiz Logic
  const quizSteps = document.querySelectorAll(".po-quiz__step");
  const btnNext = document.querySelectorAll(".po-quiz__btn-next");
  const btnPrev = document.querySelectorAll(".po-quiz__btn-prev");
  const iconItems = document.querySelectorAll(".po-quiz__icon-item");

  // Step switching
  btnNext.forEach((btn) => {
    btn.addEventListener("click", () => {
      const currentStep = btn.closest(".po-quiz__step");
      const nextStep = currentStep.nextElementSibling;
      if (nextStep && nextStep.classList.contains("po-quiz__step")) {
        currentStep.classList.remove("po-quiz__step--active");
        nextStep.classList.add("po-quiz__step--active");
      }
    });
  });

  btnPrev.forEach((btn) => {
    btn.addEventListener("click", () => {
      const currentStep = btn.closest(".po-quiz__step");
      const prevStep = currentStep.previousElementSibling;
      if (prevStep && prevStep.classList.contains("po-quiz__step")) {
        currentStep.classList.remove("po-quiz__step--active");
        prevStep.classList.add("po-quiz__step--active");
      }
    });
  });

  // Icon selection
  iconItems.forEach((item) => {
    item.addEventListener("click", () => {
      iconItems.forEach((i) =>
        i.classList.remove("po-quiz__icon-item--active"),
      );
      item.classList.add("po-quiz__icon-item--active");
    });
  });

  // Custom Selects
  const selectWrappers = document.querySelectorAll(".po-quiz__select-wrapper");

  selectWrappers.forEach((wrapper) => {
    const select = wrapper.querySelector(".po-quiz__select-custom");
    const options = wrapper.querySelectorAll(".po-quiz__option");

    select.addEventListener("click", (e) => {
      e.stopPropagation();
      // Close other selects
      selectWrappers.forEach((w) => {
        if (w !== wrapper) w.classList.remove("po-quiz__select-wrapper--open");
      });
      wrapper.classList.toggle("po-quiz__select-wrapper--open");
    });

    options.forEach((option) => {
      option.addEventListener("click", () => {
        // Handle active state for grid options
        if (
          wrapper.classList.contains("po-quiz__select-wrapper--grid") ||
          wrapper.classList.contains("po-quiz__select-wrapper--colors")
        ) {
          options.forEach((opt) =>
            opt.classList.remove("po-quiz__option--active"),
          );
          option.classList.add("po-quiz__option--active");
        }

        const text = option.querySelector("span")
          ? option.querySelector("span").textContent
          : option.textContent;
        select.textContent = text;
        wrapper.classList.remove("po-quiz__select-wrapper--open");
      });
    });
  });

  // Close selects on outside click
  document.addEventListener("click", () => {
    selectWrappers.forEach((w) =>
      w.classList.remove("po-quiz__select-wrapper--open"),
    );
  });

  // FAQ Accordion Logic
  const faqItems = document.querySelectorAll(".po-faq__item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".po-faq__question");
    question.addEventListener("click", () => {
      const isActive = item.classList.contains("po-faq__item--active");
      faqItems.forEach((i) => i.classList.remove("po-faq__item--active"));
      if (!isActive) {
        item.classList.add("po-faq__item--active");
      }
    });
  });
});
