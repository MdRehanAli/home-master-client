

const BookingCard = ({ booking }) => {

    const { _id, bookId, serviceName, serviceImage, providerName, email, userEmail, userName, date, serviceArea, price, status } = booking

    return (
        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className=" w-36 h-24">
                            <img src={serviceImage} alt="Service Image" />
                        </div>
                    </div>
                </div>
            </td>
            <td>
                <div>
                    <div className="font-bold">{serviceName}</div>
                </div>
            </td>
            <td>
                <div>
                    <div className="font-bold">{providerName}</div>
                </div>
            </td>
            <td>
                <div>
                    <div className="font-bold">{userName}</div>
                </div>
            </td>
            <td>
                <div>
                    <div className="font-bold">{userEmail}</div>
                </div>
            </td>
            <td>
                <div>
                    <div className="font-bold">{date}</div>
                </div>
            </td>
            <td>
                <div>
                    <div className="font-bold">{serviceArea}</div>
                </div>
            </td>
            <td>
                <div>
                    <div className="font-bold">{price}</div>
                </div>
            </td>
            <td>
            <div>
                    <div className="font-bold">{status}</div>
                </div>
            </td>
        </tr>
    );
};

export default BookingCard;