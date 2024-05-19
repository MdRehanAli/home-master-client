import { useContext, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";
import { GoogleAuthProvider, getAuth, signInWithPopup } from "firebase/auth";
import app from "../../firebase/firebase.config";
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Helmet } from "react-helmet-async";
import axios from "axios";


const Login = () => {
    const auth = getAuth(app)
    // console.log(app)
    const googleProvider = new GoogleAuthProvider();

    const handleGoogleSignIn = () => {
        signInWithPopup(auth, googleProvider)
            .then(result => {
                const user = result.user
                console.log(user)
                toast.success('Login Successfully!')
                axios.post('https://home-masters-server.vercel.app/jwt', user, { withCredentials: true })
                    .then(res => {
                        console.log(res.data)
                        if (res.data.success) {
                            navigate(location?.state ? location.state : '/')
                        }
                    })
            })
            .catch(error => {
                console.log('error', error.message)
                toast.error('Login Failed!')
            })
    }

    const [showPassword, setShowPassword] = useState(false)
    const { signIn } = useContext(AuthContext)

    const location = useLocation()

    const navigate = useNavigate()


    const handleLogin = event => {
        event.preventDefault();
        const form = event.target
        const email = form.email.value
        const password = form.password.value

        console.log(email, password)

        signIn(email, password)
            .then(result => {
                const loggedInUser = result.user
                console.log(loggedInUser)
                toast.success('Login Successfully!')

                const user = { email };

                axios.post('https://home-masters-server.vercel.app/jwt', user, { withCredentials: true })
                    .then(res => {
                        console.log(res.data)
                        if (res.data.success) {
                            navigate(location?.state ? location.state : '/')
                        }
                    })


            })
            .catch(error => {
                console.log(error)
                toast.error('Login Failed!')
            })
    }

    return (
        <div className="">
            <Helmet>
                <title>Home Masters | Login</title>
            </Helmet>
            <div className="md:w-3/4 lg:w-1/2 mx-auto border-4  p-12 rounded-2xl mb-16 shadow-2xl dark:shadow-orange-800">
                <h2 className="text-5xl text-center">Login</h2>

                <form onSubmit={handleLogin}>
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
                        <label className="label">
                            <a href="#" className=" link link-hover mt-4">Forgot password?</a>
                        </label>
                    </div>
                    <div className="form-control mt-2">
                        <button className="btn bg-gray-500 hover:bg-orange-400">Login</button>
                    </div>
                    <div className="flex gap-4">
                        <div className="form-control mt-6 w-full">
                            <button onClick={handleGoogleSignIn} className="btn bg-gray-500 hover:bg-orange-400">Login with Google <FcGoogle /></button>
                        </div>
                    </div>
                </form>
                <p className="text-center mt-6">Do not have any account? <Link className="text-blue-700 font-semibold" to="/registration">Registration</Link> </p>
            </div>
            <ToastContainer />
        </div>
    );
};

export default Login;