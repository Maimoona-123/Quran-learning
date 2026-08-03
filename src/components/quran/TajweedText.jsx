import { tajweedSegments } from '../../utils/tajweed';

const CLASS_MAP = {
  ghunnah: 'tajweed-ghunnah',
  qalqalah: 'tajweed-qalqalah',
  madd: 'tajweed-madd',
  plain: '',
};

export default function TajweedText({ text, enabled, className = '' }) {
  if (!enabled) return <span className={className}>{text}</span>;

  const segments = tajweedSegments(text);
  return (
    <span className={className}>
      {segments.map((seg, i) => (
        <span key={i} className={CLASS_MAP[seg.type]}>
          {seg.text}
        </span>
      ))}
    </span>
  );
}
