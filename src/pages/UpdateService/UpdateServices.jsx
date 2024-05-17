import { useContext } from "react";
import { Helmet } from "react-helmet-async";
import { useLoaderData } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";


const UpdateServices = () => {
    const { user } = useContext(AuthContext)

    const UpdateServices = useLoaderData();
    const { _id, serviceImage, serviceName, price, serviceArea, description, providerName, providerImage, email } = UpdateServices

    return (
        <div>
            <Helmet>
                <title>Home Masters | Update Services</title>
            </Helmet>
            <div className="max-w-7xl mx-auto my-16">
                <h1 className="text-5xl text-center">Update Your Service </h1>
            </div>
            <form className="card-body ">
                <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Image</span>
                        </label>
                        <input name="serviceImage" type="text" placeholder="service Image" className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Name</span>
                        </label>
                        <input name="serviceName" type="text" placeholder="Service Name" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Price</span>
                        </label>
                        <input type="text" name="price" placeholder="price" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Area</span>
                        </label>
                        <input name="serviceArea" type="text" placeholder="Service Area" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Description</span>
                        </label>
                        <input name="description" type="text" placeholder="Description" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Email</span>
                        </label>
                        <input type="email" name="email" defaultValue={user?.email} placeholder="email" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Provider Image</span>
                        </label>
                        <input type="text" name="providerImage" defaultValue={user?.photoURL} placeholder="Provider Image" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Provider name</span>
                        </label>
                        <input type="text" name="providerName" defaultValue={user?.displayName} placeholder="Provider name" className="input input-bordered" required />
                    </div>



                </div>
                <div className="form-control mt-6">
                    <button className="btn btn-primary" type="submit">Add Service</button>
                </div>
            </form>
        </div>
    );
};

export default UpdateServices;