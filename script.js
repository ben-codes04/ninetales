// 1. TCG Vault Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const tcgCards = document.querySelectorAll(".tcg-card");

if (filterButtons.length > 0 && tcgCards.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      tcgCards.forEach((card) => {
        const show = filter === "all" || card.dataset.status === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });
}

// 2. TCG Card Details Modal
const modal = document.getElementById("card-modal");
const modalTitle = document.getElementById("modal-title");
const modalStatus = document.getElementById("modal-status");
const modalNote = document.getElementById("modal-note");
const closeModalBtn = document.getElementById("close-modal");

if (modal && closeModalBtn) {
  document.querySelectorAll(".inspect-btn").forEach((button) => {
    button.addEventListener("click", () => {
      modalTitle.textContent = button.dataset.title;
      modalStatus.textContent = button.dataset.status;
      modalNote.textContent = button.dataset.note;
      modal.classList.remove("hidden");
    });
  });

  closeModalBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });
}

// 3. Footer Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}