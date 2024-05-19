import { Helmet } from "react-helmet-async";
import AllServicesCard from "./AllServicesCard";
import { useLoaderData } from "react-router-dom";
import { useEffect, useState } from "react";


const AllServices = () => {

    const [ascending, setAscending] = useState(true)
    const allServices = useLoaderData()
    const [allService, setAllService] = useState(ascending)

    useEffect(() => {
        fetch(`https://home-masters-server.vercel.app/allServices?sort=${ascending? 'ascending': 'descending'}`, {credentials: "include"})
        .then(res => res.json())
        .then(data => setAllService(data))
    }, [ascending])

    return (
        <div>
            <Helmet>
                <title>Home Masters | All Services</title>
            </Helmet>
            <div className="max-w-7xl mx-auto my-16">
                <h1 className="text-5xl text-center">All Our Services</h1>
                <div className="w-1/2 mt-4 mx-auto dark:text-black">
                    <label className="input input-bordered flex items-center gap-2">
                        <input type="text" className="grow" placeholder="Search by Price" />
                    <button className="badge-xl rounded-lg p-1 bg-orange-400" onClick={() => setAscending(!ascending)}>
                        {
                            ascending? 'Price: High to Low' : 'Price: Low to High'
                        }
                    </button>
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