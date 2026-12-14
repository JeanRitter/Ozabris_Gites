
(function () {
  "use strict";

  // Ô'Zabris - Divertissements V3.2
  // Lancement direct via Fully Kiosk PLUS
  // Correction du conflit avec index.html

  if (document.getElementById("ozabris-tv-bar")) return;

  const apps = [
    {
      name: "Netflix",
      icon: "🔴",
      package: "com.netflix.ninja",
      color: "#85151d"
    },
    {
      name: "Orange TV",
      icon: "📺",
      package: "com.orange.owtv.tv",
      color: "#a64e08"
    },
    {
      name: "Prime Video",
      icon: "🎬",
      package: "com.amazon.amazonvideo.livingroom",
      color: "#075b99"
    },
    {
      name: "YouTube",
      icon: "▶️",
      package: "com.google.android.youtube.tv",
      color: "#9c1515"
    },
    {
      name: "ONYX",
      icon: "💎",
      package: "com.streamfr.app",
      color: "#171717"
    }
  ];

  // LANCEMENT DIRECT VIA FULLY KIOSK

  function launchApp(app) {

    try {

      if (
        typeof fully !== "undefined" &&
        typeof fully.startApplication === "function"
      ) {

        fully.startApplication(app.package);

        return;

      }

      if (!/Android/i.test(navigator.userAgent)) {

        alert(
          app.name +
          " est disponible sur la télévision du cottage."
        );

        return;

      }

      alert(
        "Interface Fully Kiosk indisponible.\n\n" +
        "Vérifiez Enable JavaScript Interface (PLUS)."
      );

    } catch (error) {

      alert(
        "Impossible de lancer " +
        app.name +
        "\n\n" +
        String(error)
      );

    }

  }

  // FONCTION UTILISABLE DEPUIS LES AUTRES PAGES

  window.ozabrisLaunchApp = function (name) {

    const app = apps.find(function (item) {

      return item.name.toLowerCase() ===
        String(name).toLowerCase();

    });

    if (app) {
      launchApp(app);
    }

  };

  // STYLE DE LA BARRE PERMANENTE

  const style = document.createElement("style");

  style.textContent = `

    #ozabris-tv-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 9000;
      background: #12263a;
      border-top: 2px solid #c5a880;
      padding: 10px;
      padding-bottom:
        calc(10px + env(safe-area-inset-bottom));
      box-shadow: 0 -5px 25px #0004;
    }

    #ozabris-tv-bar .tv-title {
      color: #e9d8b9;
      text-align: center;
      font-size: 13px;
      margin-bottom: 8px;
      font-weight: bold;
      letter-spacing: 1px;
    }

    #ozabris-tv-bar .tv-apps {
      display: grid;
      grid-template-columns:
        repeat(5, minmax(0, 1fr));
      gap: 8px;
      max-width: 1050px;
      margin: auto;
    }

    #ozabris-tv-bar button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-width: 0;
      min-height: 55px;
      padding: 8px;
      border: 1px solid #c5a880;
      border-radius: 12px;
      background: var(--app-color, #ffffff18);
      color: white;
      font-size: 15px;
      font-weight: bold;
      cursor: pointer;
      transition:
        background .15s,
        transform .15s;
    }

    #ozabris-tv-bar .app-icon {
      font-size: 23px;
    }

    #ozabris-tv-bar .app-name {
      text-align: center;
    }

    #ozabris-tv-bar button[data-tv-app="ONYX"] {
      color: #e9c779;
    }

    #ozabris-tv-bar button:focus {
      outline: 4px solid #ffce55 !important;
      outline-offset: 2px;
      background: #c5a880 !important;
      color: #12263a !important;
      transform: scale(1.04);
    }

    #ozabris-tv-bar button:active {
      background: #c5a880;
      color: #12263a;
    }

    body {
      padding-bottom: 125px !important;
    }

    html {
      scroll-padding-bottom: 125px;
    }

    @media (max-width: 600px) {

      #ozabris-tv-bar {
        padding-top: 8px;
      }

      #ozabris-tv-bar .tv-title {
        font-size: 11px;
      }

      #ozabris-tv-bar button {
        flex-direction: column;
        gap: 4px;
        min-height: 55px;
        font-size: 10px;
        padding: 6px 2px;
      }

      #ozabris-tv-bar .app-icon {
        font-size: 19px;
      }

      #ozabris-tv-bar .tv-apps {
        gap: 5px;
      }

    }

  `;

  document.head.appendChild(style);

  // CREATION DE LA BARRE

  const bar = document.createElement("nav");

  bar.id = "ozabris-tv-bar";

  bar.setAttribute(
    "aria-label",
    "Divertissements"
  );

  const title = document.createElement("div");

  title.className = "tv-title";
  title.textContent = "📺 VOS DIVERTISSEMENTS";

  const grid = document.createElement("div");

  grid.className = "tv-apps";

  // CREATION DES CINQ BOUTONS

  apps.forEach(function (app) {

    const button = document.createElement("button");

    button.type = "button";

    // IMPORTANT :
    // Ne pas utiliser data-app.
    // Cet attribut est utilisé par index.html
    // pour ouvrir le lanceur général.

    button.dataset.tvApp = app.name;

    button.style.setProperty(
      "--app-color",
      app.color
    );

    button.setAttribute(
      "aria-label",
      "Ouvrir " + app.name
    );

    const icon = document.createElement("span");

    icon.className = "app-icon";
    icon.textContent = app.icon;

    const name = document.createElement("span");

    name.className = "app-name";
    name.textContent = app.name;

    button.appendChild(icon);
    button.appendChild(name);

    button.addEventListener("click", function (event) {

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      launchApp(app);

    });

    grid.appendChild(button);

  });

  bar.appendChild(title);
  bar.appendChild(grid);

  document.body.appendChild(bar);

  // NAVIGATION AVEC LA TELECOMMANDE

  grid.addEventListener("keydown", function (event) {

    const key = event.key;

    const buttons = Array.from(
      grid.querySelectorAll("button")
    );

    const index = buttons.indexOf(
      document.activeElement
    );

    if (
      key === "ArrowLeft" ||
      key === "ArrowRight"
    ) {

      event.preventDefault();
      event.stopPropagation();

      const direction =
        key === "ArrowRight" ? 1 : -1;

      const next = index < 0
        ? 0
        : (
          index +
          direction +
          buttons.length
        ) % buttons.length;

      buttons[next].focus();

      return;

    }

    if (
      key === "Enter" ||
      key === " " ||
      key === "Select" ||
      key === "OK" ||
      event.keyCode === 23
    ) {

      event.preventDefault();
      event.stopPropagation();

      if (event.repeat) return;

      if (index >= 0) {
        buttons[index].click();
      }

    }

  });

  console.log(
    "Ô'Zabris - Divertissements V3.2 chargé"
  );

})();
