import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";


const Login = () => {

    const handleLogin = () => {
        
    }

    return (
        <div className="">
            <div className="md:w-3/4 lg:w-1/2 mx-auto">
                <h2 className="text-3xl text-center">Login</h2>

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
                        <button className="btn btn-primary">Login</button>
                    </div>
                    <div className="flex gap-4">
                        <div className="form-control mt-6 w-full">
                            <button className="btn btn-neutral">Login with Google <FcGoogle /></button>
                        </div>
                    </div>
                </form>
                <p className="text-center mt-6">Do not have any account? <Link className="text-blue-700 font-semibold" to="/register">Register</Link> </p>
            </div>
        </div>
    );
};

export default Login;