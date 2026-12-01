import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../store/actions";

export default function Register() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const users = useSelector(state => state.auth.users);

    const [form, setForm] = useState({
        nom: "",
        prenom: "",
        username: "",
        email: "",
        password: "",
        confirm: ""
    });

    const [error, setError] = useState("");

    const change = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.password !== form.confirm) {
            setError("Les mots de passe ne correspondent pas");
            return;
        }

        if (users.some(user => user.username === form.username)) {
            setError("Ce nom d'utilisateur existe déjà");
            return;
        }

        const { confirm, ...user } = form;

        dispatch(register(user));

        navigate("/login");
    };

    return (
        <div className="auth-page">

            <form className="card form" onSubmit={handleSubmit}>

                <h2>Inscription</h2>

                <input
                    name="nom"
                    placeholder="Nom"
                    value={form.nom}
                    onChange={change}
                    required
                />

                <input
                    name="prenom"
                    placeholder="Prénom"
                    value={form.prenom}
                    onChange={change}
                    required
                />

                <input
                    name="username"
                    placeholder="Nom utilisateur"
                    value={form.username}
                    onChange={change}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={change}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Mot de passe"
                    value={form.password}
                    onChange={change}
                    required
                />

                <input
                    name="confirm"
                    type="password"
                    placeholder="Confirmation mot de passe"
                    value={form.confirm}
                    onChange={change}
                    required
                />

                {error && (
                    <p className="error">{error}</p>
                )}

                <button className="btn" type="submit">
                    S'inscrire
                </button>

                <Link to="/login">
                    Déjà inscrit ? Connectez-vous
                </Link>

            </form>

        </div>
    );
}