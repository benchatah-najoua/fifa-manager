
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addPlayer } from "../../store/actions";

export default function PlayerAdd() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const clubs = useSelector((s) => s.club.clubs);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [position, setPosition] = useState("Attaquant");
  const [number, setNumber] = useState("");
  const [country, setCountry] = useState("");
  const [photo, setPhoto] = useState("");
  const [clubId, setClubId] = useState("");

  const submit = (e) => {
    e.preventDefault();

    const player = {
      name: name,
      age: Number(age),
      position: position,
      number: Number(number),
      country: country,
      photo: photo,
      clubId: Number(clubId)
    };

    dispatch(addPlayer(player));
    navigate("/players");
  };

  return (
    <form className="card form" onSubmit={submit}>
      <Link className="btn btn-outline" to="/players">
        ← Retour aux joueurs
      </Link>

      <h2>Ajouter un joueur</h2>

      <input
        placeholder="Nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="number"
        min="14"
        placeholder="Âge"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        required
      />

      <select
        value={position}
        onChange={(e) => setPosition(e.target.value)}
      >
        <option>Gardien</option>
        <option>Défenseur</option>
        <option>Milieu</option>
        <option>Attaquant</option>
      </select>

      <input
        type="number"
        min="1"
        placeholder="Numéro de maillot"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        required
      />

      <input
        placeholder="Pays d'origine"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        required
      />

      <input
        placeholder="URL de la photo (optionnel)"
        value={photo}
        onChange={(e) => setPhoto(e.target.value)}
      />

      <select
        value={clubId}
        onChange={(e) => setClubId(e.target.value)}
        required
      >
        <option value="">-- Choisir un club --</option>

        {clubs.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <button className="btn" type="submit">
        Enregistrer
      </button>
    </form>
  );
}
