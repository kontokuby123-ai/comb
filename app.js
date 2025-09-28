// -----------------------
// Przełączanie zakładek
// -----------------------
function showTab(tab) {
  document.querySelectorAll('.tab').forEach(el => el.classList.remove('active'));
  document.getElementById(tab).classList.add('active');
  if (tab === 'table') renderTabela();
}

// -----------------------
// Zapisywanie danych w localStorage
// -----------------------
function zapisz() {
  const klient = document.getElementById('klient').value.trim();
  const dzien = document.getElementById('dzien').value;
  const ilosc = document.getElementById('ilosc').value.trim();
  const smak = document.getElementById('smak').value.trim();
  const uwagi = document.getElementById('uwagi').value.trim();
  const napis = document.getElementById('napis').value.trim();
  const zaliczka = document.getElementById('zaliczka').value.trim();
  const cena = document.getElementById('cena').value.trim();

  let wpisy = JSON.parse(localStorage.getItem('tabela')) || [];
  wpisy.push({ klient, dzien, ilosc, smak, uwagi, napis, zaliczka, cena });
  localStorage.setItem('tabela', JSON.stringify(wpisy));

  document.querySelectorAll('#form input, #form textarea, #form select').forEach(el => el.value = '');
  alert("Zapisano!");
}

// -----------------------
// Wyświetlanie tabeli
// -----------------------
function renderTabela() {
  const tabela = document.getElementById('tabela');
  tabela.innerHTML = '';
  let wpisy = JSON.parse(localStorage.getItem('tabela')) || [];

  wpisy.forEach(item => {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.textContent = `${item.klient || ''} ${item.uwagi || ''} ${item.dzien || ''}
${item.ilosc ? 'OS ' + item.ilosc : ''} ${item.smak || ''} ${item.napis || ''} ${item.zaliczka ? 'ZAL' + item.zaliczka : ''} ${item.cena ? 'CEN' + item.cena : ''}`;
    row.appendChild(cell);
    tabela.appendChild(row);
  });
}

// -----------------------
// Eksport do pliku + druk
// -----------------------
function eksportuj() {
  let wpisy = JSON.parse(localStorage.getItem('tabela')) || [];
  let text = wpisy.map(item =>
    `${item.klient || ''} ${item.uwagi || ''} ${item.dzien || ''}\n${item.ilosc ? 'OS ' + item.ilosc : ''} ${item.smak || ''} ${item.napis || ''} ${item.zaliczka ? 'ZAL' + item.zaliczka : ''} ${item.cena ? 'CEN' + item.cena : ''}`
  ).join("\n\n");

  const blob = new Blob([text], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'tabela.txt';
  link.click();

  window.print(); // od razu otwiera okno druku
}

// -----------------------
// Czyszczenie tabeli
// -----------------------
function wyczysc() {
  if (confirm("Na pewno usunąć wszystkie wpisy?")) {
    localStorage.removeItem('tabela');
    renderTabela();
  }
}
