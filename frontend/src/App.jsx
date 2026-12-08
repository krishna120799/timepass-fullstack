import { RouterProvider } from "react-router-dom"
import { routes } from "./routes/routes"
import { ToastContainer } from "react-toastify"


const App = () => {
    return (
        <>
            <RouterProvider router={routes}></RouterProvider>
            <ToastContainer/>
        </>
    )
}

export default App
