
import { Helmet } from 'react-helmet-async';
import { Link, useLoaderData } from 'react-router-dom';

const DetailsView = () => {

    const service = useLoaderData()
    const { service_image, service_name, service_description, service_provider_image, service_provider_name, service_price } = service

    return (
        <div className='max-w-7xl mx-auto my-16'>
            <Helmet>
                <title>Home Masters | Details</title>
            </Helmet>
            <div className="p-5 dark:shadow-orange-400 shadow-2xl rounded-2xl">
                <div className="flex flex-col  justify-between gap-8">
                    <figure><img className="rounded-xl" src={service_image} alt="Services" /></figure>
                    <h2 className="font-bold text-2xl text-center mt-8">Service Name: {service_name}</h2>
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
                    <p className="my-5 text-xl text-center"><span >Description:</span> {service_description}</p>
                    <h3 className="font-bold text-center mb-6 text-3xl">Price: {service_price}</h3>
                    <div className="card-actions justify-center">
                        <Link to="/bookedService">
                            <button className="btn btn-xl btn-block btn-info hover:bg-orange-400">Book Now</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailsView;