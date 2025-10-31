import { createBrowserRouter } from "react-router-dom";
import Register from "../pages/Register";
import Login from "../pages/Login";
import App from "../App";
import Dashboard from "../pages/Dashboard";
import EditProfile from "../component/EditProfile";

export let myRoutes = createBrowserRouter([
  {
    path: "/",
    element:<App/>,
    children: [
      {
        path: "/",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path:"/dashboard",
        element:<Dashboard/>,
      },
      {
        path:"/edit",
        element:<EditProfile/>
      }
    ],
  },
]);
