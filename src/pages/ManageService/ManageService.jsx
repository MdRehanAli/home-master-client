import { Helmet } from "react-helmet-async";
import { useLoaderData } from "react-router-dom";
import ManageServicesCard from "./ManageServicesCard";


const ManageService = () => {

    const manageServices = useLoaderData()

    return (
        <div>
            <Helmet>
                <title>Home Masters | Manage Services</title>
            </Helmet>
            <div className="max-w-7xl mx-auto my-16">
                <h1 className="text-5xl text-center">Manage Service</h1>
                <div className="grid grid-cols-1 gap-6 mt-16">
                    {
                        manageServices.map(manageService => <ManageServicesCard key={manageService._id} manageService={manageService}></ManageServicesCard>)
                    }
                </div>
            </div>
        </div>
    );
};

export default ManageService;