import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./Navbar";
import { fetchLeagues } from "../store/actions";

export default function Layout() {

    const dispatch = useDispatch();

    const isAuthenticated = useSelector(
        state => state.auth.isAuthenticated
    );

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(fetchLeagues());
        }
    }, [isAuthenticated]);

    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }

    return (
        <>
            <Navbar />

            <main className="container">
                <Outlet />
            </main>
        </>
    );
}