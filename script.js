const navItems = document.querySelectorAll(".nav-item");
const sidebar = document.querySelector(".sidebar");
const menuButton = document.querySelector(".menu-button");
const toast = document.querySelector(".toast");
const installButton = document.getElementById("installButton");
let deferredInstallPrompt;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((navItem) => navItem.classList.remove("active"));
    item.classList.add("active");
    const view = item.dataset.view;
    if (view && view !== "Overview") showToast(`${view} view selected`);
    sidebar.classList.remove("open");
  });
});

menuButton.addEventListener("click", () => sidebar.classList.toggle("open"));

document.querySelectorAll("[data-view-link]").forEach((button) => {
  button.addEventListener("click", () => showToast(`${button.dataset.viewLink} view selected`));
});

document.querySelectorAll(".course-button").forEach((button) => {
  button.addEventListener("click", () => showToast(`Opening ${button.dataset.course}`));
});

document.querySelectorAll(".assignment-row").forEach((row) => {
  row.querySelector(".row-action").addEventListener("click", () => {
    showToast(row.querySelector(".assignment-info strong").textContent);
  });
});

document.getElementById("continueButton").addEventListener("click", () => {
  showToast("Opening Advanced Mathematics");
});

document.querySelector(".icon-button").addEventListener("click", () => {
  showToast("You have 3 new notifications");
});

installButton.addEventListener("click", async () => {
  if (window.matchMedia("(display-mode: standalone)").matches) {
    showToast("Learnly is already installed");
    return;
  }

  if (!deferredInstallPrompt) {
    showToast("Choose “Install app” in your browser’s address bar or menu");
    return;
  }

  const prompt = deferredInstallPrompt;
  deferredInstallPrompt = undefined;
  await prompt.prompt();
  const { outcome } = await prompt.userChoice;
  showToast(outcome === "accepted" ? "Learnly is installing" : "Installation canceled");
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = undefined;
  showToast("Learnly installed successfully");
});

if ("serviceWorker" in navigator && window.isSecureContext) {
  navigator.serviceWorker.register("./sw.js").catch((error) => {
    console.error("Service worker registration failed:", error);
  });
}
