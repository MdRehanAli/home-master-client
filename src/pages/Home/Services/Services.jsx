import { useEffect, useState } from "react";
import ServicesCard from "./ServicesCard";
import { Link } from "react-router-dom";


const Services = () => {

    const [services, setServices] = useState([])
    useEffect(() => {
        fetch('https://home-masters-server.vercel.app/services')
            .then(res => res.json())
            .then(data => setServices(data))
    }, [])

    return (
        <div className="max-w-7xl mx-auto my-16">
            <div className="text-center">
                <h1 className="text-5xl font-bold text-orange-400">Our Popular Services</h1>
                <div className="flex justify-center">
                    <p className="w-4/5 md:w-3/5 mt-4 text-xl">From leaky faucets to full remodels, we have got you covered. Our expert team delivers top-notch repairs and renovations, ensuring your home is always in top shape. Trust us to bring your vision to life, one project at a time.</p>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-16">
                {
                    services.map(service => <ServicesCard key={service._id} service = {service}></ServicesCard>)
                }
            </div>
            <div className="flex justify-center mt-8">
                <Link className=" btn btn-info hover:bg-orange-400" to="/allServices">View All Services</Link>
            </div>
        </div>
    );
};

export default Services;