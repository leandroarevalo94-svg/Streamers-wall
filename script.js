const slots = document.querySelectorAll(".slot");
const input = document.getElementById("channelInput");
const addBtn = document.getElementById("addBtn");

let selectedSlot = null;

// seleccionar slot
slots.forEach(slot => {
    slot.addEventListener("click", () => {
        slots.forEach(s => s.classList.remove("active"));
        slot.classList.add("active");
        selectedSlot = slot;
    });
});

// agregar canal al slot seleccionado
addBtn.addEventListener("click", () => {
    if (!selectedSlot) {
        alert("Seleccioná una pantalla primero");
        return;
    }

    const channel = input.value.trim().toLowerCase();
    if (!channel) return;

    selectedSlot.innerHTML = `
        <iframe
            src="https://player.kick.com/${channel}"
            allowfullscreen>
        </iframe>
    `;

    selectedSlot.classList.remove("active");
    selectedSlot = null;
    input.value = "";
});

// ENTER para agregar
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
});
