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
import PrivateRoutes from "./PrivateRoutes";
import AllServicesDetails from "../pages/AllServices/AllServicesDetails";
import UpdateServices from "../pages/UpdateService/UpdateServices";
import Bookings from "../pages/Bookings/Bookings";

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
                loader: () => fetch('https://home-masters-server.vercel.app/allServices')
            },
            {
                path: '/allServices/:id',
                element: <PrivateRoutes><AllServicesDetails></AllServicesDetails></PrivateRoutes>,
                loader: ({params}) => fetch(`https://home-masters-server.vercel.app/allServices/${params.id}`),
            },
            
            {
                path: '/addService',
                element: <PrivateRoutes><AddService></AddService></PrivateRoutes>
            },
            {
                path: '/manageService',
                element: <PrivateRoutes><ManageService></ManageService></PrivateRoutes>,
                loader: () => fetch('https://home-masters-server.vercel.app/allServices')
            },
            {
                path: '/updatedService/:id',
                element: <PrivateRoutes><UpdateServices></UpdateServices></PrivateRoutes>,
                loader: ({params}) => fetch(`https://home-masters-server.vercel.app/allServices/${params.id}`),
            },
            {
                path: '/serviceToDo',
                element: <PrivateRoutes><ServiceToDo></ServiceToDo></PrivateRoutes>,
            },
            {
                path: '/service/:id',
                element: <PrivateRoutes><DetailsView></DetailsView></PrivateRoutes>,
                loader: ({params}) => fetch(`https://home-masters-server.vercel.app/services/${params.id}`),
            },
            {
                path: '/bookedService/:id',
                element: <PrivateRoutes><BookedService></BookedService></PrivateRoutes>,
                loader: ({params}) => fetch(`https://home-masters-server.vercel.app/allServices/${params.id}`),
            },
            {
                path: '/bookings',
                element: <PrivateRoutes><Bookings></Bookings></PrivateRoutes>,
            },
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: '/registration',
                element: <Registration></Registration>
            },
        ]
    },
]);

export default router