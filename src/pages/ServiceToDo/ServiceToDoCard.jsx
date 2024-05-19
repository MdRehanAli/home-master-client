

const ServiceToDoCard = ({ booking, handleStatus }) => {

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
                {
                    status === 'pending' ?  <span className="font-bold text-primary">Confirmed</span> :

                    <div className="dropdown dropdown-hover ">
                        <div tabIndex={0} role="button" className="btn m-1">Status</div>
                        <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52 dark:bg-black">
                            <li><a  onClick={() => handleStatus(_id)} defaultChecked>Pending</a></li>
                            <li><a  onClick={() => handleStatus(_id)} defaultChecked>Working</a></li>
                            <li><a  onClick={() => handleStatus(_id)} defaultChecked>Completed</a></li>
                        </ul>
                    </div>
                }
            </td>
        </tr>
    );
};

export default ServiceToDoCard;