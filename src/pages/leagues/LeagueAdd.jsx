
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addLeague } from "../../store/actions";

export default function LeagueAdd() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [country, setCountry] = useState("");
    const [season, setSeason] = useState("");
    const [year, setYear] = useState(new Date().getFullYear());
    const [status, setStatus] = useState("active");

    function handleSubmit(e) {
        e.preventDefault();

        const league = {
            name: name,
            country: country,
            season: season,
            year: Number(year),
            status: status
        };

        dispatch(addLeague(league));

        navigate("/leagues");
    }

    return (
        <form className="card form" onSubmit={handleSubmit}>

            <Link className="btn btn-outline" to="/leagues">
                ← Retour aux championnats
            </Link>

            <h2>Ajouter un championnat</h2>

            <input
                placeholder="Nom"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <input
                placeholder="Pays"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
            />

            <input
                placeholder="Saison (ex: 2026-27 Botola)"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                required
            />

            <input
                type="number"
                placeholder="Année"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
            />

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
                <option value="active">Actif</option>
                <option value="suspendu">Suspendu</option>
            </select>

            <button className="btn" type="submit">
                Enregistrer
            </button>

        </form>
    );
}
