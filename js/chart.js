function updateChartFromNotes() {
  const notes = JSON.parse(localStorage.getItem('uni_notes_v1') || '[]');
  // összesítés az elmúlt 7 napra
  const days = 7;
  const counts = new Array(days).fill(0);
  const labels = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    labels.push(d.toISOString().slice(0,10));
  }
  notes.forEach(n => {
    const idx = labels.indexOf(n.date);
    if (idx !== -1) counts[idx]++;
  });

  // ha nincs canvas, kilép
  const canvas = document.getElementById('jegyzetChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // ha volt korábbi chart, pusztítsuk el
  if (window.notesChart) window.notesChart.destroy();

  window.notesChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Feltöltések',
        data: counts,
        backgroundColor: 'rgba(0,119,255,0.75)',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// frissítsük initkor is (ha már DOM betöltődött)
document.addEventListener('DOMContentLoaded', () => updateChartFromNotes());
