import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import Marquee from "react-fast-marquee";

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import img1 from '../../../../src/assets/images/services/1.png'
import img2 from '../../../../src/assets/images/services/2.png'
import img3 from '../../../../src/assets/images/services/3.png'
import img4 from '../../../../src/assets/images/services/4.png'
import img5 from '../../../../src/assets/images/services/5.png'
import img6 from '../../../../src/assets/images/services/6.png'
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <div className='z-0'>
            <div className='relative max-w-7xl mx-auto divider-hor'>
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y]}
                    spaceBetween={20}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    scrollbar={{ draggable: true }}
                >
                    <SwiperSlide className='relative'>
                        <img src={img1} alt="img1" className='w-full rounded-xl max-h-screen' />
                        <div className="absolute w-full h-full left-0  top-0  bg-gradient-to-r from-[#151515] to-[rgba(21, 21, 21, 0.00)] rounded-xl">
                            <div className='flex justify-center items-center h-full w-full'>
                                <div className='text-white space-y-4 lg:space-y-10 flex items-center flex-col justify-center'>
                                    <h2></h2>
                                    <h3 className='w-3/5 lg:w-1/2'>
                                        <Marquee pauseOnHover={true} speed={50} className="text-2xl lg:text-5xl font-bold overflow-hidden">Building Dreams, Repairing Realities.
                                        </Marquee>
                                    </h3>
                                    <p className='hidden md:inline  w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. From minor repairs to major renovations, we are here to bring your vision to life. With skilled craftsmen and a dedication to excellence, we will ensure your home is a place of comfort and pride. Lets Explore our works!</p>
                                    <p className='md:hidden w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. Lets get our works!</p>
                                    <div className=''>
                                        <Link to="/allServices" className='btn btn-info hover:bg-orange-400 mr-5'>Our Services</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='relative'>
                        <img src={img2} alt="img2" className='w-full rounded-xl max-h-screen' />
                        <div className="absolute w-full h-full left-0  top-0  bg-gradient-to-r from-[#151515] to-[rgba(21, 21, 21, 0.00)] rounded-xl">
                        <div className='flex justify-center items-center h-full w-full'>
                                <div className='text-white space-y-4 lg:space-y-10 flex items-center flex-col justify-center'>
                                    <h2></h2>
                                    <h3 className='w-3/5 lg:w-1/2'>
                                    <Marquee pauseOnHover={true} speed={50} className="text-2xl lg:text-5xl font-bold overflow-hidden">Building Dreams, Repairing Realities.
                                    </Marquee>
                                    </h3>
                                    <p className='hidden md:inline  w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. From minor repairs to major renovations, we are here to bring your vision to life. With skilled craftsmen and a dedication to excellence, we will ensure your home is a place of comfort and pride. Lets Explore our works!</p>
                                    <p className='md:hidden w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. Lets get our works!</p>
                                    <div className=''>
                                        <Link to="/allServices" className='btn btn-info hover:bg-orange-400 mr-5'>Our Services</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='relative'>
                        <img src={img3} alt="img3" className='w-full rounded-xl max-h-screen' />
                        <div className="absolute w-full h-full left-0  top-0  bg-gradient-to-r from-[#151515] to-[rgba(21, 21, 21, 0.00)] rounded-xl">
                        <div className='flex justify-center items-center h-full w-full'>
                                <div className='text-white space-y-4 lg:space-y-10 flex items-center flex-col justify-center'>
                                    <h2></h2>
                                    <h3 className='w-3/5 lg:w-1/2'>
                                    <Marquee pauseOnHover={true} speed={50} className="text-2xl lg:text-5xl font-bold overflow-hidden">Building Dreams, Repairing Realities.
                                    </Marquee>
                                    </h3>
                                    <p className='hidden md:inline  w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. From minor repairs to major renovations, we are here to bring your vision to life. With skilled craftsmen and a dedication to excellence, we will ensure your home is a place of comfort and pride. Lets Explore our works!</p>
                                    <p className='md:hidden w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. Lets get our works!</p>
                                    <div className=''>
                                        <Link to="/allServices" className='btn btn-info hover:bg-orange-400 mr-5'>Our Services</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='relative'>
                        <img src={img4} alt="img4" className='w-full rounded-xl max-h-screen' />
                        <div className="absolute w-full h-full left-0  top-0  bg-gradient-to-r from-[#151515] to-[rgba(21, 21, 21, 0.00)] rounded-xl">
                        <div className='flex justify-center items-center h-full w-full'>
                                <div className='text-white space-y-4 lg:space-y-10 flex items-center flex-col justify-center'>
                                    <h2></h2>
                                    <h3 className='w-3/5 lg:w-1/2'>
                                    <Marquee pauseOnHover={true} speed={50} className="text-2xl lg:text-5xl font-bold overflow-hidden">Building Dreams, Repairing Realities.
                                    </Marquee>
                                    </h3>
                                    <p className='hidden md:inline  w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. From minor repairs to major renovations, we are here to bring your vision to life. With skilled craftsmen and a dedication to excellence, we will ensure your home is a place of comfort and pride. Lets Explore our works!</p>
                                    <p className='md:hidden w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. Lets get our works!</p>
                                    <div className=''>
                                        <Link to="/allServices" className='btn btn-info hover:bg-orange-400 mr-5'>Our Services</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='relative'>
                        <img src={img5} alt="img5" className='w-full rounded-xl max-h-screen' />
                        <div className="absolute w-full h-full left-0  top-0  bg-gradient-to-r from-[#151515] to-[rgba(21, 21, 21, 0.00)] rounded-xl">
                        <div className='flex justify-center items-center h-full w-full'>
                                <div className='text-white space-y-4 lg:space-y-10 flex items-center flex-col justify-center'>
                                    <h2></h2>
                                    <h3 className='w-3/5 lg:w-1/2'>
                                    <Marquee pauseOnHover={true} speed={50} className="text-2xl lg:text-5xl font-bold overflow-hidden">Building Dreams, Repairing Realities.
                                    </Marquee>
                                    </h3>
                                    <p className='hidden md:inline  w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. From minor repairs to major renovations, we are here to bring your vision to life. With skilled craftsmen and a dedication to excellence, we will ensure your home is a place of comfort and pride. Lets Explore our works!</p>
                                    <p className='md:hidden w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. Lets get our works!</p>
                                    <div className=''>
                                        <Link to="/allServices" className='btn btn-info hover:bg-orange-400 mr-5'>Our Services</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='relative'>
                        <img src={img6} alt="img6" className='w-full rounded-xl max-h-screen' />
                        <div className="absolute w-full h-full left-0  top-0  bg-gradient-to-r from-[#151515] to-[rgba(21, 21, 21, 0.00)] rounded-xl">
                        <div className='flex justify-center items-center h-full w-full'>
                                <div className='text-white space-y-4 lg:space-y-10 flex items-center flex-col justify-center'>
                                    <h2></h2>
                                    <h3 className='w-3/5 lg:w-1/2'>
                                    <Marquee pauseOnHover={true} speed={50} className="text-2xl lg:text-5xl font-bold overflow-hidden">Building Dreams, Repairing Realities.
                                    </Marquee>
                                    </h3>
                                    <p className='hidden md:inline  w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. From minor repairs to major renovations, we are here to bring your vision to life. With skilled craftsmen and a dedication to excellence, we will ensure your home is a place of comfort and pride. Lets Explore our works!</p>
                                    <p className='md:hidden w-4/5 lg:w-3/5 text-center text-sm lg:text-xl'>Welcome to Home Master, your trusted partner in home improvement. Lets get our works!</p>
                                    <div className=''>
                                        <Link to="/allServices" className='btn btn-info hover:bg-orange-400 mr-5'>Our Services</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

        </div>
    );
};

export default Header;