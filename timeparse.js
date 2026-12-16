// 数字入力を "HH:MM" に変換。830→08:30、2030→20:30、9→09:00、1230→12:30。不正なら null
function parseTime(input) {
  const s = String(input).replace(/[^0-9]/g, '');
  if (!s || s.length > 4) return null;
  let h, m;
  if (s.length <= 2) { h = +s; m = 0; }
  else { h = +s.slice(0, s.length - 2); m = +s.slice(-2); }
  if (h > 23 || m > 59) return null;
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}
if (typeof module !== 'undefined') module.exports = { parseTime };
