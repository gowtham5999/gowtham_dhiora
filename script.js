// Future JS logic can go here
console.log("Hero Loaded");
// Micro-interaction: subtle pulse on hover
document.querySelectorAll('.doctor-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.border = "2px solid #1e88e5";
  });
  card.addEventListener('mouseleave', () => {
    card.style.border = "none";
  });
});
