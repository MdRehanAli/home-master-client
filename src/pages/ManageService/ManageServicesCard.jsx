import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";


const ManageServicesCard = ({ manageService, manageServices, setManageServices }) => {

    const { _id, serviceImage, serviceName, price, serviceArea, description, providerName, providerImage, email } = manageService

    const handleDeleteService = _id => {
        console.log(_id)
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`https://home-masters-server.vercel.app/allServices/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data)
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your service has been deleted.",
                                icon: "success"
                            });
                            const remainingServices = manageServices.filter(services => services._id !== _id)
                            setManageServices(remainingServices)
                        }
                    })
            }
        });
    }

    return (
        <div className="p-5 dark:shadow-orange-400 shadow-md rounded-2xl ">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
                <figure><img className="rounded-xl" src={serviceImage} alt="Services" /></figure>

                <div className="px-2">
                    <h2 className="font-bold text-2xl text-center my-2">Service Name: {serviceName}</h2>
                    <p title={description} className="text-justify"><span className="font-bold">Service Description:</span> {description} </p>
                    <h3 className="font-bold text-3xl mt-2 text-orange-400 text-center mb-6"><span className="font-bold">Price: $</span>{price}</h3>
                </div>

                <div className="">
                    <div className="flex justify-center">
                        <img className="w-2/4 lg:w-3/5 rounded-sm" src={providerImage} alt="Service Provider" />
                    </div>
                    <div className="text-center">
                        <h3 className="font-bold mt-4">Service provider: <br /> <span className="text-orange-400">{providerName}</span></h3>
                        <h2 className="text-center"> <span className="font-bold">Email:</span> {email}</h2>
                        <h2 className="text-center"> <span className="font-bold">Service Area:</span>  {serviceArea}</h2>
                    </div>

                </div>
                <div className="flex flex-row lg:flex-col justify-center gap-6 items-center border-orange-400 lg:border-l-2 pl-4 lg:py-16">
                    <div className="card-actions justify-center">
                        <Link to={`/updatedService/${_id}`}>

                            <button className="btn text-white btn-block btn-success hover:bg-orange-400"><span className="inline text-xl"><FaEdit /></span>Update</button>
                        </Link>
                    </div>
                    <div className="card-actions justify-center">
                        <button onClick={() => handleDeleteService(_id)} className="btn text-orange-950 btn-error hover:bg-orange-400"><span className="inline text-xl"><RiDeleteBin5Fill /></span>Delete</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageServicesCard;