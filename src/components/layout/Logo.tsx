export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3l12 6-12 6L4 9z" fill="#d8b77a" />
      <path d="M4 9l12 6v14L4 23z" fill="#1f5243" />
      <path d="M28 9l-12 6v14l12-6z" fill="#3d7a66" />
    </svg>
  );
}
