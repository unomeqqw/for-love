(() => {
  const input = document.getElementById("startDate");
  if (input) input.style.display = "none";

  const message = document.getElementById("dateMessage");
  const ids = ["days", "hours", "minutes", "seconds"];

  const START_DATE = new Date(2026, 10, 21, 0, 0, 0); // 21 ноября 2026, месяцы с 0

  function updateCounter() {
    const now = new Date();

    if (START_DATE > now) {
      message.textContent = "Отсчёт начнётся 21 ноября 2026 ❤️";
      ids.forEach(id => document.getElementById(id).textContent = "0");
      return;
    }

    const diff = now - START_DATE;
    document.getElementById("days").textContent = Math.floor(diff / 86400000);
    document.getElementById("hours").textContent = Math.floor(diff / 3600000) % 24;
    document.getElementById("minutes").textContent = Math.floor(diff / 60000) % 60;
    document.getElementById("seconds").textContent = Math.floor(diff / 1000) % 60;
    message.textContent = "Наша история продолжается ❤️";
  }

  updateCounter();
  setInterval(updateCounter, 1000);
})();