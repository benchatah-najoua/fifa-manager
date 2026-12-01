import { initialPlayers } from "../initialData";
import { nextId } from "../../utils";

const initialState = {
  players: initialPlayers
};

export default function playerReducer(state = initialState, action) {

  switch (action.type) {

    case "PLAYER/ADD":
      const newPlayer = {
        ...action.payload,
        id: nextId(state.players)
      };

      return { ...state, players: [...state.players, newPlayer] };

    case "PLAYER/UPDATE":
      return {
        ...state, players: state.players.map(player => {
          if (player.id === action.payload.id) {
            return action.payload;
          }
          return player;
        })
      };

    default:
      return state;
  }
}