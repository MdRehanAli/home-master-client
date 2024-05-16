import { useContext } from "react";
import { Helmet } from "react-helmet-async";
import { AuthContext } from "../../providers/AuthProvider";
import Swal from "sweetalert2";


const AddService = () => {
    const { user } = useContext(AuthContext)


    const handleAddService = event => {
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


        const allService = { serviceImage, serviceName, price, serviceArea, description, providerName, providerImage, email}

        // console.log(allService)

        fetch('https://home-masters-server.vercel.app/allServices', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(allService)
        })
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                if (data.insertedId) {
                    Swal.fire({
                        title: 'Added Successfully',
                        text: 'Do you want to continue',
                        icon: 'success',
                        confirmButtonText: 'Done'
                    })
                }
            })

    }

    return (
        <div className="max-w-7xl mx-auto ">
            <Helmet>
                <title>Home Masters | Add Service</title>
            </Helmet>
            <form onSubmit={handleAddService} className="card-body">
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

export default AddService;