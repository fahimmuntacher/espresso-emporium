import { createBrowserRouter } from "react-router";
import MainLayout from "../Components/MainLayout/MainLayout";
import Home from "../Pages/Home/Home";
import AddCoffe from "../Pages/AddCoffee/AddCoffe";
import Register from "../Pages/Register/Register";
import Login from "../Pages/Login/Login";
import PrivateRoute from "../Utilites/PrivateRoute/PrivateRoute";
import ProductDetail from "../ProductDetails/ProductDetail";
import CoffeeEdit from "../CoffeEdit/CoffeeEdit";

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout></MainLayout>,
        children: [
            {
                index: true,
                element: <Home></Home>
            },
            {
                path: "/register",
                element: <Register></Register>
            },
            {
                path: "/login",
                element: <Login></Login>
            },
            {
                path: "/add-coffee",
                element: <PrivateRoute><AddCoffe></AddCoffe></PrivateRoute>
            },
            {
                path: "/coffee-detail/:id",
                element: <PrivateRoute><ProductDetail></ProductDetail></PrivateRoute>
            },
            {
                path: "/coffee-edit/:id",
                element: <PrivateRoute><CoffeeEdit></CoffeeEdit></PrivateRoute>
            },
            
        ]
    }
])

export default router