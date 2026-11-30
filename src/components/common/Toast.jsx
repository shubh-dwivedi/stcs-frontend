export default function Toast({ message, type = "success", visible = false }) {
  return <div role="status" aria-live="polite" className={`toast ${type} ${visible ? "show" : ""}`}>{message}</div>;
}