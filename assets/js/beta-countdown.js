/* OffloPay launch countdown — 1 January 2027, 00:00 IST */
(() => {
  const target = new Date("2027-01-01T00:00:00+05:30").getTime();

  const groups = document.querySelectorAll(".beta-countdown-group");
  const heroGroups = document.querySelectorAll(".hero-countdown.beta-countdown-group");
  const comingBox = document.querySelector(".coming-box");
  const downloadSection = document.getElementById("launch-download");

  function launch() {
    if (document.body.classList.contains("launch-mode")) return;

    document.body.classList.add("launch-mode");

    heroGroups.forEach(group => {
      group.hidden = true;
    });

    if (comingBox && downloadSection) {
      Array.from(comingBox.children).forEach(child => {
        child.hidden = child !== downloadSection;
      });
      downloadSection.hidden = false;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }

  function update() {
    const now = Date.now();
    const remaining = target - now;

    if (remaining <= 0) {
      launch();
      return;
    }

    const left = Math.floor(remaining / 1000);
    const values = {
      days: Math.floor(left / 86400),
      hours: Math.floor(left / 3600) % 24,
      minutes: Math.floor(left / 60) % 60,
      seconds: left % 60
    };

    groups.forEach(group => {
      Object.entries(values).forEach(([unit, value]) => {
        const el = group.querySelector(`[data-${unit}]`);
        if (el) el.textContent = String(value).padStart(2, "0");
      });
    });
  }

  update();
  const timer = setInterval(() => {
    update();
    if (Date.now() >= target) clearInterval(timer);
  }, 1000);
})();
