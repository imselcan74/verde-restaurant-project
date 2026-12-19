// VERDE public website interactions
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
}

const reservationForm = document.getElementById("reservationForm");
if (reservationForm) {
  const dateInput = reservationForm.querySelector('input[name="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];
  reservationForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(reservationForm).entries());
    const requests = JSON.parse(localStorage.getItem("verdeReservations") || "[]");
    requests.push({...data, createdAt: new Date().toISOString(), status: "Pending"});
    localStorage.setItem("verdeReservations", JSON.stringify(requests));
    document.getElementById("reservationMessage").textContent =
      "Thank you! Your demo request has been saved in this browser.";
    reservationForm.reset();
  });
}
