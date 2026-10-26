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
    previewImage.alt = tool.alt;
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
