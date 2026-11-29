(() => {
  const heart = document.getElementById("heart");
  heart.addEventListener("click", () => {
    const rect = heart.getBoundingClientRect();
    const particles = ["💗", "💕", "✨", "💖", "❤️"];
    for (let i = 0; i < 16; i++) {
      const particle = document.createElement("span");
      particle.className = "particle";
      particle.textContent = particles[Math.floor(Math.random() * particles.length)];
      particle.style.left = `${rect.left + rect.width / 2}px`;
      particle.style.top = `${rect.top + rect.height / 2}px`;
      particle.style.setProperty("--x", `${Math.random() * 180 - 90}px`);
      particle.style.animationDelay = `${Math.random() * 0.25}s`;
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1800);
    }
  });
})();
