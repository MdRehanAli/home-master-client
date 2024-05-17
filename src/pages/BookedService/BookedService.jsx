
import { useContext } from 'react';
import { useLoaderData } from 'react-router-dom';
import { AuthContext } from '../../providers/AuthProvider';
import { Helmet } from 'react-helmet-async';

const BookedService = () => {

    const service = useLoaderData()
    const { _id, service_image, service_name, service_description, service_provider_image, service_provider_name, service_price } = service
    const { user } = useContext(AuthContext)

    const handleBookService = event => {
        event.preventDefault()
        const form = event.target
        const id = form.id.value
        const serviceName = form.serviceName.value
        const image = form.image.value
        const email = form.email.value
        const providerName = form.providerName.value
        const currentUserEmail = form.currentUserEmail.value
        const date = form.date.value
        const userName = form.userName.value
        const specialInstruction = form.specialInstruction.value
        const price = form.price.value


        const userInfo = { id, serviceName, image, email, providerName, currentUserEmail, date, userName, specialInstruction, price }

        console.log(userInfo)

        fetch('http://localhost:5000/bookings', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(booking)
        })
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                if (data.insertedId) {
                    alert('service book successfully')
                }
            })

    }

    return (
        <div className='max-w-7xl mx-auto '>
            <Helmet>
                <title>Home Masters | Booked Services</title>
            </Helmet>
            <div className="max-w-7xl mx-auto my-16">
                <h1 className="text-5xl text-center">All Our Services</h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-16">
                    {
                        // allServices.map(allService => <AllServicesCard key={allService._id} allService={allService}></AllServicesCard>)
                    }
                </div>
            </div>
            <h1 className="text-center text-3xl">Booking our service</h1>

            <form onSubmit={handleBookService} className="card-body">
                <div className="max-w-7xl mx-auto my-16">
                    <h1 className="text-5xl text-center">Add Service</h1>
                    <div className='max-w-7xl mx-auto '>
                        <h1 className="text-center text-3xl">Booking our service</h1>

                        <form onSubmit={handleBookService} className="card-body">
                            <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Service ID</span>
                                    </label>
                                    <input name="id" type="text" placeholder="ID" className="input input-bordered" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Service Name</span>
                                    </label>
                                    <input name="serviceName" type="text" placeholder="Service Name" className="input input-bordered" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Image</span>
                                    </label>
                                    <input name="image" type="text" placeholder="Image" className="input input-bordered" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Email</span>
                                    </label>
                                    <input type="email" name="email" placeholder="email" className="input input-bordered" required />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Provider name</span>
                                    </label>
                                    <input type="text" name="providerName" placeholder="Provider name" className="input input-bordered" required />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Current User Email</span>
                                    </label>
                                    <input type="text" name="currentUserEmail" placeholder="Current User Email" className="input input-bordered" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Current User Name</span>
                                    </label>
                                    <input type="text" name="userName" placeholder="Current User Name" className="input input-bordered" required />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Date</span>
                                    </label>
                                    <input type="date" name="date" placeholder="date" className="input input-bordered" required />

                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Special Instruction</span>
                                    </label>
                                    <input type="text" name="specialInstruction" placeholder="Special Instruction" className="input input-bordered" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Price</span>
                                    </label>
                                    <input type="text" name="price" placeholder="price" className="input input-bordered" required />
                                </div>

                            </div>
                            <div className="form-control mt-6">
                                <button className="btn btn-primary" type="submit">Purchase Now</button>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="form-control mt-6">
                    <button className="btn btn-primary" type="submit">Purchase Now</button>
                </div>
            </form>
        </div>
    );
};

export default BookedService;