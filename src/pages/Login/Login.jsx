import { useContext } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";


const Login = () => {

    const { signIn } = useContext(AuthContext)

    const handleLogin = event => {
        event.preventDefault();
        const form = event.target
        const email = form.email.value
        const password = form.password.value

        console.log(email, password)

        signIn(email, password)
            .then(result => {
                const user = result.user
                console.log(user)
            })
            .catch(error => console.log(error))
    }

    return (
        <div className="">
            <div className="md:w-3/4 lg:w-1/2 mx-auto border-4  p-12 rounded-2xl mb-16 shadow-2xl dark:shadow-orange-800">
                <h2 className="text-5xl text-center">Login</h2>

                <form onSubmit={handleLogin}>
                    <div className="form-control">
                        <label className="label">
                            <span className="">Email</span>
                        </label>
                        <input type="email" name="email" placeholder="email" className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="">Password</span>
                        </label>
                        <div className="relative">
                            <input
                                type="password"
                                name="password" placeholder="password" className="input input-bordered w-full" required />

                        </div>
                        <label className="label">
                            <a href="#" className=" link link-hover">Forgot password?</a>
                        </label>
                    </div>
                    <div className="form-control mt-6">
                        <button className="btn bg-gray-500 hover:bg-orange-400">Login</button>
                    </div>
                    <div className="flex gap-4">
                        <div className="form-control mt-6 w-full">
                            <button className="btn bg-gray-500 hover:bg-orange-400">Login with Google <FcGoogle /></button>
                        </div>
                    </div>
                </form>
                <p className="text-center mt-6">Do not have any account? <Link className="text-blue-700 font-semibold" to="/registration">Registration</Link> </p>
            </div>
        </div>
    );
};

export default Login;