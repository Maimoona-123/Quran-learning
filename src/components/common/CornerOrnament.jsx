// Inspired by the illuminated "unwan" borders found at the head of classical
// Qur'an manuscripts. Used sparingly as the page's signature flourish.
export default function CornerOrnament({ className = '', flip = false, color = '#C6A45C' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`${className} ${flip ? 'scale-x-[-1]' : ''}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M2 2 C 40 2, 40 2, 40 2" stroke={color} strokeWidth="1.2" />
      <path d="M2 2 L2 40" stroke={color} strokeWidth="1.2" />
      <path d="M2 2 Q 30 2 30 30 Q 30 58 2 58" stroke={color} strokeWidth="1" opacity="0.8" />
      <path d="M2 2 Q 58 2 58 58" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <circle cx="2" cy="2" r="4" fill={color} />
      <path d="M20 2 Q 26 10 20 18 Q 14 10 20 2 Z" fill={color} opacity="0.7" />
      <path d="M2 20 Q 10 26 18 20 Q 10 14 2 20 Z" fill={color} opacity="0.7" />
    </svg>
  );
}
