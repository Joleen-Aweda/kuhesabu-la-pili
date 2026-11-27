(function () {
  "use strict";

  var dockSelector = 'body [role="group"][class*="fixed"][class*="z-[55]"]';
  var installedDock = null;

  function makeGridButton() {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "reader-mobile-tools-toggle";
    button.setAttribute("aria-label", "Zana za msomaji");
    button.setAttribute("title", "Zana za msomaji");
    button.setAttribute("aria-expanded", "false");
    for (var index = 0; index < 4; index += 1) button.appendChild(document.createElement("span"));
    return button;
  }

  function closeTools(tools, button) {
    tools.classList.remove("reader-mobile-tools-open");
    button.setAttribute("aria-expanded", "false");
  }

  function install() {
    var dock = document.querySelector(dockSelector);
    if (!dock) return;
    if (dock === installedDock && dock.querySelector(".reader-mobile-tools-toggle")) return;
    var tools = dock.querySelector(":scope > .order-3");
    if (!tools) return;
    installedDock = dock;
    var button = makeGridButton();
    tools.appendChild(button);
    button.addEventListener("click", function (event) {
      event.stopPropagation();
      var open = !tools.classList.contains("reader-mobile-tools-open");
      tools.classList.toggle("reader-mobile-tools-open", open);
      button.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (event) {
      if (!tools.contains(event.target)) closeTools(tools, button);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 640) closeTools(tools, button);
    });
  }

  new MutationObserver(install).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  else install();
})();
