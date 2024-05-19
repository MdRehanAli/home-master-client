import { useEffect, useState } from "react";
import MastersCard from "./MastersCard";
import Marquee from "react-fast-marquee";


const OurMasters = () => {

    const [masters, setMasters] = useState([])
    useEffect(() => {
        fetch('https://home-masters-server.vercel.app/services')
            .then(res => res.json())
            .then(data => setMasters(data))
    }, [])

    return (
        <div className="max-w-7xl mx-auto my-16">
            <div className="text-center">
                <h1 className="text-5xl font-bold text-orange-400">Our Masters</h1>
                <div className="flex justify-center">
                    <p className="w-4/5 md:w-3/5 mt-4 text-xl">Meet our skilled team at Home Masters Ltd. We are dedicated to delivering top-notch home repairs with expertise and a smile. From plumbing to painting, we have got your back!</p>
                </div>
            </div>
            <Marquee pauseOnHover>
                <div className="flex gap-6 mt-16 justify-between">
                    {
                        masters.map(masters => <MastersCard key={masters._id} masters={masters}></MastersCard>)
                    }
                </div>
            </Marquee>
        </div>
    );
};

export default OurMasters;