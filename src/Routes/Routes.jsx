import { createBrowserRouter } from "react-router";
import PNF from "../pages/PNF.jsx";
import Root from "../components/Roots/Root.jsx";
import Home from "../components/Home/Home.jsx";
import Apps from "../components/Apps/Apps.jsx";
import Details from "../components/App/Details.jsx";
import Installed from "../components/Installed/Installed.jsx";




export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <PNF></PNF>,
        children: [
            {
                index: true,
                loader: () => fetch('./data.json'),
                path: "/",
                Component: Home,
            },
            {
                path: '/apps',
                loader: () => fetch('./data.json'),
                Component: Apps
            },
            {
                path: '/installed',
                loader: () => fetch('./data.json'),
                Component: Installed
            },
            {
                path: '/details/:id',
                loader: () => fetch('./data.json'),
                Component: Details,
            }
        ]
    },
]);