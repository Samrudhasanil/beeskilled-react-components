export default function Header({ title, count }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <span>{count} {count === 1 ? "card" : "cards"}</span>
    </header>
  );
}
