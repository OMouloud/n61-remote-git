class Modal {
  constructor(modalId, openBtnId, closeSelector) {
    this.modal = document.getElementById(modalId);
    this.openBtn = document.getElementById(openBtnId);
    this.closeBtn = this.modal.querySelector(closeSelector);

    this.init();
  }

  init() {
    this.openBtn.addEventListener("click", () => this.open());
    this.closeBtn.addEventListener("click", () => this.close());
    window.addEventListener("click", (event) => this.handleOutsideClick(event));
  }

  open() {
    this.modal.style.display = "block";
  }

  close() {
    this.modal.style.display = "none";
  }

  handleOutsideClick(event) {
    if (event.target === this.modal) {
      this.close();
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new Modal("modal", "openModal", ".close");
});
