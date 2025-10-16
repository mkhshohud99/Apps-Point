import { createBrowserRouter } from "react-router";
import PNF from "../pages/PNF.jsx";
import Root from "../components/Roots/Root.jsx";
import Home from "../components/Home/Home.jsx";




export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <PNF></PNF>,
        children: [
            {
                index: true,
                path: "/",
                Component: Home,
            }
        ]
    },
]);