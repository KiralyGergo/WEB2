document.addEventListener('DOMContentLoaded', function () {
  const calendarEl = document.getElementById('calendar');
  const eventForm = document.getElementById('eventForm');
  const eventTitleInput = document.getElementById('eventTitle');
  const eventDateInput = document.getElementById('eventDate');

  // Betöltés LocalStorage-ből
  const savedEvents = JSON.parse(localStorage.getItem('calendarEvents')) || [];

  // FullCalendar inicializálása
  const calendar = new FullCalendar.Calendar(calendarEl, {
  initialView: 'dayGridMonth',
  locale: 'hu',
  height: 'auto',
  aspectRatio: 1.6,
  expandRows: true, // automatikusan kitölti a rendelkezésre álló teret
  windowResize: true, // újraméretezi a naptárat ha az ablak mérete változik

  });

  calendar.render();

  // Esemény hozzáadása
  eventForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const title = eventTitleInput.value.trim();
    const date = eventDateInput.value;

    if (title && date) {
      const newEvent = { title, start: date };
      calendar.addEvent(newEvent);

      // Mentés LocalStorage-be
      savedEvents.push(newEvent);
      localStorage.setItem('calendarEvents', JSON.stringify(savedEvents));

      // Űrlap ürítése
      eventTitleInput.value = '';
      eventDateInput.value = '';
    }
  });
});
