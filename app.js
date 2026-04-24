// ================= BASE URL =================
const BASE_URL = "http://localhost:8082/api";

// ================= HOME PAGE =================
function goToLogin() {
  window.location.href = "index.html";
}

function goToEvents() {
  window.location.href = "events.html";
}

// ================= LOGIN PAGE =================
let role = "student";

function setStudent() {
  role = "student";
  document.getElementById("studentBtn").classList.add("active");
  document.getElementById("adminBtn").classList.remove("active");
}

function setAdmin() {
  role = "admin";
  document.getElementById("adminBtn").classList.add("active");
  document.getElementById("studentBtn").classList.remove("active");
}

function login(e) {
  e.preventDefault();

  if (role === "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "events.html";
  }
}

// ================= EVENTS PAGE =================
async function loadEvents() {
  const res = await fetch(`${BASE_URL}/events`);
  const data = await res.json();

  const container = document.getElementById("eventsContainer");
  if (!container) return;

  container.innerHTML = "";

  data.forEach(event => {
    container.innerHTML += `
      <div class="event-card">
        <h3>${event.title}</h3>
        <p>${event.dept}</p>
        <p>${event.date}</p>
        <p>${event.venue}</p>
        <p>Seats: ${event.registered}/${event.capacity}</p>
        <button onclick="registerEvent(${event.id})">Register</button>
      </div>
    `;
  });
}

// ✅ FIXED REGISTER FUNCTION
async function registerEvent(id) {
  try {
    await fetch(`${BASE_URL}/register/${id}`, {
      method: "PUT"
    });

    alert("Registered Successfully!");

    loadEvents(); // refresh UI
  } catch (err) {
    console.error(err);
  }
}

// ================= ADMIN PAGE =================

// LOAD EVENTS (ADMIN)
async function loadAdminEvents() {
  const res = await fetch(`${BASE_URL}/events`);
  const data = await res.json();

  const container = document.getElementById("eventsList");
  if (!container) return;

  container.innerHTML = "";

  data.forEach(event => {
    container.innerHTML += `
      <div class="admin-event">
        <h3>${event.title}</h3>
        <p>${event.dept}</p>
        <p>${event.date}</p>
        <p>${event.venue}</p>
        <p>Seats: ${event.registered}/${event.capacity}</p>
        <button class="delete-btn" onclick="deleteEvent(${event.id})">Delete</button>
      </div>
    `;
  });
}

// ADD EVENT
async function addEvent() {
  const event = {
    title: document.getElementById("title").value,
    dept: document.getElementById("dept").value,
    date: document.getElementById("date").value,
    venue: document.getElementById("venue").value,
    capacity: parseInt(document.getElementById("capacity").value),
    registered: 0
  };

  await fetch(`${BASE_URL}/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(event)
  });

  // Clear inputs
  document.getElementById("title").value = "";
  document.getElementById("dept").value = "";
  document.getElementById("date").value = "";
  document.getElementById("venue").value = "";
  document.getElementById("capacity").value = "";

  loadAdminEvents();
}

// DELETE EVENT
async function deleteEvent(id) {
  await fetch(`${BASE_URL}/events/${id}`, {
    method: "DELETE"
  });

  loadAdminEvents();
}

// ================= COMMON =================
function logout() {
  window.location.href = "index.html";
}

// AUTO LOAD
window.onload = function () {
  loadEvents();
  loadAdminEvents();
};