const slots = document.querySelectorAll(".slot");
const input = document.getElementById("channelInput");
const addBtn = document.getElementById("addBtn");

let selectedSlot = null;

slots.forEach(slot => {
  slot.addEventListener("click", () => {
    slots.forEach(s => s.classList.remove("active"));
    slot.classList.add("active");
    selectedSlot = slot;
  });
});

addBtn.addEventListener("click", () => {
  if (!selectedSlot) {
    alert("Seleccioná una pantalla");
    return;
  }

  const channel = input.value.trim().toLowerCase();
  if (!channel) return;

  selectedSlot.innerHTML = `
    <iframe src="https://player.kick.com/${channel}" allowfullscreen></iframe>
    <div class="overlay">Cambiar canal</div>
  `;

  selectedSlot.classList.remove("active");
  selectedSlot = null;
  input.value = "";
});
