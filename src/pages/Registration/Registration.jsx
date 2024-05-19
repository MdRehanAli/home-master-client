import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Helmet } from "react-helmet-async";


const Registration = () => {
    const [showPassword, setShowPassword] = useState(false)

    const { createUser } = useContext(AuthContext)


    const location = useLocation()

    const navigate = useNavigate()
    console.log(location)


    const handleRegistration = event => {
        event.preventDefault();
        const form = event.target
        const name = form.name.value
        const email = form.email.value
        const password = form.password.value

        // console.log(name, email, password)

        createUser( email, password)
            .then(result => {
                const user = result.user
                console.log(user)
                
                toast.success('Registration successfully!')
                navigate(location?.state ? location.state : '/login')
            })
            .catch(error => {
                console.log(error)
                toast.error('Registration Failed!')
            })
    }

    return (
        <div>
            <Helmet>
                <title>Home Masters | Registration</title>
            </Helmet>
            <div className="">
                <div className="md:w-3/4 lg:w-1/2 mx-auto border-4  p-12 rounded-2xl mb-16 shadow-2xl dark:shadow-orange-800">
                    <h2 className="text-5xl text-center">Registration</h2>

                    <form onSubmit={handleRegistration}>
                        <div className="form-control">
                            <label className="label">
                                <span className="">Name</span>
                            </label>
                            <input type="text" name="name" placeholder="name" className="text-black input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="">Email</span>
                            </label>
                            <input type="email" name="email" placeholder="email" className="text-black input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="">Password</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password" placeholder="password" className="text-black input input-bordered w-full" required />
                                    <span className="absolute top-3 end-4 text-2xl" onClick={() => setShowPassword(!showPassword)}>
                                    {
                                        showPassword ? <FaEyeSlash /> : <FaRegEye />
                                    }
                                </span>
                            </div>
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="">Photo URL</span>
                            </label>
                            <div>
                                <input
                                    type="text"
                                    name="photo_url" placeholder="photo_url" className="text-black input input-bordered w-full" required />
                            </div>
                            <label className="label">
                                <a href="#" className=" link link-hover mt-4">Forgot password?</a>
                            </label>
                        </div>
                        <div className="form-control mt-2">
                            <button className="btn bg-gray-500 hover:bg-orange-400">Registration</button>
                        </div>
                    </form>
                    <p className="text-center mt-6">Already have an account?  <Link className="text-blue-700 font-semibold" to="/login">Login</Link> </p>
                </div>
            </div>
            <ToastContainer />
        </div>
    );
};

export default Registration;