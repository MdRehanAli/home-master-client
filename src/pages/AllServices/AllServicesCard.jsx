import { Link } from "react-router-dom";


const AllServicesCard = ({allService}) => {
    const {_id, serviceImage, serviceName, price, serviceArea, description, providerName, providerImage, email } = allService

    return (
        <div data-aos="flip-left" className="p-5 dark:shadow-orange-400 shadow-2xl rounded-2xl">
            <div className="flex flex-col md:flex-row justify-between gap-8">
                <figure><img className="rounded-xl" src={serviceImage} alt="Services" /></figure>
                <div className="">
                    <div className="flex justify-center">
                        <img className="w-1/4 md:w-3/5 rounded-sm" src={providerImage} alt="Service Provider" />
                    </div>
                    <div className="text-center">
                        <h3 className="font-bold mt-4">Service provider: <br /> <span className="text-orange-400">{providerName}</span></h3>
                        <h2 className="text-center">Email: {email}</h2>
                        <h2 className="text-center">Service Area: {serviceArea}</h2>
                    </div>

                </div>
            </div>
            <div className="px-12 mb-6">
                <h2 className="font-bold text-2xl text-center mt-8">Service Name: {serviceName}</h2>

                <p title={description} className="my-5 text-center">Description: {description} </p>
                <h3 className="font-bold text-center mb-6">Price: {price}</h3>
                <div className="card-actions justify-center">
                    <Link to={`/allServices/${_id}`}>
                        <button className="btn btn-block btn-info hover:bg-orange-400">View Details</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AllServicesCard;