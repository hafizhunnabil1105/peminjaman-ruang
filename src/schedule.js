// Validasi jadwal peminjaman
function isScheduleAvailable(jadwalTerpakai, jadwalBaru) {
  return !jadwalTerpakai.includes(jadwalBaru);
}
