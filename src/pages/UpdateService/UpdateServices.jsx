import { useContext } from "react";
import { Helmet } from "react-helmet-async";
import { useLoaderData } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";
import Swal from "sweetalert2";


const UpdateServices = () => {
    const { user } = useContext(AuthContext)

    const UpdateServices = useLoaderData();

    const { _id, serviceImage, serviceName, price, serviceArea, description, providerName, providerImage, email } = UpdateServices

    const handleUpdateService = event => {
        event.preventDefault()
        const form = event.target
        const serviceImage = form.serviceImage.value
        const serviceName = form.serviceName.value
        const price = form.price.value
        const serviceArea = form.serviceArea.value
        const description = form.description.value
        const email = form.email.value
        const providerName = form.providerName.value
        const providerImage = form.providerImage.value


        const UpdatedService = { serviceImage, serviceName, price, serviceArea, description, providerName, providerImage, email }

        console.log(UpdatedService)

        fetch(`https://home-masters-server.vercel.app/allServices/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(UpdatedService)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.modifiedCount > 0) {
                    Swal.fire({
                        title: 'Success!',
                        text: 'Service Update Successfully',
                        icon: 'success',
                        confirmButtonText: 'Done'
                    })
                }
            })
    }

    return (
        <div className="max-w-7xl mx-auto shadow-2xl dark:shadow-orange-400 dark:text-black dark:bg-white rounded-3xl my-16">
            <Helmet>
                <title>Home Masters | Update Services</title>
            </Helmet>
            <div className="max-w-7xl mx-auto mt-16 pt-12">
                <h1 className="text-5xl text-center text-orange-400">Update your Services</h1>
            </div>
            <form onSubmit={handleUpdateService} className="card-body ">
                <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Image</span>
                        </label>
                        <input name="serviceImage" defaultValue={serviceImage} type="text" placeholder="service Image" className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Name</span>
                        </label>
                        <input name="serviceName" defaultValue={serviceName} type="text" placeholder="Service Name" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Price</span>
                        </label>
                        <input type="text" defaultValue={price} name="price" placeholder="price" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Area</span>
                        </label>
                        <input name="serviceArea" defaultValue={serviceArea} type="text" placeholder="Service Area" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Description</span>
                        </label>
                        <input name="description" defaultValue={description} type="text" placeholder="Description" className="input input-bordered" required />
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
                    <button className="btn btn-primary" type="submit">Update Service</button>
                </div>
            </form>
        </div>
    );
};

export default UpdateServices;