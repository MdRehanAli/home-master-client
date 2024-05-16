
import { Helmet } from "react-helmet-async";
import Header from "../Header/Header";
import OurMasters from "../OurMasters/OurMasters";
import Services from "../Services/Services";
import Features from "../Features/Features";
import About from "../About/About";

const Home = () => {
    return (
        <div>
            <Helmet>
                <title>Home Masters | Home</title>
            </Helmet>
            <Header></Header>
            <About></About>
            <Services></Services>
            <OurMasters></OurMasters>
            <Features></Features>
        </div>
    );
};

export default Home;