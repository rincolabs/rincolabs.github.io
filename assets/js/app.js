const hazorTools = [
  {
    image: "/assets/images/hazor-studio-ai-select-subject.webp",
    alt: "AI subject selection in Hazor Studio",
    width: 1125,
    height: 863,
  },
  {
    image: "/assets/images/hazor-studio-ai-remove-background.webp",
    alt: "Background removal in Hazor Studio",
    width: 1125,
    height: 863,
  },
  {
    image: "/assets/images/hazor-studio-upscaling-preview-02.webp",
    alt: "AI upscaling result in Hazor Studio",
    width: 600,
    height: 460,
  },
  {
    image: "/assets/images/hazor-studio-generative-fill-preview-02.webp",
    alt: "Generative Fill result in Hazor Studio",
    width: 600,
    height: 460,
  },
  {
    image: "/assets/images/hazor-studio-ai-workflow-preview-02.webp",
    alt: "AI editing assistant workflow in Hazor Studio",
    width: 600,
    height: 460,
  },
];

const initHazorToolShowcase = () => {
  const buttons = Array.from(document.querySelectorAll(".hz-tool"));
  const previewImage = document.querySelector("#hz-preview-image");

  if (buttons.length === 0 || !previewImage) {
    return;
  }

  let currentIndex = 0;
  let timer;

  const show = (index) => {
    currentIndex = index;

    buttons.forEach((button, buttonIndex) => {
      const isActive = buttonIndex === index;
      const descriptionElement = button.querySelector(".hz-desc");
      const progressBar = button.parentElement?.querySelector(".hz-bar");

      button.setAttribute("aria-pressed", String(isActive));
      button.style.color = isActive ? "#f2f4f8" : "#7d8598";

      if (descriptionElement) {
        descriptionElement.style.display = isActive ? "block" : "none";
      }

      if (progressBar) {
        progressBar.style.display = isActive ? "block" : "none";
        progressBar.style.animation = "none";
        void progressBar.offsetWidth;
        progressBar.style.animation = "hz-progress 7s linear both";
      }
    });

    const tool = hazorTools[index];
    previewImage.src = tool.image;
    previewImage.dataset.hzFullSrc = tool.image;
    previewImage.alt = tool.alt;
    previewImage.setAttribute(
      "aria-label",
      `Open fullscreen image: ${tool.alt}`,
    );
    previewImage.width = tool.width;
    previewImage.height = tool.height;
  };

  const start = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      show((currentIndex + 1) % hazorTools.length);
    }, 7000);
  };

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      show(index);
      start();
    });
  });

  show(0);
  start();
};

initHazorToolShowcase();

const normalizePlatform = () => {
  const platform =
    navigator.userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent ||
    "";
  const userAgent = navigator.userAgent || "";
  const value = `${platform} ${userAgent}`.toLowerCase();

  if (value.includes("win")) {
    return "windows";
  }

  if (value.includes("mac")) {
    return "macos";
  }

  if (value.includes("linux") || value.includes("x11")) {
    return "linux";
  }

  return "linux";
};

const initHazorOsDownload = () => {
  const buttons = Array.from(
    document.querySelectorAll(".js-os-download-button"),
  );

  if (buttons.length === 0) {
    return;
  }

  const platform = normalizePlatform();

  buttons.forEach((button) => {
    const label = button.dataset[`${platform}Label`];

    if (label) {
      const icon = button.querySelector("[aria-hidden='true']");
      button.textContent = "";

      if (icon) {
        button.append(icon, " ");
      }

      button.append(label);
    }
  });
};

initHazorOsDownload();

const initHazorImageViewer = () => {
  const sourceImages = Array.from(
    document.querySelectorAll(".js-hz-image-viewer"),
  );

  if (sourceImages.length === 0) {
    return;
  }

  const viewer = document.createElement("div");
  viewer.className = "hz-image-viewer";
  viewer.hidden = true;
  viewer.setAttribute("role", "dialog");
  viewer.setAttribute("aria-modal", "true");
  viewer.setAttribute("aria-label", "Fullscreen image viewer");
  viewer.innerHTML = `
    <div class="hz-image-viewer__viewport">
      <div class="hz-image-viewer__stage">
        <img class="hz-image-viewer__image" alt="" />
      </div>
    </div>
    <div class="hz-image-viewer__controls">
      <button
        type="button"
        class="hz-image-viewer__control hz-image-viewer__size"
        aria-label="View image at actual size"
        aria-pressed="false"
      >1:1</button>
      <button
        type="button"
        class="hz-image-viewer__control hz-image-viewer__close"
        aria-label="Close fullscreen image viewer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12"></path>
          <path d="M18 6L6 18"></path>
        </svg>
      </button>
    </div>
  `;
  document.body.append(viewer);

  const viewport = viewer.querySelector(".hz-image-viewer__viewport");
  const viewerImage = viewer.querySelector(".hz-image-viewer__image");
  const sizeButton = viewer.querySelector(".hz-image-viewer__size");
  const closeButton = viewer.querySelector(".hz-image-viewer__close");
  const controls = viewer.querySelector(".hz-image-viewer__controls");

  if (!viewport || !viewerImage || !sizeButton || !closeButton || !controls) {
    viewer.remove();
    return;
  }

  let previousFocus = null;

  const centerActualSize = () => {
    if (!viewer.classList.contains("is-actual-size")) {
      return;
    }

    viewport.scrollLeft = Math.max(
      0,
      (viewport.scrollWidth - viewport.clientWidth) / 2,
    );
    viewport.scrollTop = Math.max(
      0,
      (viewport.scrollHeight - viewport.clientHeight) / 2,
    );
  };

  const setActualSize = (isActualSize) => {
    viewer.classList.toggle("is-actual-size", isActualSize);
    sizeButton.setAttribute("aria-pressed", String(isActualSize));
    sizeButton.textContent = isActualSize ? "Fit" : "1:1";
    sizeButton.setAttribute(
      "aria-label",
      isActualSize ? "Fit image to screen" : "View image at actual size",
    );

    window.requestAnimationFrame(() => {
      if (isActualSize) {
        centerActualSize();
      } else {
        viewport.scrollTo(0, 0);
      }
    });
  };

  const closeViewer = () => {
    if (viewer.hidden) {
      return;
    }

    viewer.hidden = true;
    document.documentElement.classList.remove("hz-image-viewer-open");
    viewerImage.removeAttribute("src");
    viewerImage.alt = "";
    setActualSize(false);

    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus();
    }
  };

  const openViewer = (sourceImage) => {
    const fullSource = sourceImage.dataset.hzFullSrc || sourceImage.src;

    if (!fullSource) {
      return;
    }

    previousFocus = sourceImage;
    viewerImage.src = fullSource;
    viewerImage.alt = sourceImage.alt || "Hazor Studio image preview";
    setActualSize(false);
    viewer.hidden = false;
    document.documentElement.classList.add("hz-image-viewer-open");
    closeButton.focus();
  };

  sourceImages.forEach((sourceImage) => {
    const accessibleDescription =
      sourceImage.alt || "Hazor Studio image preview";

    sourceImage.tabIndex = 0;
    sourceImage.setAttribute("role", "button");
    sourceImage.setAttribute(
      "aria-label",
      `Open fullscreen image: ${accessibleDescription}`,
    );
    sourceImage.addEventListener("click", () => openViewer(sourceImage));
    sourceImage.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }

      event.preventDefault();
      openViewer(sourceImage);
    });
  });

  sizeButton.addEventListener("click", () => {
    setActualSize(!viewer.classList.contains("is-actual-size"));
  });
  closeButton.addEventListener("click", closeViewer);
  viewerImage.addEventListener("load", centerActualSize);
  viewerImage.addEventListener("dragstart", (event) => event.preventDefault());
  viewer.addEventListener("click", (event) => {
    const clickedElement = event.target;

    if (
      clickedElement instanceof Element &&
      !clickedElement.closest(".hz-image-viewer__image") &&
      !clickedElement.closest(".hz-image-viewer__controls")
    ) {
      closeViewer();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (viewer.hidden) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeViewer();
      return;
    }

    if (event.key !== "Tab") {
      return;
    }

    const focusableControls = [sizeButton, closeButton];
    const currentIndex = focusableControls.indexOf(document.activeElement);
    const direction = event.shiftKey ? -1 : 1;
    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + direction + focusableControls.length) %
          focusableControls.length;

    event.preventDefault();
    focusableControls[nextIndex].focus();
  });
};

initHazorImageViewer();
