import router from "../../router";

const PUBLIC_ACTIONS = [
  "AUTH/LOGIN",
  "AUTH/REGISTER",
  "AUTH/LOGOUT"
];

const loggerMiddleware = store => next => action => {

  console.log("état précédent :", store.getState());
  console.log("action :", action);

  if (
    !PUBLIC_ACTIONS.includes(action.type) &&
    !store.getState().auth.isAuthenticated
  ) {
    console.warn("Utilisateur non connecté");
    router.navigate("/login");
    return;
  }

  const result = next(action);

  console.log("nouvel état :", store.getState());

  return result;
};

export default loggerMiddleware;