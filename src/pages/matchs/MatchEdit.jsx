
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateMatch } from "../../store/actions";
import { STATUS, findById } from "../../utils";

export default function MatchEdit() {

    const { id } = useParams();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const existing = useSelector(state =>
        findById(state.match.matchs, id)
    );

    const clubs = useSelector(state => state.club.clubs);
    const leagues = useSelector(state => state.league.leagues);
    const players = useSelector(state => state.player.players);

    const [form, setForm] = useState(existing && {
        ...existing,
        date: existing.date.length === 10
            ? existing.date + "T00:00"
            : existing.date,
        homeScore: existing.homeScore ?? 0,
        awayScore: existing.awayScore ?? 0,
        duration: existing.duration ?? 0,
        homeGoals: existing.homeGoals || {},
        awayGoals: existing.awayGoals || {}
    });

    const [error, setError] = useState("");

    if (!existing) {
        return <p>Match introuvable.</p>;
    }

    function change(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function changeLeague(e) {
        setForm({
            ...form,
            leagueId: e.target.value,
            homeClubId: "",
            awayClubId: ""
        });
    }

    // Clubs du championnat choisi
    const selected = [
        String(form.homeClubId),
        String(form.awayClubId)
    ];

    const options = clubs.filter(c =>
        String(c.leagueId) === String(form.leagueId) ||
        selected.includes(String(c.id))
    );

    // Modifier les buts d'un joueur
    function setGoal(side, pid, value) {
        setForm({
            ...form,
            [side]: {
                ...form[side],
                [pid]: Math.max(0, Number(value) || 0)
            }
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (String(form.homeClubId) === String(form.awayClubId)) {
            setError("Le club à domicile et le club à l'extérieur doivent être différents");
            return;
        }

        const upcoming = form.status === STATUS.UPCOMING;

        const clean = (goals) => {
            return Object.fromEntries(
                Object.entries(goals).filter(([id, value]) => value > 0)
            );
        };

        const match = {
            ...form,
            leagueId: Number(form.leagueId),
            homeClubId: Number(form.homeClubId),
            awayClubId: Number(form.awayClubId),

            duration: upcoming ? 0 : Number(form.duration),

            homeScore: upcoming ? null : Number(form.homeScore),
            awayScore: upcoming ? null : Number(form.awayScore),

            homeGoals: upcoming ? {} : clean(form.homeGoals),
            awayGoals: upcoming ? {} : clean(form.awayGoals)
        };

        dispatch(updateMatch(match));

        navigate("/matchs");
    }

    // Afficher les joueurs et leurs buts
    function goalsInputs(side, clubId) {

        const clubPlayers = players.filter(p =>
            String(p.clubId) === String(clubId)
        );

        return clubPlayers.map(p => (

            <label key={p.id} className="goal-row">

                {p.name}

                <input
                    type="number"
                    min="0"
                    value={form[side][p.id] || 0}
                    onChange={(e) =>
                        setGoal(side, p.id, e.target.value)
                    }
                />

            </label>

        ));
    }

    return (
        <form className="card form" onSubmit={handleSubmit}>

            <Link className="btn btn-outline" to="/matchs">
                ← Retour aux matchs
            </Link>

            <h2>Modifier un match</h2>

            <select
                value={form.leagueId}
                onChange={changeLeague}
                required
            >
                <option value="">-- Championnat --</option>

                {leagues.map(l => (
                    <option key={l.id} value={l.id}>
                        {l.name}
                    </option>
                ))}

            </select>

            <select
                name="homeClubId"
                value={form.homeClubId}
                onChange={change}
                required
            >
                <option value="">-- Club à domicile --</option>

                {options.map(c => (
                    <option key={c.id} value={c.id}>
                        {c.name}
                    </option>
                ))}

            </select>

            <select
                name="awayClubId"
                value={form.awayClubId}
                onChange={change}
                required
            >
                <option value="">-- Club à l'extérieur --</option>

                {options
                    .filter(c => String(c.id) !== String(form.homeClubId))
                    .map(c => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}

            </select>

            <input
                name="date"
                type="datetime-local"
                value={form.date}
                onChange={change}
                required
            />

            <select
                name="status"
                value={form.status}
                onChange={change}
            >
                {Object.values(STATUS).map(s => (
                    <option key={s} value={s}>
                        {s}
                    </option>
                ))}
            </select>

            {form.status !== STATUS.UPCOMING && (

                <>

                    <label>
                        Durée jouée (minutes)

                        <input
                            name="duration"
                            type="number"
                            min="0"
                            max="150"
                            value={form.duration}
                            onChange={change}
                        />
                    </label>

                    <label>
                        Score domicile

                        <input
                            name="homeScore"
                            type="number"
                            min="0"
                            value={form.homeScore}
                            onChange={change}
                        />
                    </label>

                    <label>
                        Score extérieur

                        <input
                            name="awayScore"
                            type="number"
                            min="0"
                            value={form.awayScore}
                            onChange={change}
                        />
                    </label>

                    <h4>Buteurs domicile</h4>

                    {goalsInputs("homeGoals", form.homeClubId)}

                    <h4>Buteurs extérieur</h4>

                    {goalsInputs("awayGoals", form.awayClubId)}

                </>

            )}

            {error && <p className="error">{error}</p>}

            <button className="btn" type="submit">
                Enregistrer
            </button>

        </form>
    );
}
