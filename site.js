(function () {
  function sortedProjects(order) {
    var items = projects.slice();
    if (order === "old") items.reverse();
    else if (order === "az") {
      items.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else if (order === "za") {
      items.sort(function (a, b) { return b.name.localeCompare(a.name); });
    }
    return items;
  }

  function equalizeCards(list, selector) {
    var cards = list.querySelectorAll(selector);
    if (!cards.length) return;
    cards.forEach(function (card) { card.style.height = ""; });
    var tallest = 0;
    cards.forEach(function (card) {
      tallest = Math.max(tallest, card.offsetHeight);
    });
    cards.forEach(function (card) { card.style.height = tallest + "px"; });
  }

  function equalizeGrid(list) {
    equalizeCards(list, ".project-tile");
  }

  function watchCardHeights(list, equalize) {
    equalize();
    window.addEventListener("resize", equalize);
    window.addEventListener("load", equalize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(equalize);
    }
  }

  function openProjectDialog(project) {
    var dialog = document.querySelector("#project-dialog");
    if (!dialog) return;
    var shot = dialog.querySelector("[data-dialog-shot]");
    shot.replaceChildren();
    var image = document.createElement("img");
    image.src = project.image;
    image.alt = project.alt;
    shot.appendChild(image);
    dialog.querySelector("[data-dialog-stack]").textContent = project.stack;
    dialog.querySelector("[data-dialog-name]").textContent = project.name;
    var copy = dialog.querySelector("[data-dialog-copy]");
    copy.replaceChildren();
    [project.summary, project.detail, project.extra].forEach(function (text) {
      if (!text) return;
      var paragraph = document.createElement("p");
      paragraph.textContent = text;
      copy.appendChild(paragraph);
    });
    dialog.querySelector("[data-dialog-live]").href = project.live;
    dialog.querySelector("[data-dialog-source]").href = project.source;
    dialog.showModal();
  }

  function renderGridProjects(list, items) {
    list.replaceChildren();
    items.forEach(function (project) {
      var article = document.createElement("article");
      article.className = "project project-tile";

      var open = document.createElement("button");
      open.type = "button";
      open.className = "project-open";

      var shot = document.createElement("span");
      shot.className = "shot";
      var image = document.createElement("img");
      image.src = project.image;
      image.alt = project.alt;
      shot.appendChild(image);

      var body = document.createElement("span");
      body.className = "project-body";
      var title = document.createElement("h3");
      title.textContent = project.name;
      var summary = document.createElement("p");
      summary.textContent = project.summary;
      body.appendChild(title);
      body.appendChild(summary);
      open.appendChild(shot);
      open.appendChild(body);
      open.addEventListener("click", function () {
        openProjectDialog(project);
      });

      var live = document.createElement("a");
      live.className = "button";
      live.href = project.live;
      live.textContent = "Open the app";

      article.appendChild(open);
      article.appendChild(live);
      list.appendChild(article);
    });
    equalizeGrid(list);
  }

  function renderProjects(list, items) {
    list.replaceChildren();
    items.forEach(function (project) {
      var article = document.createElement("article");
      article.className = "project";

      var shot = document.createElement("a");
      shot.className = "shot";
      shot.href = project.live;
      var image = document.createElement("img");
      image.src = project.image;
      image.alt = project.alt;
      shot.appendChild(image);

      var body = document.createElement("div");
      body.className = "project-body";

      var stack = document.createElement("p");
      stack.className = "kicker";
      stack.textContent = project.stack;

      var title = document.createElement("h3");
      title.textContent = project.name;

      var summary = document.createElement("p");
      summary.textContent = project.summary;

      var detail = document.createElement("p");
      detail.textContent = project.detail;

      var links = document.createElement("div");
      links.className = "links";

      var live = document.createElement("a");
      live.className = "button";
      live.href = project.live;
      live.textContent = "Open the app";

      var source = document.createElement("a");
      source.href = project.source;
      source.textContent = "Source";

      links.appendChild(live);
      links.appendChild(source);
      body.appendChild(stack);
      body.appendChild(title);
      body.appendChild(summary);
      body.appendChild(detail);
      if (project.extra) {
        var extra = document.createElement("p");
        extra.textContent = project.extra;
        body.appendChild(extra);
      }
      body.appendChild(links);
      article.appendChild(shot);
      article.appendChild(body);
      list.appendChild(article);
    });
  }

  var list = document.querySelector("[data-projects]");
  if (list && window.projects) {
    var count = list.getAttribute("data-projects");
    var sortTrigger = document.querySelector("#project-sort");
    var sortList = document.querySelector(".sort-list");
    var sortValue = document.querySelector("[data-sort-value]");
    if (count === "all" && sortTrigger && sortList && sortValue) {
      var sortOptions = sortList.querySelectorAll("[data-sort]");

      function setMenuOpen(open) {
        sortList.hidden = !open;
        sortTrigger.setAttribute("aria-expanded", open ? "true" : "false");
      }

      function applySort(order) {
        renderGridProjects(list, sortedProjects(order));
        sortOptions.forEach(function (option) {
          var selected = option.getAttribute("data-sort") === order;
          option.setAttribute("aria-selected", selected ? "true" : "false");
          if (selected) sortValue.textContent = option.textContent;
        });
      }

      applySort("new");
      sortTrigger.addEventListener("click", function () {
        setMenuOpen(sortList.hidden);
      });
      sortOptions.forEach(function (option) {
        option.addEventListener("click", function () {
          applySort(option.getAttribute("data-sort"));
          setMenuOpen(false);
          sortTrigger.focus();
        });
      });
      document.addEventListener("click", function (event) {
        if (!event.target.closest(".sort-menu")) setMenuOpen(false);
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setMenuOpen(false);
      });
      watchCardHeights(list, function () { equalizeGrid(list); });
    } else {
      var items = count === "all" ? projects : projects.slice(0, Number(count) || 3);
      if (count === "all") renderGridProjects(list, items);
      else {
        renderProjects(list, items);
        watchCardHeights(list, function () { equalizeCards(list, ".project"); });
      }
    }
  }

  var dialog = document.querySelector("#project-dialog");
  if (dialog) {
    dialog.querySelector(".dialog-close").addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  var themeToggle = document.querySelector(".theme-toggle");
  if (!themeToggle) return;

  function syncThemeToggle() {
    var dark = document.documentElement.dataset.theme === "dark";
    themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  syncThemeToggle();
  themeToggle.addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    syncThemeToggle();
  });
})();
