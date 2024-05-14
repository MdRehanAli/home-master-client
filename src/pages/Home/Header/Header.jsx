import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import img1 from '../../../../src/assets/images/banner/1.jpg'
import img2 from '../../../../src/assets/images/banner/2.jpg'
import img3 from '../../../../src/assets/images/banner/3.jpg'
import img4 from '../../../../src/assets/images/banner/4.jpg'

const Header = () => {
    return (
        <div className='relative'>
            <div>
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y]}
                    spaceBetween={20}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    scrollbar={{ draggable: true }}
                    onSwiper={(swiper) => console.log(swiper)}
                    onSlideChange={() => console.log('slide change')}
                >
                    <SwiperSlide>
                        <img src={img1} alt="img1" className='w-full rounded-xl max-h-screen' />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img2} alt="img2" className='w-full rounded-xl max-h-screen' />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img3} alt="img3" className='w-full rounded-xl max-h-screen' />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img4} alt="img4" className='w-full rounded-xl max-h-screen' />
                    </SwiperSlide>
                    ...
                </Swiper>
            </div>
            <div className='absolute left-10'>
                <h1 className='text-5xl'>Hello</h1>
            </div>
        </div>
    );
};

export default Header;