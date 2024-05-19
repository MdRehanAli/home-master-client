
import { useContext } from 'react';
import { useLoaderData } from 'react-router-dom';
import { AuthContext } from '../../providers/AuthProvider';
import { Helmet } from 'react-helmet-async';
import Swal from 'sweetalert2';

const BookedService = () => {

    const bookedService = useLoaderData()
    const { _id, serviceImage, serviceName, price, providerEmail, providerName } = bookedService
    const { user } = useContext(AuthContext)

    const handleBookService = event => {
        event.preventDefault()
        const form = event.target
        const id = form.serviceID.value
        const serviceName = form.serviceName.value
        const serviceImage = form.serviceImage.value
        const providerEmail = form.providerEmail.value
        const providerName = form.providerName.value
        const userEmail = user?.email
        const userName = user?.displayName
        const date = form.date.value
        const serviceArea = form.serviceArea.value
        const price = form.price.value
        const status = form.status.value

        const book = {
            bookId: id,
            serviceName,
            serviceImage,
            providerEmail,
            providerName,
            userEmail,
            userName,
            date,
            serviceArea,
            price,
            status
        }

        console.log(book)

        fetch('https://home-masters-server.vercel.app/bookings', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(book)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.insertedId) {
                    Swal.fire({
                        title: 'Booked Successfully',
                        text: 'Do you want to continue',
                        icon: 'success',
                        confirmButtonText: 'Done'
                    })
                }
            })

    }

    return (
        <div className='max-w-7xl mx-auto shadow-2xl dark:shadow-orange-400 dark:text-black dark:bg-white rounded-3xl my-16'>
            <Helmet>
                <title>Home Masters | Booked Services</title>
            </Helmet>
            <div className='max-w-7xl mx-auto mt-16 pt-12'>
                <h1 className="text-5xl text-center text-orange-400">Book This Service</h1>
            </div>

            <form onSubmit={handleBookService} className="card-body ">
                <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service ID</span>
                        </label>
                        <input name="serviceID" readOnly defaultValue={_id} type="text" placeholder="Service ID" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Name</span>
                        </label>
                        <input name="serviceName" readOnly defaultValue={serviceName} type="text" placeholder="Service Name" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Image</span>
                        </label>
                        <input name="serviceImage" readOnly defaultValue={serviceImage} type="text" placeholder="service Image" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Provider Email</span>
                        </label>
                        <input type="email" name="providerEmail" readOnly defaultValue={providerEmail} placeholder="Provider Email" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Provider name</span>
                        </label>
                        <input type="text" name="providerName" readOnly defaultValue={providerName} placeholder="Provider name" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Current User Email</span>
                        </label>
                        <input type="email" name="userEmail" readOnly defaultValue={user?.email} placeholder="email" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Current User name</span>
                        </label>
                        <input type="text" name="userName" readOnly defaultValue={user?.displayName} placeholder="Provider name" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Booking Date</span>
                        </label>
                        <input type="date" name="date" placeholder="Booking Date" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Area</span>
                        </label>
                        <input name="serviceArea" type="text" placeholder="Service Area" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Price</span>
                        </label>
                        <input type="text" readOnly defaultValue={price} name="price" placeholder="price" className="input input-bordered" required />
                    </div>

                    <div className="form-control hidden">
                        <label className="label">
                            <span className="label-text">Status</span>
                        </label>
                        <input type="text" defaultValue={'pending'} name="status" placeholder="Status" className="input input-bordered" required />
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