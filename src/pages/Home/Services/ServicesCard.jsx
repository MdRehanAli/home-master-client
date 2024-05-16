import { Link } from "react-router-dom";
import AOS from 'aos';
import 'aos/dist/aos.css'; 

AOS.init();

const ServicesCard = ({ service }) => {

    const {_id, service_image, service_name, service_description, service_provider_image, service_provider_name, service_price } = service

    return (
        <div data-aos="flip-left" className="p-5 dark:shadow-orange-400 shadow-2xl rounded-2xl">
            <div className="flex flex-col md:flex-row justify-between gap-8">
                <figure><img className="rounded-xl" src={service_image} alt="Services" /></figure>
                <div className="">
                    <div className="flex justify-center">
                        <img className="w-1/4 md:w-3/5 rounded-sm" src={service_provider_image} alt="Service Provider" />
                    </div>
                    <div className="text-center">
                        <h3 className="font-bold my-4">Service provider: <br /> <span className="text-orange-400">{service_provider_name}</span></h3>
                    </div>

                </div>
            </div>
            <div className="px-12 mb-6">
                <h2 className="font-bold text-2xl text-center mt-8">Service Name: {service_name}</h2>
                <p title={service_description} className="my-5 text-center">Description {service_description.slice(0, 100)}<span title={service_description}>.......</span> </p>
                <h3 className="font-bold text-center mb-6">Price: {service_price}</h3>
                <div className="card-actions justify-center">
                    <Link to={`/service/${_id}`}>
                        <button className="btn btn-block btn-info hover:bg-orange-400">View Details</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ServicesCard;