// Prayer timings + Hijri date via the free Aladhan API. Qibla bearing is
// computed locally with the standard great-circle bearing formula relative
// to the Kaaba's coordinates — no API needed for that part.

const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

export async function getPrayerData(latitude, longitude) {
  const timestamp = Math.floor(Date.now() / 1000);
  const url = `https://api.aladhan.com/v1/timings/${timestamp}?latitude=${latitude}&longitude=${longitude}&method=2`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Could not fetch prayer times.');
  const json = await res.json();
  return {
    timings: json.data.timings,
    hijri: json.data.date.hijri,
    gregorian: json.data.date.gregorian,
  };
}

export function getQiblaBearing(latitude, longitude) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const toDeg = (rad) => (rad * 180) / Math.PI;

  const φ1 = toRad(latitude);
  const λ1 = toRad(longitude);
  const φ2 = toRad(KAABA_LAT);
  const λ2 = toRad(KAABA_LNG);

  const Δλ = λ2 - λ1;
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  const bearing = toDeg(Math.atan2(y, x));
  return (bearing + 360) % 360;
}

export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      () => reject(new Error('Location access was denied. Please allow location access to see accurate prayer times and Qibla direction.')),
      { timeout: 10000 }
    );
  });
}
