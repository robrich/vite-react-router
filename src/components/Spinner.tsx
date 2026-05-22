export default function Spinner() {
  return (
    <div className="spinner" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading</span>
    </div>
  );
}
