import { Helmet } from "react-helmet-async";
import { Link, useLoaderData } from "react-router-dom";


const AllServicesDetails = () => {
    const allService = useLoaderData()
    const {_id, serviceImage, serviceName, price, serviceArea, description, providerName, providerImage, } = allService
    return (
        <div className='max-w-7xl mx-auto my-16'>
            <Helmet>
                <title>Home Masters | Details</title>
            </Helmet>
            <div className="p-5 dark:shadow-orange-400 shadow-2xl rounded-2xl">
                <div className="flex flex-col  justify-between gap-8">
                    <figure><img className="rounded-xl" src={serviceImage} alt="Services" /></figure>
                    <h2 className="font-bold text-2xl text-center mt-8">Service Name: {serviceName}</h2>
                    <div className="">
                        <div className="flex justify-center">
                            <img className="w-1/4 md:w-3/5 rounded-sm" src={providerImage} alt="Service Provider" />
                        </div>
                        <div className="text-center">
                            <h3 className="font-bold mt-4">Service provider: <br /> <span className="text-orange-400">{providerName}</span></h3>
                            <h3 className="font-bold">Service Area: <br /> <span className="text-orange-400">{serviceArea}</span></h3>
                        </div>

                    </div>
                </div>
                <div className="px-12 mb-6">
                    <p className="my-5 text-xl text-center"><span >Description:</span> {description}</p>
                    <h3 className="font-bold text-center mb-6 text-3xl">Price: {price}</h3>
                    <div className="card-actions justify-center">
                    </div>
                </div>
                <div className="card-actions justify-center">
                        <Link to = {`/bookedService/${_id}`}>
                            <button className="btn btn-xl btn-block btn-info hover:bg-orange-400">Book Now</button>
                        </Link>
                    </div>
            </div>
        </div>
    );
};

export default AllServicesDetails;