
import { Helmet } from "react-helmet-async";
import Header from "../Header/Header";
import OurMasters from "../OurMasters/OurMasters";
import Services from "../Services/Services";

const Home = () => {
    return (
        <div>
            <Helmet>
                <title>Home Masters | Home</title>
            </Helmet>
            <Header></Header>
            <Services></Services>
            <OurMasters></OurMasters>
        </div>
    );
};

export default Home;