type PawnMarkProps = {
  className?: string;
  title?: string;
};

export default function PawnMark({ className = "", title }: PawnMarkProps) {
  return (
    <svg
      viewBox="0 0 120 160"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={className}
      fill="none"
    >
      <circle cx="60" cy="29" r="22" fill="currentColor" />
      <path
        d="M35 58h50l7 16H28l7-16Z"
        fill="currentColor"
      />
      <path
        d="M43 78h34l10 39H33L43 78Z"
        fill="currentColor"
      />
      <path d="M27 121h66l8 17H19l8-17Z" fill="currentColor" />
      <path d="M14 143h92v9H14z" fill="currentColor" />
      <path
        d="M43 63h34M42 84h36M35 126h50"
        stroke="rgba(16,13,10,.42)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
