(() => {
  "use strict";
  const visual = document.getElementById("portfolio-cta-visual");
  const config = window.SleeperManzServicesConfig;
  const imagePath = config && config.cta && config.cta.image;
  if (!visual || !imagePath || !String(imagePath).trim()) return;

  const image = document.createElement("img");
  image.className = "services-cta-image";
  image.src = String(imagePath);
  image.alt = (config.cta && config.cta.imageAlt) || "Sleeper Manz character artwork";
  image.loading = "eager";
  visual.classList.add("has-image");
  visual.replaceChildren(image);
})();
