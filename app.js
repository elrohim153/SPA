const routes = {
  "/": "/home.html",
  "/about": "/about.html",
  "/product": "/product.html",
  "/review": "/review.html",
  "/contact": "/contact.html"
};

async function loadPage(url) {
  const res = await fetch(url);
  return await res.text();
}

async function render() {
  const path = location.pathname;
  const file = routes[path] || routes["/"];
  const html = await loadPage(file);
  document.getElementById("app").innerHTML = html;
}

document.addEventListener("click", e => {

  if (e.target.matches("[data-link]")) {
    e.preventDefault();
    history.pushState(null, "", e.target.getAttribute("href"));
    render();
  }

  if (e.target.id === "btn") {
    alert("버튼 클릭!");
  }

});

window.addEventListener("popstate", render);

render();