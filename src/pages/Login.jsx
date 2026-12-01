import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/actions";

export default function Login() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isAuthenticated, error } = useSelector(state => state.auth);

    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/", { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();

        dispatch(login(form.username, form.password));
    };

    return (
        <div className="auth-page">

            <form className="card form" onSubmit={handleSubmit}>

                <h2>Connexion</h2>

                <input
                    placeholder="Nom utilisateur"
                    value={form.username}
                    onChange={(e) => setForm({
                        ...form,
                        username: e.target.value
                    })}
                    required
                />

                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={form.password}
                    onChange={(e) => setForm({
                        ...form,
                        password: e.target.value
                    })}
                    required
                />

                {error && (
                    <p className="error">{error}</p>
                )}

                <button className="btn" type="submit">
                    Se connecter
                </button>

                <Link to="/register">
                    Si vous n’êtes pas inscrit, inscrivez-vous maintenant !!!
                </Link>

            </form>

        </div>
    );
}