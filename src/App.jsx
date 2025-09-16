import { RouterProvider } from "react-router-dom";
import "./App.css";
import { router } from "./utils/routes/AllRoutes";
import { useState } from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const login = (user) => setCurrentUser(user);
  const isAuthenticated = !!currentUser;

  return (
    <>
      <Provider store={store}>
        <RouterProvider router={router(isAuthenticated, currentUser, login)} />
      </Provider>
    </>
  );
}

export default App;
