import { Link } from "react-router-dom";

export default function Header() {
  return (
    <Link to="/">
    <header className="header-art">
      <img src="/assets/public/sorayaartiel.svg" alt="artiel.studio logo is just the same name" />
    </header>
    </Link>
  );
}
