import { createBrowserRouter } from "react-router";
import MaineLayout from "../MaineLayout/MaineLayout";
import Home from "../Home/Home";
import AllApps from "../AllApps/AllApps";
import Installation from "../Installation/Installation";
import DetailsApp from "../DetailsApp/DetailsApp";

 const router = createBrowserRouter([
  {
    path: "/",
    Component: MaineLayout,
    children: [
      { index: true, Component: Home },
      { path: "/apps", Component: AllApps },
      { path: "/Installation", Component: Installation },
      {
        path: "/apps/details/:id",
        loader: () => fetch("/data.json").then((res) => res.json()),
        Component: DetailsApp,
      },
    ],
  },
]);


export default router