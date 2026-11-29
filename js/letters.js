(() => {
  const letters = [
    { emoji:"💗", title:"Когда грустно", subtitle:"Для поднятия настроения", text:"Помни, что ты невероятно важный человек. Даже в самый обычный день ты заслуживаешь улыбки, заботы и тепла. Пусть эта маленькая страничка напомнит тебе, насколько ты прекрасна. ❤️" },
    { emoji:"🥺", title:"Когда скучаешь", subtitle:"Немного тепла для тебя", text:"Расстояние не делает человека менее дорогим. Ты всегда можешь найти здесь маленькое напоминание о том, что о тебе думают и тебя очень ценят. Обнимаю мысленно! 💕" },
    { emoji:"🌸", title:"Просто так", subtitle:"Потому что ты особенная", text:"Знаешь, почему ты особенная? Потому что ты — это ты. Твоя улыбка, твой характер, твои маленькие привычки. Всё это делает тебя неповторимой. ❤️" },
    { emoji:"❤️", title:"Когда сомневаешься", subtitle:"Напоминание о важном", text:"Не забывай, что ты достойна уважения, заботы и искреннего отношения. Ты прекрасна именно такая, какая ты есть. Никогда не сомневайся в своей ценности. 💗" }
  ];
  const grid = document.getElementById("lettersGrid");
  const modal = document.getElementById("letterModal");
  const title = document.getElementById("letterTitle");
  const text = document.getElementById("letterText");

  grid.innerHTML = letters.map((letter, index) => `
    <button class="letter" type="button" data-letter="${index}">
      <div class="emoji">${letter.emoji}</div>
      <h3>${letter.title}</h3>
      <p>${letter.subtitle}</p>
    </button>
  `).join("");

  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-letter]");
    if (!button) return;
    const letter = letters[Number(button.dataset.letter)];
    title.textContent = letter.title;
    text.textContent = letter.text;
    modal.classList.add("show");
    document.getElementById("closeLetter").focus();
  });

  function close() { modal.classList.remove("show"); }
  document.getElementById("closeLetter").addEventListener("click", close);
  modal.addEventListener("click", event => { if (event.target === modal) close(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
})();
