
export const login = (username, password) => ({
  type: "AUTH/LOGIN",
  payload: { username, password }
});

export const register = (user) => ({
  type: "AUTH/REGISTER",
  payload: user
});

export const logout = () => ({
  type: "AUTH/LOGOUT"
});

export const addLeague = (league) => ({
  type: "LEAGUE/ADD",
  payload: league
});

export const updateLeague = (league) => ({
  type: "LEAGUE/UPDATE",
  payload: league
});

export const addClub = (club) => ({
  type: "CLUB/ADD",
  payload: club
});

export const updateClub = (club) => ({
  type: "CLUB/UPDATE",
  payload: club
});

export const addPlayer = (player) => ({
  type: "PLAYER/ADD",
  payload: player
});

export const updatePlayer = (player) => ({
  type: "PLAYER/UPDATE",
  payload: player
});


export const addMatch = (match) => ({ type: "MATCH/ADD", payload: match });

export const updateMatch = (match) => ({
  type: "MATCH/UPDATE",
  payload: match
});


export const fetchLeagues = () => {
  return async (dispatch, getState) => {

    if (getState().league.loaded) return;

    dispatch({ type: "LEAGUE/FETCH_REQUEST" });

    try {
      const response = await fetch(
        "https://worldcup26.ir/get/soccer/leagues"
      );

      const data = await response.json();

      const leagues = data.map((league, index) => ({
        id: index + 1,
        name: league.name,
        country: league.country,
        season: league.season,
        year: league.year,
        status: "active"
      }));

      dispatch({
        type: "LEAGUE/FETCH_SUCCESS",
        payload: leagues
      });

    } catch (error) {

      dispatch({
        type: "LEAGUE/FETCH_FAILURE",
        payload: error.message
      });

    }
  };
};