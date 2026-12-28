// Adornos: sobres, confeti y corazones. No necesitas cambiar nada aquí.
(function () {
  const css = document.createElement("style");
  css.textContent = `
    .panel.cerrada > :not(.sobre) { display: none !important; }
    .sobre { display: none; width: 100%; border: 0; background: none; cursor: pointer; padding: 30px 0; color: var(--accent); font: 700 1.1rem system-ui, sans-serif; }
    .panel.cerrada > .sobre { display: block; }
    .sobre span { display: block; font-size: 6rem; animation: latido 1.2s infinite; }
    .panel.abierta > :not(.sobre) { animation: aparecer .9s ease both; }
    @keyframes latido { 50% { transform: scale(1.12) rotate(-4deg); } }
    @keyframes aparecer { from { opacity: 0; transform: translateY(20px); } }
    .flota { position: fixed; bottom: -40px; pointer-events: none; z-index: 5; animation: subir linear forwards; }
    @keyframes subir { to { transform: translateY(-110vh) rotate(40deg); opacity: 0; } }
    .pop { position: fixed; pointer-events: none; z-index: 20; animation: pop .9s ease-out forwards; }
    @keyframes pop { to { transform: translateY(-70px) scale(1.8); opacity: 0; } }
    .stickers { text-align: center; font-size: 2rem; margin-top: 18px; }
  `;
  document.head.appendChild(css);

  function emoji(clase, texto, x, y) {
    const e = document.createElement("div");
    e.className = clase;
    e.textContent = texto;
    e.style.left = x;
    if (y) e.style.top = y;
    document.body.appendChild(e);
    return e;
  }
  const azar = lista => lista[Math.floor(Math.random() * lista.length)];

  // Corazones que flotan
  setInterval(() => {
    if (document.hidden) return;
    const c = emoji("flota", azar(["💗", "💖", "💕", "🌷", "✨"]), Math.random() * 95 + "vw");
    c.style.fontSize = 14 + Math.random() * 20 + "px";
    c.style.animationDuration = 6 + Math.random() * 5 + "s";
    c.addEventListener("animationend", () => c.remove());
  }, 600);

  // Corazón donde toques
  document.addEventListener("click", ev => {
    const c = emoji("pop", "💗", ev.clientX - 10 + "px", ev.clientY - 15 + "px");
    c.addEventListener("animationend", () => c.remove());
  });

  function confeti() {
    for (let i = 0; i < 150; i++) {
      const p = document.createElement("div");
      p.style.cssText = `position:fixed;top:-20px;left:${Math.random() * 100}vw;width:8px;height:14px;z-index:30;pointer-events:none;background:${azar(["#80082e", "#ff5c8a", "#ffd166", "#ddc291", "#8ecae6", "#c77dff"])}`;
      document.body.appendChild(p);
      p.animate(
        [{ transform: "translate(0,0) rotate(0)" },
         { transform: `translate(${Math.random() * 200 - 100}px, 110vh) rotate(${Math.random() * 900}deg)` }],
        { duration: 2200 + Math.random() * 2000, delay: Math.random() * 600, fill: "forwards" }
      ).onfinish = () => p.remove();
    }
  }

  function ponerSobre(panel, texto, stickers) {
    const boton = document.createElement("button");
    boton.className = "sobre";
    boton.innerHTML = "<span>💌</span>" + texto;
    boton.addEventListener("click", () => {
      panel.classList.remove("cerrada");
      panel.classList.add("abierta");
      confeti();
    });
    const fila = document.createElement("div");
    fila.className = "stickers";
    fila.textContent = stickers;
    panel.appendChild(fila);
    panel.prepend(boton);
  }

  const carta2026 = document.getElementById("panel-2026");
  ponerSobre(carta2026, "Tócame para abrir", "🧸 💞 🌹 💞 🧸");
  carta2026.classList.add("cerrada");

  const carta2027 = document.getElementById("panel-2027");
  ponerSobre(carta2027, "¡Ya es 2027! Ábreme", "🥂 🎆 💖 🎆 🥂");
  const revisar = setInterval(() => {
    if (new Date() >= unlockDate) {
      carta2027.classList.add("cerrada");
      clearInterval(revisar);
    }
  }, 200);
})();