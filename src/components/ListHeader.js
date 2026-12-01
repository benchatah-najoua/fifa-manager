import { Link } from "react-router-dom";

export default function ListHeader({ title, total, addPath, addLabel, children }) {

    return (
        <div>

            <h2>{title}</h2>

            <span>Total : {total}</span>

            <Link to={addPath}>
                {addLabel}
            </Link>

            <div>
                {children}
            </div>

        </div>
    );
}