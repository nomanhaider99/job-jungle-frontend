import { createBrowserRouter } from "react-router-dom";
import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import FeaturesPage from "./pages/Features";
import Contact from "./pages/Contact";
import Signin from "./pages/Signin";
import Dashboard from "./pages/Dashboard";

export const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <Landing />
        },
        {
            path: '/signup',
            element: <Signup />
        },
        {
            path: '/signin',
            element: <Signin />
        },
        {
            path: '/features',
            element: <FeaturesPage />
        },
        {
            path: '/contact',
            element: <Contact />
        },
        {
            path: '/dashboard',
            element: <Dashboard />
        },
    ]
);