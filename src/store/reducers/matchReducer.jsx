import { initialMatchs } from "../initialData";
import { nextId } from "../../utils";

const initialState = {
  matchs: initialMatchs
};

export default function matchReducer(state = initialState, action) {

  switch (action.type) {

    case "MATCH/ADD":
      const newMatch = {
        ...action.payload, id: nextId(state.matchs)
      };

      return {
        ...state, matchs: [...state.matchs, newMatch]
      };

    case "MATCH/UPDATE":
      return {
        ...state, matchs: state.matchs.map(match => {
          if (match.id === action.payload.id) {
            return action.payload;
          }
          return match;
        })
      };

    default:
      return state;
  }
}