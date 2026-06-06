import loginView from "@views/loginView";
import homeView from "@views/homeView";
import reservasView from "@views/reservasView";
import NotFoundView from "@views/notFound";
import { isAuthenticated } from "@utils";

const routes = {
  "/": loginView,
  "/login": loginView,
  "/home": homeView,
  "/reservas": reservasView,
};

const privateRoutes = ["/home", "/reservas"];

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

const attachLinkHandlers = () => {
  document.querySelectorAll("a[data-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo(link.getAttribute("href"));
    });
  });
};

const attachNotFoundHandlers = () => {
  const goHomeButton = document.querySelector("#goHome");
  if (goHomeButton) {
    goHomeButton.addEventListener("click", () => {
      navigateTo("/");
    });
  }
};

export const router = () => {
  const app = document.querySelector("#app");
  let path = window.location.pathname;

  if ((path === "/" || path === "/login") && isAuthenticated()) {
    history.replaceState({}, "", "/home");
    path = "/home";
  }

  if (privateRoutes.includes(path) && !isAuthenticated()) {
    history.replaceState({}, "", "/");
    app.innerHTML = loginView();
    return;
  }

  const view = routes[path] || NotFoundView;
  app.innerHTML = view();

  setTimeout(() => {
    attachLinkHandlers();
    attachNotFoundHandlers();
  });
};

window.addEventListener("popstate", () => {
  router();
});


