// waitlist
$('#wl').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('#em').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
    $('#emerr').textContent = 'Tulis alamat email yang lengkap, misalnya nama@kampus.ac.id';
    $('#em').setAttribute('aria-invalid', 'true');
    $('#em').focus();
    return;
  }
  $('#emerr').textContent = '';
  $('#em').removeAttribute('aria-invalid');
  $('#wlok').innerHTML =
    `<p class="ok">Tercatat di perangkat ini: ${esc(v)}. Di versi produksi, email ini dikirim ke server Sambung.</p>`;
});
