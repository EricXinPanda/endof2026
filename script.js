
document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox.querySelector("img");
  const caption = lightbox.querySelector(".lightbox-caption");
  const closeButton = lightbox.querySelector(".lightbox-close");

  // Select all memory photos, including the cover photo.
  const photos = document.querySelectorAll(
    ".cover-photo img, .memory-card .polaroid img"
  );

  // Open the lightbox when a photo is clicked.
  photos.forEach((img) => {
    img.style.cursor = "zoom-in";

    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;

      const card = img.closest(".memory-card, .cover-photo");
      const note = card?.querySelector(".handwritten");

      caption.textContent = note?.textContent || "a little memory ♡";

      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  // Close the lightbox.
  const close = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.style.overflow = "";
  };

  closeButton.addEventListener("click", close);

  // Close when clicking the background.
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      close();
    }
  });

  // Close with the Escape key.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      close();
    }
  });
});
