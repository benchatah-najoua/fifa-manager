import { initialLeagues } from "../initialData";
import { nextId } from "../../utils";

const initialState = {
  leagues: initialLeagues,
  loading: false,
  error: null,
  loaded: false
};

export default function leagueReducer(state = initialState, action) {

  switch (action.type) {

    case "LEAGUE/FETCH_REQUEST":
      return {
        ...state,
        loading: true,
        error: null
      };

    case "LEAGUE/FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        loaded: true,
        leagues: action.payload
      };

    case "LEAGUE/FETCH_FAILURE":
      return {
        ...state,
        loading: false,
        loaded: true,
        error: action.payload
      };

    case "LEAGUE/ADD":
      const newLeague = {
        ...action.payload,
        id: nextId(state.leagues)
      };

      return {
        ...state, leagues: [...state.leagues, newLeague]
      };

    case "LEAGUE/UPDATE":
      return {
        ...state,
        leagues: state.leagues.map(league => {
          if (league.id === action.payload.id) {
            return action.payload;
          }
          return league;
        })
      };

    default:
      return state;
  }
}