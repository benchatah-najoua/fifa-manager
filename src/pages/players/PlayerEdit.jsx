import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updatePlayer } from "../../store/actions";
import { findById } from "../../utils";

export default function PlayerEdit() {

    const { id } = useParams();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const existing = useSelector(state =>
        findById(state.player.players, id)
    );

    const clubs = useSelector(state => state.club.clubs);

    const [form, setForm] = useState(existing);

    if (!existing) {
        return <p>Joueur introuvable.</p>;
    }

    const change = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const submit = (e) => {
        e.preventDefault();

        const player = {
            ...form,
            age: Number(form.age),
            number: Number(form.number),
            clubId: Number(form.clubId)
        };

        dispatch(updatePlayer(player));

        navigate("/players");
    };

    return (
        <form className="card form" onSubmit={submit}>

            <Link to="/players" className="btn btn-outline">
                ← Retour aux joueurs
            </Link>

            <h2>Modifier un joueur</h2>

            <input
                name="name"
                placeholder="Nom"
                value={form.name}
                onChange={change}
                required
            />

            <input
                name="age"
                type="number"
                min="14"
                placeholder="Âge"
                value={form.age}
                onChange={change}
                required
            />

            <select
                name="position"
                value={form.position}
                onChange={change}
            >
                <option>Gardien</option>
                <option>Défenseur</option>
                <option>Milieu</option>
                <option>Attaquant</option>
            </select>

            <input
                name="number"
                type="number"
                min="1"
                placeholder="Numéro de maillot"
                value={form.number}
                onChange={change}
                required
            />

            <input
                name="country"
                placeholder="Pays d'origine"
                value={form.country}
                onChange={change}
                required
            />

            <input
                name="photo"
                placeholder="URL de la photo (optionnel)"
                value={form.photo}
                onChange={change}
            />

            <select
                name="clubId"
                value={form.clubId}
                onChange={change}
                required
            >
                <option value="">-- Choisir un club --</option>

                {clubs.map((club) => (
                    <option key={club.id} value={club.id}>
                        {club.name}
                    </option>
                ))}
            </select>

            <button className="btn" type="submit">
                Enregistrer
            </button>

        </form>
    );
}