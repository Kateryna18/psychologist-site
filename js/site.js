(function () {
  const page = document.body.dataset.page || "home";

  function personName() {
    return [SITE.lastName, SITE.firstName, SITE.middleName].filter(Boolean).join(" ");
  }

  function familiarName() {
    return [SITE.firstName, SITE.middleName].filter(Boolean).join(" ");
  }

  function letter() {
    const source = (SITE.lastName || SITE.firstName || "П").trim();
    return source.charAt(0).toLocaleUpperCase("uk");
  }

  const values = Object.assign({}, SITE, {
    fullName: personName(),
    shortName: familiarName(),
    monogram: letter()
  });

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const value = values[el.dataset.bind];
    if (typeof value === "string") el.textContent = value;
  });

  document.querySelectorAll('[data-bind="hoursSummary"]').forEach((el) => {
    const days = "понеділок|вівторок|середа|четвер|п’ятниця|субота|неділя";
    el.innerHTML = el.textContent.replace(new RegExp(days, "gi"), (day) => `<span class="weekday">${day}</span>`);
  });

  document.querySelectorAll("[data-bind-href]").forEach((el) => {
    const key = el.dataset.bindHref;
    let value = values[key];
    if (key === "email" && typeof value === "string" && value && !/^mailto:/i.test(value)) {
      value = "mailto:" + value;
    }
    if (typeof value === "string" && value) el.setAttribute("href", value);
    else el.removeAttribute("href");
  });

  document.querySelectorAll("[data-show]").forEach((el) => {
    const value = values[el.dataset.show];
    el.hidden = !(typeof value === "string" && value);
  });

  const titles = {
    home: personName(),
    mental: "Ментальне здоров’я",
    students: "Учням",
    parents: "Батькам",
    bullying: "СТОП БУЛІНГ!",
    portfolio: "Портфоліо",
    trust: "Пошта довіри"
  };
  document.title = page === "home" ? personName() : titles[page] + " – " + personName();

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <a class="skip" href="#main">До вмісту</a>
      <div class="topline">
        <div class="wrap topline-inner">
          <span data-school></span>
          <span data-year></span>
        </div>
      </div>
      <div class="header">
        <div class="wrap header-inner">
          <a class="brand" href="index.html">
            <span class="mark" data-mark></span>
            <span class="brand-text">
              <strong data-brand></strong>
              <em data-role></em>
            </span>
          </a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav">Меню</button>
          <nav class="nav" id="nav" aria-label="Сторінки сайту">
            <div class="nav-panel">
              <a href="index.html" data-nav="home">Головна</a>
              <a href="students.html" data-nav="students">Учням</a>
              <a href="parents.html" data-nav="parents">Батькам</a>
              <a href="mental.html" data-nav="mental">Ментальне здоров’я</a>
              <a href="bullying.html" data-nav="bullying">СТОП БУЛІНГ!</a>
              <a href="portfolio.html" data-nav="portfolio">Портфоліо</a>
              <a class="nav-cta" href="trust.html" data-nav="trust">Пошта довіри</a>
            </div>
          </nav>
        </div>
      </div>`;

    header.querySelector("[data-school]").textContent = SITE.school;
    header.querySelector("[data-year]").textContent = "навчальний рік " + SITE.schoolYear;
    header.querySelector("[data-mark]").textContent = letter();
    header.querySelector("[data-brand]").textContent = familiarName();
    header.querySelector("[data-role]").textContent = SITE.role;

    header.querySelectorAll("[data-nav]").forEach((el) => {
      if (el.dataset.nav === page) el.setAttribute("aria-current", "page");
    });

    const toggle = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".nav");
    const mobileNav = window.matchMedia("(max-width: 900px)");
    const syncNav = (open, immediate) => {
      const burger = getComputedStyle(toggle).display !== "none";
      if (open || !burger) nav.removeAttribute("inert");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Закрити" : "Меню";
      if (!open && burger && immediate) nav.setAttribute("inert", "");
      else if (!open && burger) {
        const hide = (event) => {
          if (event.target !== nav || nav.classList.contains("is-open")) return;
          nav.setAttribute("inert", "");
          nav.removeEventListener("transitionend", hide);
        };
        nav.addEventListener("transitionend", hide);
      }
    };
    syncNav(false, true);
    mobileNav.addEventListener("change", () => {
      if (!mobileNav.matches) syncNav(false);
      else syncNav(nav.classList.contains("is-open"));
    });
    toggle.addEventListener("click", () => syncNav(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => syncNav(false));
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <footer class="footer">
        <div class="wrap footer-grid">
          <div class="footer-sections">
            <p class="footer-label">Розділи</p>
            <a href="students.html">Учням</a>
            <a href="parents.html">Батькам</a>
            <a href="portfolio.html">Портфоліо</a>
          </div>
          <div class="footer-id">
            <p class="footer-name" data-foot-name></p>
            <p data-foot-role></p>
            <p data-foot-school></p>
          </div>
          <div class="footer-help">
            <p class="footer-label">Якщо потрібна допомога зараз</p>
            <p>Небезпека – 102 або 103.</p>
            <p>Дітям і молоді – 116 111.</p>
            <p>Якщо дуже важко – 7333.</p>
          </div>
        </div>
        <div class="wrap footer-bottom">
          <span data-copy></span>
          <span>Матеріали сайту не замінюють особисту консультацію.</span>
        </div>
      </footer>`;
    footer.querySelector("[data-foot-name]").textContent = personName();
    footer.querySelector("[data-foot-role]").textContent = SITE.role;
    footer.querySelector("[data-foot-school]").textContent = SITE.school;
    footer.querySelector("[data-copy]").textContent = "© " + new Date().getFullYear();
  }

  let hideDraft = false;
  try {
    hideDraft = sessionStorage.getItem("hideDraft") === "1";
  } catch (error) {
    hideDraft = false;
  }
  if (SITE.draft && !hideDraft) {
    const bar = document.createElement("div");
    bar.className = "draft";
    bar.innerHTML = `
      <p>Чернетка. Перед публікацією замініть заклад, контакти й освіту у файлі <code>js/profile.js</code>.</p>
      <button type="button">Сховати</button>`;
    bar.querySelector("button").addEventListener("click", () => {
      try { sessionStorage.setItem("hideDraft", "1"); } catch (error) { /* файл відкрито з диска */ }
      bar.remove();
    });
    document.body.prepend(bar);
  }

  const hours = document.querySelector("[data-hours]");
  if (hours && Array.isArray(SITE.schedule)) {
    SITE.schedule.forEach((item) => {
      const row = document.createElement("div");
      row.className = "hour";
      const day = document.createElement("span");
      day.textContent = item.day;
      const time = document.createElement("strong");
      time.textContent = item.time;
      const note = document.createElement("em");
      note.textContent = item.note;
      row.append(day, time, note);
      hours.append(row);
    });
  }

  const folio = document.querySelector("[data-portfolio]");
  if (folio && Array.isArray(SITE.portfolio)) {
    SITE.portfolio.forEach((item) => {
      const card = document.createElement("article");
      card.className = "folio";
      const top = document.createElement("div");
      top.className = "folio-top";
      const kind = document.createElement("span");
      kind.className = "badge";
      kind.textContent = item.kind || "Матеріал";
      top.append(kind);
      if (item.example) {
        const sample = document.createElement("span");
        sample.className = "badge badge-sample";
        sample.textContent = "Зразок";
        top.append(sample);
        card.classList.add("is-example");
      }
      if (item.year) {
        const year = document.createElement("span");
        year.className = "folio-year";
        year.textContent = item.year;
        top.append(year);
      }
      const title = document.createElement("h3");
      title.textContent = item.title || "";
      const detail = document.createElement("p");
      detail.textContent = item.detail || "";
      card.append(top, title, detail);
      folio.append(card);
    });
  }

  const portrait = document.querySelector("[data-portrait]");
  if (portrait && SITE.photo) {
    portrait.textContent = "";
    const img = document.createElement("img");
    img.src = SITE.photo;
    img.alt = "Фото: " + personName();
    portrait.append(img);
  }

  const myths = document.querySelectorAll(".myth");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mythBoard = document.querySelector(".myths");
  if (mythBoard && !prefersStill) {
    mythBoard.classList.add("is-hinting");
    const stopHint = () => mythBoard.classList.remove("is-hinting");
    mythBoard.addEventListener("pointerenter", stopHint, { once: true });
    mythBoard.addEventListener("focusin", stopHint, { once: true });
  }
  myths.forEach((card) => {
    card.tabIndex = 0;
    const flip = () => card.classList.toggle("is-flipped");
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      flip();
    });
    if (!canHover) card.addEventListener("click", flip);
  });

  const form = document.getElementById("trust-form");
  if (form) {
    const error = document.getElementById("form-error");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      error.hidden = true;
      const name = form.senderName.value.trim();
      const contact = form.contact.value.trim();
      const message = form.message.value.trim();
      const who = form.who.value;
      const topic = form.topic.value;

      if (!name) {
        error.hidden = false;
        error.textContent = "Напишіть, як до вас звертатися.";
        form.senderName.focus();
        return;
      }
      if (!contact) {
        error.hidden = false;
        error.textContent = "Залиште телефон або адресу пошти, щоб можна було відповісти.";
        form.contact.focus();
        return;
      }
      if (message.length < 10) {
        error.hidden = false;
        error.textContent = "Напишіть трохи докладніше – хоча б кілька слів, щоб було зрозуміло, з чим звернулися.";
        form.message.focus();
        return;
      }

      const text = [
        "Пошта довіри",
        "Хто пише: " + who,
        "Ім’я: " + name,
        "Контакт для відповіді: " + contact,
        "Тема: " + topic,
        "",
        message
      ].join("\n");
      window.location.href = "mailto:" + SITE.email
        + "?subject=" + encodeURIComponent("Пошта довіри: " + topic)
        + "&body=" + encodeURIComponent(text);
    });
  }
})();
