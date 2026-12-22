// Category filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selected = btn.getAttribute("data-category");
    productCards.forEach((card) => {
      const cardCat = card.getAttribute("data-category");
      if (selected === "all" || cardCat === selected) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Image Lightbox Zoom
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxWa = document.getElementById("lightboxWa");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".card-img").forEach((box) => {
  box.addEventListener("click", () => {
    const img = box.querySelector("img");
    const title = box.getAttribute("data-title") || img.alt;
    lightboxImg.src = img.src;
    lightboxTitle.textContent = title;
    lightboxWa.href = `https://wa.me/919826853427?text=${encodeURIComponent(
      `Hello Nidhi Furniture, I would like pricing and wood quality details for: ${title}`
    )}`;
    lightbox.classList.add("open");
  });
});

lightboxClose.addEventListener("click", () => {
  lightbox.classList.remove("open");
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("open");
  }
});

// Quote form -> opens WhatsApp with pre-filled enquiry
const quoteForm = document.getElementById("quoteForm");
const quoteMsg = document.getElementById("quoteMsg");

quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const item = document.getElementById("custItem").value;
  const note = document.getElementById("custNote").value.trim();

  if (!name || !phone) {
    quoteMsg.style.color = "#f87171";
    quoteMsg.textContent = "Please enter your name and mobile number.";
    return;
  }

  const text = `Hello Nidhi Furniture,%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AInterested In: ${encodeURIComponent(item)}%0ARequirements: ${encodeURIComponent(note || "N/A")}`;
  const whatsappUrl = `https://wa.me/919826853427?text=${text}`;

  quoteMsg.style.color = "#4ade80";
  quoteMsg.textContent = `Opening WhatsApp for ${name}...`;
  window.open(whatsappUrl, "_blank");
  quoteForm.reset();
});
