const initialState = {
  isAuthenticated: false,
  user: null,
  users: [],
  error: null
};

export default function authReducer(state = initialState, action) {

  switch (action.type) {

    case "AUTH/REGISTER":
      return {
        ...state,
        users: [...state.users, action.payload],
        error: null
      };

    case "AUTH/LOGIN":

      const user = state.users.find(
        u => u.username === action.payload.username &&
          u.password === action.payload.password
      );

      if (user) {
        return {
          ...state,
          isAuthenticated: true,
          user: user,
          error: null
        };
      }

      return {
        ...state,
        isAuthenticated: false,
        user: null,
        error: "login ou mot de passe n’est pas valide"
      };

    case "AUTH/LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        error: null
      };

    default:
      return state;
  }
}