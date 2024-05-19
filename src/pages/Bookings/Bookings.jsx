import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../providers/AuthProvider";
import BookingCard from "./BookingCard";
import { Helmet } from "react-helmet-async";
import axios from "axios";


const Bookings = () => {
    const { user } = useContext(AuthContext)
    const [bookings, setBookings] = useState([])

    const url = `https://home-masters-server.vercel.app/bookings?userEmail=${user?.email}`

    useEffect(() => {
        // fetch(url)
        //     .then(res => res.json())
        //     .then(data => setBookings(data))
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
    return (
        
        <div className="max-w-7xl mx-auto">
            <Helmet>
                <title>Home Masters | Booked Service</title>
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
                            bookings.map(booking => <BookingCard
                            key={booking._id}
                            booking={booking}
                            ></BookingCard>)
                        }
                        
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Bookings;