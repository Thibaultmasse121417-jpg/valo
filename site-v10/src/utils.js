export const fmtTC = (sec) => {
  const f = Math.floor((sec % 1) * 25), s = Math.floor(sec) % 60, m = Math.floor(sec / 60) % 60, h = Math.floor(sec / 3600);
  return [h, m, s, f].map((n) => String(n).padStart(2, '0')).join(':');
};
