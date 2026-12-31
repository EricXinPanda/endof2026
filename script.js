// Add your photos to the /images folder using photo-01.jpg through photo-15.jpg.
document.addEventListener("DOMContentLoaded", () => {
  const placeholders = document.querySelectorAll(".photo-placeholder");
  placeholders.forEach((slot) => {
    const label = slot.querySelector("span:last-child");
    const filename = label ? label.textContent.trim() : "";
    if (!/^photo-\d{2}\.jpg$/.test(filename)) return;
    const img = new Image();
    img.src = `images/${filename}`;
    img.alt = "A memory";
    img.onload = () => {
      slot.innerHTML = "";
      slot.appendChild(img);
      slot.dataset.loaded = "true";
    };
    img.onerror = () => {
      // Keep the designed placeholder visible until a matching image is added.
    };
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox.querySelector("img");
  const caption = lightbox.querySelector(".lightbox-caption");
  document.querySelectorAll(".photo-placeholder").forEach((slot) => {
    slot.addEventListener("click", () => {
      const img = slot.querySelector("img");
      if (!img) return;
      lightboxImg.src = img.src;
      const card = slot.closest(".memory-card, .cover-photo");
      const note = card?.querySelector(".handwritten");
      caption.textContent = note?.textContent || "a little memory ♡";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
  const close = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  };
  lightbox.querySelector(".lightbox-close").addEventListener("click", close);
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) close(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
});
