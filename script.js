const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const reserveForm = document.querySelector("[data-reserve-form]");
const formMessage = document.querySelector("[data-form-message]");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open");
  document.body.classList.toggle("nav-open", Boolean(isOpen));
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  navToggle.setAttribute("aria-label", isOpen ? "关闭导航" : "打开导航");
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "打开导航");
  }
});

reserveForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!reserveForm.checkValidity()) {
    formMessage.textContent = "请补全姓名、联系方式和预订内容。";
    formMessage.classList.remove("success");
    reserveForm.reportValidity();
    return;
  }

  const name = new FormData(reserveForm).get("name") || "你";
  formMessage.textContent = `${name}，预订信息已记录。请以门店电话或微信最终确认为准。`;
  formMessage.classList.add("success");
  reserveForm.reset();
});
