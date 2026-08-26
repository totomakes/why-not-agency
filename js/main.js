(() => {
  "use strict";

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach((el, i) => el.style.setProperty("--d", i % 6));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.14 });
  revealEls.forEach((el) => io.observe(el));

  /* ---------- cursor glow ---------- */
  const glow = document.querySelector(".cursor-glow");
  if (glow && matchMedia("(hover:hover)").matches) {
    window.addEventListener("pointermove", (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
  }

  /* ---------- mobile menu ---------- */
  const burger = document.querySelector(".nav-burger");
  const menu = document.getElementById("mobileMenu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- portfolio tabs ---------- */
  const tabs = document.querySelectorAll(".portfolio-tabs button");
  const frames = document.querySelectorAll(".portfolio-frame");
  const labelText = document.getElementById("portfolioLabelText");
  const labelCount = document.getElementById("portfolioLabelCount");
  const LABELS = {
    food: "FOOD EXPERIENCE · CULINARY STORIES",
    auto: "AUTOMOTIVE · CINEMA STORIES",
    brand: "BRAND EXPERIENCE · VISUAL WORLDS",
  };

  function activateTab(key) {
    tabs.forEach((t) => {
      const on = t.dataset.tab === key;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
    });
    let count = 0;
    frames.forEach((f) => {
      const on = f.dataset.group === key;
      f.hidden = !on;
      if (on) count++;
    });
    if (labelText) labelText.textContent = LABELS[key] || "";
    if (labelCount) labelCount.textContent = `${count} / WHY NOT AGENCY`;
  }

  tabs.forEach((t) => t.addEventListener("click", () => activateTab(t.dataset.tab)));

  document.querySelectorAll("[data-portfolio-target]").forEach((card) => {
    const go = () => {
      activateTab(card.dataset.portfolioTarget);
      document.getElementById("portfolio").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    card.addEventListener("click", go);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); }
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    btn.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".faq-q i").textContent = "+";
      });
      if (!wasOpen) {
        item.classList.add("open");
        btn.querySelector("i").textContent = "−";
      }
    });
  });

  /* ---------- builder / quote ---------- */
  const checkboxes = document.querySelectorAll("#builderList input[type=checkbox]");
  const bqCount = document.getElementById("bqCount");
  const bqTotal = document.getElementById("bqTotal");
  function updateQuote() {
    let count = 0, total = 0;
    checkboxes.forEach((c) => { if (c.checked) { count++; total += Number(c.dataset.price || 0); } });
    if (bqCount) bqCount.textContent = count;
    if (bqTotal) bqTotal.textContent = total.toLocaleString("en-US");
  }
  checkboxes.forEach((c) => c.addEventListener("change", updateQuote));

  /* ---------- case study count-up ---------- */
  const counters = document.querySelectorAll("[data-count]");
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      cio.unobserve(entry.target);
      const target = Number(entry.target.dataset.count);
      const dur = 1400;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        entry.target.textContent = Math.round(eased * target);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => cio.observe(c));

  /* ---------- share button ---------- */
  const shareBtn = document.getElementById("shareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: "Why Not Agency",
        text: "Visual strategy, creative direction & cinema for brands who want to look like nobody else.",
        url: location.href,
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(location.href);
          const span = shareBtn.querySelector("span");
          const original = span.textContent;
          span.textContent = "Link copied!";
          setTimeout(() => (span.textContent = original), 1800);
        }
      } catch (_) { /* user cancelled share — ignore */ }
    });
  }
})();
