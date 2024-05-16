import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import Home from "../pages/Home/Home/Home";
import ErrorPage from "../pages/SharedPages/ErrorPage/ErrorPage";
import Login from "../pages/Login/Login";
import Registration from "../pages/Registration/Registration";
import DetailsView from "../pages/DetailsView/DetailsView";
import BookedService from "../pages/BookedService/BookedService";
import AllServices from "../pages/AllServices/AllServices";
import AddService from "../pages/AddService/AddService";
import ManageService from "../pages/ManageService/ManageService";
import ServiceToDo from "../pages/ServiceToDo/ServiceToDo";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Main></Main>,

        errorElement: <ErrorPage></ErrorPage>,
        
        children: [
            {
                path: '/',
                element: <Home></Home>,
            },
            {
                path: '/allServices',
                element: <AllServices></AllServices>,
            },
            {
                path: '/addService',
                element: <AddService></AddService>,
            },
            {
                path: '/manageService',
                element: <ManageService></ManageService>,
            },
            {
                path: '/serviceToDo',
                element: <ServiceToDo></ServiceToDo>,
            },
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: '/registration',
                element: <Registration></Registration>
            },
            {
                path: '/service/:id',
                element: <DetailsView></DetailsView>,
                loader: ({params}) => fetch(`http://localhost:5000/services/${params.id}`),
            },
            {
                path: '/bookedService',
                element: <BookedService></BookedService>,
                loader: ({params}) => fetch(`http://localhost:5000/services/service/${params.id}`),
            },
        ]
    },
]);

export default router