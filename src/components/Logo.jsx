export default function Logo({ className, style, circle }) {
  return (
    <img
      src="/logo.png"
      alt="Natural Essentials by Ajwa logo"
      className={className}
      style={{ ...style, ...(circle ? { borderRadius: '50%' } : null) }}
      onError={(e) => { if (!e.currentTarget.dataset.fb) { e.currentTarget.dataset.fb = '1'; e.currentTarget.src = '/logo-placeholder.svg'; } }}
    />
  );
}
