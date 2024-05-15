import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";


const Registration = () => {

    const {createUser} = useContext(AuthContext)

    const handleRegistration = event => {
        event.preventDefault();
        const form = event.target
        const name = form.name.value
        const email = form.email.value
        const password = form.password.value

        console.log(name, email, password)

        createUser(email, password)
        .then(result => {
            const user = result.user
            console.log(user)
        })
        .catch(error => console.log(error))
    }

    return (
        <div>
            <div className="">
                <div className="md:w-3/4 lg:w-1/2 mx-auto border-4  p-12 rounded-2xl mb-16 shadow-2xl dark:shadow-orange-800">
                    <h2 className="text-5xl text-center">Registration</h2>

                    <form onSubmit={handleRegistration}>
                        <div className="form-control">
                            <label className="label">
                                <span className="">Name</span>
                            </label>
                            <input type="text" name="name" placeholder="name" className="input input-bordered" required />
                        </div>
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
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="">Photo URL</span>
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    name="photo_url" placeholder="photo_url" className="input input-bordered w-full" required />
                            </div>
                            <label className="label">
                                <a href="#" className=" link link-hover">Forgot password?</a>
                            </label>
                        </div>
                        <div className="form-control mt-6">
                            <button className="btn bg-gray-500 hover:bg-orange-400">Registration</button>
                        </div>
                    </form>
                    <p className="text-center mt-6">Already have an account?  <Link className="text-blue-700 font-semibold" to="/login">Login</Link> </p>
                </div>
            </div>
        </div>
    );
};

export default Registration;