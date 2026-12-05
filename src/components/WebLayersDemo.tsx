"use client";

import { useState } from "react";

// A small website the teacher builds up layer by layer:
// empty page → + HTML (structure) → + CSS (style) → + JavaScript (behavior).

const HTML = `
<header>
  <h1>☕ Sunny Café</h1>
  <nav>
    <a href="#menu">Menu</a>
    <a href="#contact">Contact</a>
    <button id="theme-btn">🌙 Dark mode</button>
  </nav>
</header>

<main>
  <section class="hero">
    <p id="greeting">Welcome!</p>
    <h2>Fresh coffee, every morning.</h2>
    <p>Handmade drinks and pastries in the heart of the city.</p>
    <button id="order-btn">Order now</button>
  </section>

  <section id="menu">
    <h2>Our Menu</h2>
    <ul class="menu">
      <li><span>Espresso</span> <strong>$2.50</strong> <button class="add" data-name="Espresso">Add</button></li>
      <li><span>Cappuccino</span> <strong>$3.80</strong> <button class="add" data-name="Cappuccino">Add</button></li>
      <li><span>Croissant</span> <strong>$2.20</strong> <button class="add" data-name="Croissant">Add</button></li>
    </ul>
    <p class="cart">🛒 Your order: <span id="count">0</span> items <span id="items"></span></p>
  </section>

  <section id="contact">
    <h2>Contact us</h2>
    <form id="contact-form">
      <label for="name">Your name</label>
      <input id="name" placeholder="Sara">
      <button type="submit">Send</button>
    </form>
    <p id="thanks"></p>
  </section>
</main>

<footer>© Sunny Café</footer>
`;

const CSS = `
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #fffaf3;
  color: #3b2a1a;
  transition: background .3s, color .3s;
}
header {
  display: flex; justify-content: space-between; align-items: center;
  flex-wrap: wrap; gap: 12px;
  padding: 16px 28px;
  background: #6b3e1f; color: white;
}
header h1 { margin: 0; font-size: 24px; }
nav { display: flex; gap: 16px; align-items: center; }
nav a { color: #ffd9a8; text-decoration: none; font-weight: 600; }
button {
  border: 0; border-radius: 999px; padding: 8px 16px;
  background: #e8873a; color: white; font-weight: 600; cursor: pointer;
}
button:hover { background: #cf6f22; }
.hero {
  text-align: center; padding: 56px 24px;
  background: linear-gradient(135deg, #ffd9a8, #ffb37a);
}
.hero h2 { font-size: 32px; margin: 8px 0; }
#greeting { font-weight: 700; color: #6b3e1f; margin: 0; }
section { padding: 32px 28px; }
.menu { list-style: none; padding: 0; max-width: 460px; }
.menu li {
  display: flex; align-items: center; gap: 12px;
  background: white; margin-bottom: 10px; padding: 12px 16px;
  border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,.08);
}
.menu li span { flex: 1; }
.cart { font-weight: 600; }
form { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
input { padding: 8px 12px; border: 1px solid #d6c3ad; border-radius: 8px; }
footer { text-align: center; padding: 20px; background: #3b2a1a; color: #ffd9a8; }
body.dark { background: #1f1712; color: #f5e6d6; }
body.dark .menu li { background: #2e231b; }
body.dark .hero { background: linear-gradient(135deg, #5a3a22, #3b2a1a); }
body.dark #greeting { color: #ffd9a8; }
`;

const JS = `
// 1. Greet the visitor depending on the time of day
const hour = new Date().getHours();
document.getElementById("greeting").textContent =
  hour < 12 ? "☀️ Good morning!" : hour < 18 ? "🌤️ Good afternoon!" : "🌙 Good evening!";

// 2. Dark mode button
const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light mode" : "🌙 Dark mode";
});

// 3. "Order now" scrolls down to the menu
document.getElementById("order-btn").addEventListener("click", () => {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

// 4. Add items to the order
const order = [];
document.querySelectorAll(".add").forEach((btn) => {
  btn.addEventListener("click", () => {
    order.push(btn.dataset.name);
    document.getElementById("count").textContent = order.length;
    document.getElementById("items").textContent = "(" + order.join(", ") + ")";
    btn.textContent = "Added ✓";
    setTimeout(() => (btn.textContent = "Add"), 800);
  });
});

// 5. Contact form: check the input and say thank you
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  document.getElementById("thanks").textContent = name
    ? "Thank you, " + name + "! We will contact you soon. 💌"
    : "⚠️ Please write your name first.";
});
`;

type Layers = { html: boolean; css: boolean; js: boolean };

function buildPage({ html, css, js }: Layers) {
  if (!html) return "<!DOCTYPE html><html><body></body></html>";
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${
    css ? `<style>${CSS}</style>` : ""
  }</head><body>${HTML}${js ? `<script>${JS}</script>` : ""}</body></html>`;
}

const captions: Record<string, string> = {
  none: "An empty page. The browser has nothing to show yet.",
  html: "HTML only: all the content is here (titles, text, links, a list, a form), but it looks plain and the buttons do nothing.",
  "html+css": "HTML + CSS: the same content, now with colors, fonts, spacing and layout. The buttons still do nothing.",
  "html+js": "HTML + JavaScript: the buttons work now (try them!), but the page is still not styled.",
  "html+css+js": "HTML + CSS + JavaScript: a complete website. Try the buttons: dark mode, Add to order, the contact form…",
};

export function WebLayersDemo() {
  const [layers, setLayers] = useState<Layers>({ html: false, css: false, js: false });

  function toggle(layer: keyof Layers) {
    setLayers((l) => {
      if (layer === "html") return l.html ? { html: false, css: false, js: false } : { ...l, html: true };
      return { ...l, [layer]: !l[layer] };
    });
  }

  const key = layers.html
    ? ["html", layers.css && "css", layers.js && "js"].filter(Boolean).join("+")
    : "none";

  return (
    <div className="not-prose my-8 overflow-hidden rounded-xl border border-zinc-200 shadow-sm dark:border-zinc-800">
      <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
        <LayerSwitch label="HTML" color="bg-orange-500" on={layers.html} onClick={() => toggle("html")} />
        <LayerSwitch
          label="CSS"
          color="bg-sky-500"
          on={layers.css}
          disabled={!layers.html}
          onClick={() => toggle("css")}
        />
        <LayerSwitch
          label="JavaScript"
          color="bg-yellow-400"
          on={layers.js}
          disabled={!layers.html}
          onClick={() => toggle("js")}
        />
        {!layers.html && <span className="text-xs text-zinc-500">Turn on HTML first. CSS and JavaScript need it.</span>}
      </div>

      {/* Fake browser window */}
      <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-100 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-800">
        <span className="size-3 rounded-full bg-red-400" />
        <span className="size-3 rounded-full bg-yellow-400" />
        <span className="size-3 rounded-full bg-green-400" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-zinc-500 dark:bg-zinc-900">
          https://sunny-cafe.example
        </span>
      </div>
      <iframe
        key={key}
        title="Website preview"
        srcDoc={buildPage(layers)}
        sandbox="allow-scripts"
        className="h-[480px] w-full bg-white"
      />
      <p className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
        {captions[key]}
      </p>
    </div>
  );
}

function LayerSwitch({
  label,
  color,
  on,
  disabled,
  onClick,
}: {
  label: string;
  color: string;
  on: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled}
      onClick={onClick}
      className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-950"
    >
      <span className={`relative h-5 w-9 rounded-full transition ${on ? color : "bg-zinc-300 dark:bg-zinc-700"}`}>
        <span
          className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-all ${on ? "left-[18px]" : "left-0.5"}`}
        />
      </span>
      {label}
    </button>
  );
}
