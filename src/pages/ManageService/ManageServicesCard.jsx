import { Link } from "react-router-dom";


const ManageServicesCard = ({ manageService }) => {

    const { _id, serviceImage, serviceName, price, serviceArea, description, providerName, providerImage, email } = manageService

    return (
        <div className="p-5 dark:shadow-orange-400 shadow-md rounded-2xl ">
            <div className="flex flex-col lg:flex-row justify-between gap-2 items-center">
                <figure><img className="rounded-xl" src={serviceImage} alt="Services" /></figure>

                <div className="px-2 lg:px-12">
                    <h2 className="font-bold text-2xl text-center mt-2">Service Name: {serviceName}</h2>
                    <p title={description} className="text-justify">Description: {description} </p>
                    <h3 className="font-bold text-center mb-6">Price: {price}</h3>
                </div>

                <div className="">
                    <div className="flex justify-center">
                        <img className="w-2/4 lg:w-3/5 rounded-sm" src={providerImage} alt="Service Provider" />
                    </div>
                    <div className="text-center">
                        <h3 className="font-bold mt-4">Service provider: <br /> <span className="text-orange-400">{providerName}</span></h3>
                        <h2 className="text-center">Email: {email}</h2>
                        <h2 className="text-center">Service Area: {serviceArea}</h2>
                    </div>

                </div>
                <div className="flex flex-row lg:flex-col justify-center gap-6 items-center border-orange-400 lg:border-l-2 pl-4 lg:py-16">
                        <div className="card-actions justify-center">
                            <Link to={`/manageService/${_id}`}>
                                <button className="btn btn-block btn-info hover:bg-orange-400">Update</button>
                            </Link>
                        </div>
                        <div className="card-actions justify-center">
                            <Link to={`/manageService/${_id}`}>
                                <button className="btn btn-block btn-info hover:bg-orange-400">Delete</button>
                            </Link>
                        </div>
                    </div>
            </div>
        </div>
    );
};

export default ManageServicesCard;