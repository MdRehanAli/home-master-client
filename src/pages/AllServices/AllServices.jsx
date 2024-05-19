import { Helmet } from "react-helmet-async";
import AllServicesCard from "./AllServicesCard";
import { useLoaderData } from "react-router-dom";


const AllServices = () => {

    const allServices = useLoaderData()

    return (
        <div>
            <Helmet>
                <title>Home Masters | All Services</title>
            </Helmet>
            <div className="max-w-7xl mx-auto my-16">
                <h1 className="text-5xl text-center">All Our Services</h1>
                <div className="w-1/2 mt-4 mx-auto dark:text-black">
                    <label className="input input-bordered flex items-center gap-2">
                        <input type="text" className="grow" placeholder="Search" />
                        <span className="badge-xl rounded-lg p-1 bg-orange-400">Optional</span>
                    </label>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-16">
                    {
                        allServices.map(allService => <AllServicesCard key={allService._id} allService={allService}></AllServicesCard>)
                    }
                </div>
            </div>
        </div>
    );
};

export default AllServices;