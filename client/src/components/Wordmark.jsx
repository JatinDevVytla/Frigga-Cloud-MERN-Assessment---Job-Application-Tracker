export default function Wordmark({ className = '' }) {
  return (
    <span className={`font-wordmark text-on-surface tracking-wider select-none ${className}`}>
      GAUNTLET<span className="text-primary">/</span>
    </span>
  );
}
