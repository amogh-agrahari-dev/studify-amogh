import React from "react";
import ReactDOM from "react-dom/client";
import
{
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import App from "./App";
import "./index.css";
import Login from "./routes/auth/Login";
import Register from "./routes/auth/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/auth/login",
    element: <Login />,
  },
  {
    path: "/auth/register",
    element: <Register />,
  },


]);

ReactDOM.createRoot(document.getElementById("root")).render(

  <React.StrictMode>

    <RouterProvider router={ router } />
    {/* </ToastContainer> */ }
  </React.StrictMode>
);