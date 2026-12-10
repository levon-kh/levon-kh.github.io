// Course material links that point at files in this repo are checked when the page loads.
//   [data-file]                     : required material, shown greyed out ("soon") until the file exists
//   [data-file][data-opt]           : optional material, removed until the file exists
//   [data-opt][data-fallback=text]  : optional, but its text stays (unlinked) when the file is missing
// So to publish a new file, just drop it at the path the link points to: no HTML edit needed.
(function () {
  if (location.protocol === "file:") return; // can't check files when opened from disk
  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-file]"));
  var checks = links.map(function (a) {
    return fetch(a.getAttribute("href"), { method: "HEAD", cache: "no-store" })
      .then(function (r) { if (!r.ok) throw 0; })
      .catch(function () {
        if (a.getAttribute("data-fallback") === "text") {
          var t = document.createElement("span"); t.textContent = a.textContent; a.replaceWith(t);
        } else if (a.hasAttribute("data-opt")) {
          var sol = a.closest(".sol"); (sol || a).remove();
        } else {
          a.classList.add("soon"); a.removeAttribute("href"); a.setAttribute("aria-disabled", "true");
        }
      });
  });
  Promise.all(checks).then(function () {
    // tidy up containers left without any link
    document.querySelectorAll(".pitem").forEach(function (el) { if (!el.querySelector("a")) el.remove(); });
    document.querySelectorAll(".practice").forEach(function (el) { if (!el.querySelector(".pitem")) el.remove(); });
    document.querySelectorAll(".lec .group").forEach(function (el) { if (!el.querySelector(".chip")) el.remove(); });
  });
})();
