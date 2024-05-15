import { Link } from "react-router-dom";

const ErrorPage = () => {
    return (
        <div>
            <div className="min-h-screen flex justify-center items-center">
                <div className="text-3xl text-center px-20 py-32 rounded-3xl space-y-8 absolute">
                    <h1 className="text-red-700 text-9xl">Oops!</h1>
                    <h1 className="mt-5 mb-4">404 - PAGE NOT FOUND</h1>
                    <h1 className="mt-5 mb-4">The page you are looking might have been unabailable.</h1>
                    <Link className="btn btn-info hover:bg-orange-400 text-3xl btn-lg" to="/">Back To Home</Link>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;