// Központi adatok (localStorage)
const NOTES_KEY = 'uni_notes_v1';
const EVENTS_KEY = 'uni_events_v1';

// alap tesztjegyzetek ha még nincs
if (!localStorage.getItem(NOTES_KEY)) {
  const sample = [
    { title: "Bevezetés a JavaScript-be", date: "2025-10-20", link: "" },
    { title: "CSS Flexbox alapok", date: "2025-10-18", link: "" },
    { title: "MySQL CRUD műveletek", date: "2025-10-15", link: "" }
  ];
  localStorage.setItem(NOTES_KEY, JSON.stringify(sample));
}

// helper: beolvas és visszaadja az tömböt
function loadNotes() {
  return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
}
function saveNotes(arr) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(arr));
}

// Render a főoldalon és jegyzetek oldalon
function renderLatestNotes() {
  const lista = document.getElementById('jegyzetLista');
  if (!lista) return;
  const notes = loadNotes().slice().reverse(); // legfrissebb elöl
  lista.innerHTML = '';
  notes.slice(0,5).forEach(n => {
    const li = document.createElement('li');
    const a = n.link ? `<a href="${n.link}" target="_blank" rel="noopener">${escapeHtml(n.title)}</a>` : escapeHtml(n.title);
    li.innerHTML = `${a} <span class="muted">(${n.date})</span>`;
    lista.appendChild(li);
  });
}

// Jegyzetek oldal lista + keresés + feltöltés
function renderAllNotes(filter = '') {
  const ul = document.getElementById('allNotes');
  if (!ul) return;
  const notes = loadNotes();
  ul.innerHTML = '';
  const filtered = notes.filter(n => n.title.toLowerCase().includes(filter.toLowerCase()));
  if (filtered.length === 0) {
    ul.innerHTML = '<li class="muted">Nincs találat.</li>';
    return;
  }
  filtered.forEach((n, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `<div><strong>${escapeHtml(n.title)}</strong><div class="muted">${n.date}</div></div>
                    <div>
                      ${n.link ? `<a href="${n.link}" target="_blank" rel="noopener">Megnyit</a>` : ''}
                      <button onclick="deleteNote(${idx})">Törlés</button>
                    </div>`;
    ul.appendChild(li);
  });
}

function deleteNote(index) {
  let notes = loadNotes();
  // itt index a teljes tömb indexe — hogy pontos legyen, törlésnél újra megkeressük az elem alapján
  notes.splice(index, 1);
  saveNotes(notes);
  renderAllNotes();
  renderLatestNotes();
  updateChartFromNotes();
}

// escape HTML egyszerű védelem
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[m]));
}

// Feltöltés űrlap kezelése
document.addEventListener('DOMContentLoaded', () => {
  // render főoldal jegyzetek
  renderLatestNotes();
  renderAllNotes();
  updateChartFromNotes();

  const uploadForm = document.getElementById('uploadForm');
  if (uploadForm) {
    uploadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('noteTitle').value.trim();
      const link = document.getElementById('noteLink').value.trim();
      if (!title) return alert('Add meg a jegyzet címét!');
      const notes = loadNotes();
      notes.push({ title, date: new Date().toISOString().slice(0,10), link });
      saveNotes(notes);
      uploadForm.reset();
      renderAllNotes();
      renderLatestNotes();
      updateChartFromNotes();
    });
  }

  const search = document.getElementById('searchInput');
  if (search) {
    search.addEventListener('input', (e) => renderAllNotes(e.target.value));
  }

  // esemény add form (esemenyek.html)
  const eventForm = document.getElementById('eventForm');
  if (eventForm) {
    eventForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('eventTitle').value.trim();
      const date = document.getElementById('eventDate').value;
      if (!title || !date) return alert('Add meg az esemény címét és dátumát!');
      const evts = JSON.parse(localStorage.getItem(EVENTS_KEY) || '[]');
      evts.push({ title, start: date });
      localStorage.setItem(EVENTS_KEY, JSON.stringify(evts));
      eventForm.reset();
      // ha a naptár betöltve, újra rendereljük (calendar.js figyeli ezt az itemet)
      if (window.calendarRef && typeof window.calendarRef.refetchEvents === 'function') {
        window.calendarRef.refetchEvents();
      }
    });
  }
});
