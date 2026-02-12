import { Home, About, Contact } from "./views.js";

const routes = {
    "/": Home,
    "/about": About,
    "/contact": Contact
};

export function router(path) {
    return routes[path] || Home;
}
