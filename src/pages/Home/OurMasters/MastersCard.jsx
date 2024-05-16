import AOS from 'aos';
import 'aos/dist/aos.css'; 

AOS.init();
const MastersCard = ({ masters }) => {

    const { _id, service_image, service_name, service_description, service_provider_image, service_provider_name, service_price } = masters

    return (
        <div  data-aos="zoom-in">
            <div className="card w-96 bg-base-100 shadow-xl">
                <figure className="px-10 pt-10">
                    <img src={service_provider_image} alt="Masters" className="rounded-xl" />
                </figure>
                <div className="card-body items-center text-center">
                    <h2 className="card-title">{service_provider_name}</h2>
                    <p>If a dog chews shoes whose shoes does he choose?</p>
                    <div className="card-actions">
                        <button className="btn btn-accentbtn btn-block btn-info hover:bg-orange-400">Hire Master</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MastersCard;