// Course material links that point at files in this repo are checked when the page loads.
//   .chip[data-file]           : required material, shown greyed out ("soon") until the file exists
//   .chip[data-file][data-opt] : optional material, hidden entirely until the file exists
// So to publish a new PDF, just drop it at the path the link points to: no HTML edit needed.
(function () {
  if (location.protocol === "file:") return; // can't check files when opened from disk
  document.querySelectorAll(".chip[data-file]").forEach(function (a) {
    var url = a.getAttribute("href");
    var g = a.closest(".group");
    fetch(url, { method: "HEAD", cache: "no-store" })
      .then(function (r) { if (!r.ok) throw 0; })
      .catch(function () {
        if (a.hasAttribute("data-opt")) { a.remove(); }
        else { a.classList.add("soon"); a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }
      })
      .finally(function () {
        // hide a resource group whose chips were all removed
        if (g && !g.querySelector(".chip")) g.remove();
      });
  });
})();
