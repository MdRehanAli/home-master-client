import image from '../../../../src/assets/images/services/1.png'

const Features = () => {
    return (
        <div className="max-w-7xl mx-auto my-16">
            <div className="text-center">
                <h1 className="text-5xl font-bold text-orange-400">Our Features</h1>
                <div className="flex justify-center">
                    <p className="w-4/5 md:w-3/5 mt-4 text-xl">Trust Home Masters for expert solutions at transparent prices. Skilled professionals, timely completion, and responsive support ensure your satisfaction and peace of mind.</p>
                </div>
                <div className='flex flex-col gap-4 md:flex-row justify-between items-center border-2 rounded-lg p-2 md:p-20 mt-16  shadow-xl'>
                    <div className=' '>
                        <p className="rounded-r-xl text-xl mb-4 border-orange-400 border-l-8 shadow-md p-2 text-left mr-4"><span className="text-2xl font-bold">Expert Professionals:</span> Our team comprises skilled professionals proficient in a variety of home repair tasks.</p>
                        <p className="rounded-r-xl text-xl mb-4 border-orange-400 border-l-8 shadow-md p-2 text-left mr-4"><span className="text-2xl font-bold">Transparent Pricing</span>: We believe in upfront and transparent pricing, ensuring no surprises when it comes to costs.</p>

                        <p className="rounded-r-xl text-xl mb-4 border-orange-400 border-l-8 shadow-md p-2 text-left mr-4"><span className="text-2xl font-bold">Customer Satisfaction:</span> We guarantee your satisfaction, providing personalized service and attention to detail.</p>
                        <p className="rounded-r-xl text-xl mb-4 border-orange-400 border-l-8 shadow-md p-2 text-left mr-4"><span className="text-2xl font-bold">24/7 Emergency Services:</span> For urgent repairs, our team is available round-the-clock to address your needs promptly and efficiently.</p>
                    </div>
                    <div>
                        <img className='rounded-xl' src={image} alt="" />
                        <button className='btn btn-info mt-8'>Enroll more Features</button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Features;