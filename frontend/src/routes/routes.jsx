import { createBrowserRouter } from "react-router-dom"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Dashboard from "../components/dashboard/Dashboard"
import ProtectedRoute from "../protectedroutes/ProtectedRoute"
import DashBoardHome from "../components/dashboard/dashboardHome/DashBoardHome"
import CreatePost from "../components/dashboard/createPost/CreatePost"
import AuthRoute from "../authroute/AuthRoute"

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <AuthRoute><Home /></AuthRoute>
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/dashboard",
        element: <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>,
        children: [
            {
                path: "/dashboard",
                element: <DashBoardHome />
            },
            {
                path: "/dashboard/createpost",
                element: <CreatePost />
            }
        ]
    }
])