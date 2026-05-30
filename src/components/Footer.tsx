export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="nav-logo footer-logo">
          <span className="logo-bracket">[</span>IO<span className="logo-bracket">]</span>
        </a>
        <p className="footer-name">Israel Okonkwo · Game Developer · Ottawa, ON</p>
        <p className="footer-copy mono">© {new Date().getFullYear()} Israel Okonkwo.</p>
      </div>
    </footer>
  );
}
