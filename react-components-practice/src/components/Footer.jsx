export default function Footer({ author }) {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} {author}
    </footer>
  );
}
