(() => {
  const compliments = [
    "Ты делаешь этот мир прекраснее ❤️",
    "Твоя улыбка способна украсить любой день 💗",
    "Ты — настоящее маленькое чудо 🌸",
    "С тобой даже обычные моменты особенные ✨",
    "Ты заслуживаешь всего самого прекрасного 💕",
    "В тебе столько удивительного! 🥺",
    "Ты — причина многих счастливых улыбок ❤️",
    "Твой внутренний свет невозможно не заметить 🌷",
    "Ты невероятная, не забывай об этом 💖",
    "Мир стал лучше оттого, что ты в нём есть 💗",
    "Ты особенная. Просто помни об этом ✨",
    "Твоя доброта делает всё вокруг теплее 🌸"
  ];
  const output = document.getElementById("compliment");
  let previous = -1;
  document.getElementById("newCompliment").addEventListener("click", () => {
    let index;
    do { index = Math.floor(Math.random() * compliments.length); }
    while (index === previous && compliments.length > 1);
    previous = index;
    output.style.opacity = "0";
    setTimeout(() => {
      output.textContent = compliments[index];
      output.style.opacity = "1";
    }, 180);
  });
})();
