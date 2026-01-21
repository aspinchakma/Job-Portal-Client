import { createBrowserRouter } from "react-router-dom";
import Home from "../Layouts/Home";
import MainLayout from "../Layouts/MainLayout";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "",
        Component: Home,
      },
    ],
  },
]);

export default Router;
