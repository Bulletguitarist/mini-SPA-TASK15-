import { router } from "./router.js";

const app = document.getElementById("app");
const loader = document.getElementById("loader");

// ============================
// NAVIGATION FUNCTION
// ============================
function navigateTo(url) {
    history.pushState(null, null, url);
    render();
}

// ============================
// RENDER FUNCTION
// ============================
function render() {

    loader.style.display = "block";
    app.innerHTML = "";

    // Simulate loading delay
    setTimeout(() => {
        const viewFunction = router(location.pathname);
        app.innerHTML = viewFunction();
        loader.style.display = "none";
    }, 300);
}

// ============================
// NAV LINK HANDLING
// ============================
document.addEventListener("click", e => {
    if (e.target.matches("[data-link]")) {
        e.preventDefault();
        navigateTo(e.target.href);
    }
});

// ============================
// BACK / FORWARD BUTTON HANDLING
// ============================
window.addEventListener("popstate", render);

// Initial load
render();
