import { Helmet } from "react-helmet-async";


const AllServices = () => {
    return (
        <div>
            <Helmet>
                <title>Home Masters | All Services</title>
            </Helmet>
            <div className="max-w-7xl mx-auto my-16">
                <h1 className="text-5xl text-center">All Services</h1>
            </div>
        </div>
    );
};

export default AllServices;