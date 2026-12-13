const dates = document.querySelector('#date-control');
const dateLabel = document.querySelector('#date-label');
const dateLine = document.querySelector('#date-line');
const announcement = document.querySelector('#date-announcement');
const curves = document.querySelector('#curves');
const themeToggle = document.querySelector('#theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const svgNS = 'http://www.w3.org/2000/svg';
const radians = Math.PI / 180;
const cities = Array.from(document.querySelectorAll('#daylight-bars > li'), (row, index) => ({
  name: row.querySelector('.mdel-bar-name').textContent,
  latitude: Number(row.dataset.lat) * radians,
  fill: row.querySelector('.mdel-bar-fill'),
  duration: row.querySelector('.mdel-bar-value'),
  series: `mdel-series-${index + 1}`,
}));

function daylightHours(day, latitude) {
  // NOAA's fractional-year approximation and apparent sunrise zenith.
  const yearAngle = 2 * Math.PI * (day - 1) / 365;
  const declination = 0.006918 - 0.399912 * Math.cos(yearAngle) + 0.070257 * Math.sin(yearAngle)
    - 0.006758 * Math.cos(2 * yearAngle) + 0.000907 * Math.sin(2 * yearAngle)
    - 0.002697 * Math.cos(3 * yearAngle) + 0.00148 * Math.sin(3 * yearAngle);
  const cosine = (Math.cos(90.833 * radians) - Math.sin(latitude) * Math.sin(declination))
    / (Math.cos(latitude) * Math.cos(declination));
  return 24 * Math.acos(Math.max(-1, Math.min(1, cosine))) / Math.PI;
}

function renderDate(day, announce = false) {
  const date = new Date(Date.UTC(2001, 0, day)); // Fixed non-leap calendar.
  const label = date.toLocaleDateString('en', { month: 'long', day: 'numeric', timeZone: 'UTC' });
  dateLabel.textContent = label;
  dateLabel.dateTime = date.toISOString().slice(5, 10);
  dateLine.setAttribute('d', `M${day - 1} 0v24`);
  const values = cities.map(city => {
    const total = Math.round(daylightHours(day, city.latitude) * 60);
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    city.fill.style.setProperty('--mdel-length', `${100 * total / 1440}%`);
    city.duration.textContent = `${hours}h ${String(minutes).padStart(2, '0')}m`;
    return `${city.name}: ${hours} hours ${minutes} minutes.`;
  });
  if (announce) announcement.textContent = `${label}. ${values.join(' ')}`;
}

for (const city of cities) {
  const curve = document.createElementNS(svgNS, 'path');
  const points = Array.from({ length: 366 }, (_, x) => `${x} ${(24 - daylightHours(x % 365 + 1, city.latitude)).toFixed(3)}`);
  curve.setAttribute('class', city.series);
  curve.setAttribute('d', `M${points.join('L')}`);
  curves.append(curve);
}

renderDate(Number(dates.querySelector(':checked').value));
dates.addEventListener('change', event => renderDate(Number(event.target.value), true));
dates.hidden = false;
document.querySelector('#annual').hidden = false;

if (themeToggle) {
  const setTheme = light => {
    document.body.dataset.theme = light ? 'light' : 'dark';
    themeToggle.textContent = light ? 'Dark mode' : 'Light mode';
    if (themeMeta) themeMeta.content = light ? '#ffffff' : '#000000';
  };
  themeToggle.addEventListener('click', () => setTheme(document.body.dataset.theme !== 'light'));
  themeToggle.hidden = false;
}
