(() => {
  const root = document.documentElement;
  root.classList.add("js"); // só esconde elementos para animar se o JS carregou

  // ---- Tema claro/escuro (lembra a escolha) ----
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  else if (matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";

  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  // ---- Menu mobile ----
  const menu = document.getElementById("menu");
  const burger = document.getElementById("menuToggle");
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }));

  // ---- Borda da navbar ao rolar ----
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Animação de entrada ----
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // ---- Contadores ----
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, t0 = performance.now(), dur = 1200;
      const step = t => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll("[data-count]").forEach(el => countIO.observe(el));

  // ---- Link ativo no menu ----
  const links = [...menu.querySelectorAll("a")];
  const secIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => secIO.observe(s));

  // ---- Abas de experiência ----
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active);
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !active;
      if (active) panel.querySelectorAll(".reveal").forEach(el => el.classList.add("is-visible"));
    });
  }));

  // ---- Filtro de publicações ----
  const filters = document.querySelectorAll(".filter");
  filters.forEach(btn => btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.toggle("is-active", b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll(".pub").forEach(p => {
      p.classList.toggle("is-hidden", f !== "all" && p.dataset.type !== f);
    });
  }));

  document.getElementById("year").textContent = new Date().getFullYear();
})();
