import { createBrowserRouter } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import About from "./pages/About";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Logout from "./pages/Logout";

// Leagues
import LeagueList from "./pages/leagues/LeagueList";
import LeagueDetail from "./pages/leagues/LeagueDetail";
import LeagueAdd from "./pages/leagues/LeagueAdd";
import LeagueEdit from "./pages/leagues/LeagueEdit";

// Clubs
import ClubList from "./pages/clubs/ClubList";
import ClubDetail from "./pages/clubs/ClubDetail";
import ClubAdd from "./pages/clubs/ClubAdd";
import ClubEdit from "./pages/clubs/ClubEdit";

// Players
import PlayerList from "./pages/players/PlayerList";
import PlayerDetail from "./pages/players/PlayerDetail";
import PlayerAdd from "./pages/players/PlayerAdd";
import PlayerEdit from "./pages/players/PlayerEdit";

// Matchs
import MatchList from "./pages/matchs/MatchList";
import MatchDetail from "./pages/matchs/MatchDetail";
import MatchAdd from "./pages/matchs/MatchAdd";
import MatchEdit from "./pages/matchs/MatchEdit";

const router = createBrowserRouter([

    // Pages sans Layout
    {
        path: "/login",
        element: <Login />
    },

    {
        path: "/register",
        element: <Register />
    },

    {
        path: "/logout",
        element: <Logout />
    },

    // Pages avec Layout
    {
        element: <Layout />,

        children: [

            // Home
            {
                path: "/",
                element: <Home />
            },

            {
                path: "/about",
                element: <About />
            },

            // Leagues
            {
                path: "/leagues",
                element: <LeagueList />
            },

            {
                path: "/leagues/:id",
                element: <LeagueDetail />
            },

            {
                path: "/addLeague",
                element: <LeagueAdd />
            },

            {
                path: "/leagues/:id/edit",
                element: <LeagueEdit />
            },

            // Clubs
            {
                path: "/clubs",
                element: <ClubList />
            },

            {
                path: "/clubs/:id",
                element: <ClubDetail />
            },

            {
                path: "/addclub",
                element: <ClubAdd />
            },

            {
                path: "/clubs/:id/edit",
                element: <ClubEdit />
            },

            // Players
            {
                path: "/players",
                element: <PlayerList />
            },

            {
                path: "/players/:id",
                element: <PlayerDetail />
            },

            {
                path: "/addplayer",
                element: <PlayerAdd />
            },

            {
                path: "/players/:id/edit",
                element: <PlayerEdit />
            },

            // Matchs
            {
                path: "/matchs",
                element: <MatchList />
            },

            {
                path: "/matchs/:id",
                element: <MatchDetail />
            },

            {
                path: "/addMatch",
                element: <MatchAdd />
            },

            {
                path: "/matchs/:id/edit",
                element: <MatchEdit />
            }

        ]
    }

]);

export default router;