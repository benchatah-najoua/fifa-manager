import { Link, NavLink } from "react-router-dom";

export default function Navbar() {

    return (
        <nav className="navbar">

            <Link to="/" className="brand">
                ⚽ FIFA App
            </Link>

            <div className="nav-left">

                <NavLink to="/about">À propos</NavLink>

                <NavLink to="/leagues">Championnats</NavLink>

                <NavLink to="/clubs">Clubs</NavLink>

                <NavLink to="/matchs">Matchs</NavLink>

                <NavLink to="/players">Joueurs</NavLink>

                <Link to="/logout">Déconnexion</Link>

            </div>

        </nav>
    );
}