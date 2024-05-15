
import { useContext } from 'react';
import { useLoaderData } from 'react-router-dom';
import { AuthContext } from '../../providers/AuthProvider';

const BookedService = () => {

    const service = useLoaderData()
    const { _id, service_image, service_name, service_description, service_provider_image, service_provider_name, service_price } = service
    const { user } = useContext(AuthContext)

    const handleBookService = event => {
        event.preventDefault()
        const form = event.target
        const name = form.name.value
        const date = form.date.value
        const email = user?.email
        const id = form._id

        const booking = {
            customerName: service_provider_name,
            email,
            service_image,
            date,
            service: service_name,
            service_id: id,
            price: service_price,
        }

        console.log(booking)

        fetch('http://localhost:5000/services/service', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(booking)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.insertedId) {
                    alert('service book successfully')
                }
            })

    }

    return (
        <div className='max-w-7xl mx-auto '>
            <h1 className="text-center text-3xl">Booking our service</h1>

            <form onSubmit={handleBookService} className="card-body">
                <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service ID</span>
                        </label>
                        <input name="id" type="text" placeholder="ID" defaultValue={user?.id} className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Service Name</span>
                        </label>
                        <input name="serviceName" type="text" placeholder="Service Name" defaultValue={user?.displayName} className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Image</span>
                        </label>
                        <input name="image" type="text" placeholder="Image" defaultValue={user?.displayName} className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Email</span>
                        </label>
                        <input type="email" name="email" placeholder="email" defaultValue={user?.email} className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Provider name</span>
                        </label>
                        <input defaultValue={service_price} type="text" name="providerName" placeholder="Provider name" className="input input-bordered" required />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Current User Email</span>
                        </label>
                        <input defaultValue={service_price} type="text" name="currentUserEmail" placeholder="Current User Email" className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Current User Name</span>
                        </label>
                        <input defaultValue={service_price} type="text" name="price" placeholder="Current User Name" className="input input-bordered" required />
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
                        <input defaultValue={service_price} type="text" name="specialInstruction" placeholder="Special Instruction" className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Price</span>
                        </label>
                        <input defaultValue={service_price} type="text" name="price" placeholder="price" className="input input-bordered" required />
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