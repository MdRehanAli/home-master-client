import { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { AuthContext } from "../../providers/AuthProvider";
import ServiceToDoCard from "./ServiceToDoCard";
import axios from "axios";


const ServiceToDo = () => {

    const { user } = useContext(AuthContext)
    const [bookings, setBookings] = useState([])

    const url = `https://home-masters-server.vercel.app/bookings?userEmail=${user?.email}`

    useEffect(() => {
        axios.get(url, {withCredentials: true})
        .then(res => {
            setBookings(res.data)
        })
    }, [url])

    if(bookings.length === 0) {
        return <div className="text-centre text-6xl flex flex-col gap-6 justify-center items-center min-h-96 mb-20">
            <h1 className="text-orange-400">Opps!</h1>
            <h1 className="text-orange-400">No booked service yet.</h1>
        </div>
    }

    const handleStatus = id => {
        fetch(`https://home-masters-server.vercel.app/bookings/${id}`, {
            method: 'PATCH',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({status: 'pending'})
        })
        .then(res => res.json())
        .then(data => {
            console.log(data)
            if(data.modifiedCount > 0){
                const remaining = bookings.filter(booking => booking._id !== id)
                const updated = bookings.find(booking => booking._id === id)

                updated.status = 'pending'
                const newBookings = [updated, ...remaining]
                setBookings(newBookings)
            }

        })
    }

    return (
        <div className="max-w-7xl mx-auto">
            <Helmet>
                <title>Home Masters | Service Status</title>
            </Helmet>
            <h1 className="text-orange-400 text-3xl text-center mb-12">Bookings List: {bookings.length}</h1>
            <div className="overflow-x-auto">
                <table className="table text-center">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Sevices</th>
                            <th>Service Name</th>
                            <th> povider Address</th>
                            <th>Booked</th>
                            <th>Booked by</th>
                            <th>Date</th>
                            <th>serviceArea</th>
                            <th>price</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        
                        {
                            bookings.map(booking => <ServiceToDoCard
                            key={booking._id}
                            booking={booking}
                            handleStatus = {handleStatus}
                            ></ServiceToDoCard>)
                        }
                        
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ServiceToDo;