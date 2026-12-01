import { initialClubs } from "../initialData";
import { nextId } from "../../utils";

const initialState = {
  clubs: initialClubs
};

export default function clubReducer(state = initialState, action) {

  switch (action.type) {

    case "CLUB/ADD":
      const newClub = {
        ...action.payload,
        id: nextId(state.clubs)
      };

      return {
        ...state,
        clubs: [...state.clubs, newClub]
      };

    case "CLUB/UPDATE":
      return {
        ...state,
        clubs: state.clubs.map(club => {
          if (club.id === action.payload.id) {
            return action.payload;
          }
          return club;
        })
      };

    default:
      return state;
  }
}