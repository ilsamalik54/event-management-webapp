const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const warningMsg = document.getElementById("warningMsg");
const searchInput = document.getElementById("searchInput");

// Initial Events
let events = [
    {
        name: "Tech Conference",
        date: "2026-02-10",
        description: "A conference about emerging technologies."
    },
    {
        name: "Music Night",
        date: "2025-01-05",
        description: "Live music and entertainment night."
    }
];

// Display Year
document.getElementById("year").textContent = new Date().getFullYear();

// Render Events
function renderEvents(filteredEvents = events) {
    eventList.innerHTML = "";

    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredEvents.forEach((event, index) => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        const today = new Date().setHours(0,0,0,0);
        const eventDate = new Date(event.date).setHours(0,0,0,0);

        if (eventDate < today) {
            card.classList.add("past");
        } else {
            card.classList.add("upcoming");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button onclick="deleteEvent(${index})">Delete</button>
        `;

        eventList.appendChild(card);
    });
}

// Add Event
eventForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim();

    if (!name || !date || !description) {
        warningMsg.textContent = "⚠️ All fields are required!";
        return;
    }

    warningMsg.textContent = "";

    events.push({ name, date, description });
    eventForm.reset();
    renderEvents();
});

// Delete Event
function deleteEvent(index) {
    events.splice(index, 1);
    renderEvents();
}

// Search Filter
searchInput.addEventListener("input", function () {
    const value = searchInput.value.toLowerCase();
    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(value) ||
        event.date.includes(value)
    );
    renderEvents(filtered);
});

// Initial Render
renderEvents();
