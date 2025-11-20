import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import Img from "../../../components/lazyLoadImage/Img";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

function HomePartner() {
  const doorsDatas = [
    {
      to: "/",
      img: "https://zapad24.ru/uploads/posts/2022-01/logotip-rusal-anglijskij.jpg",
    },
    {
      to: "/",
      img: "https://www.handles4u.co.uk/custom/upload/images/brands/fab-and-fix-brand-2021.png",
    },
    {
      to: "/",
      img: "https://searchvectorlogo.com/wp-content/uploads/2019/10/schueco-international-logo-vector.png",
    },
    {
      to: "/",
      img: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/0020/2956/brand.gif?itok=nOYCr3xM",
    },
    {
      to: "/",
      img: "https://fenestraczest.pl/wp-content/uploads/2019/11/medos-logo.jpg",
    },
    {
      to: "/",
      img: "https://1000logos.net/wp-content/uploads/2020/05/Daikin-Logo-tumb.png",
    },
    {
      to: "/",
      img: "https://logowik.com/content/uploads/images/albert-genau96187.logowik.com.webp",
    },
    {
      to: "/",
      img: "https://www.yapikatalogu.com/Files/Companies/4919/4919.jpg",
    },
    {
      to: "/",
      img: "https://www.yapikatalogu.com/Files/Companies/861/861.jpg",
    },
  ];
  return (
    <div className='container pb-[30px] pt-[50px]'>
      <h3 className='relative text-center font-sans text-[14px] font-normal uppercase leading-[1.2] tracking-[.5px] text-[#000] opacity-[.9] after:absolute after:bottom-[-4px] after:left-[50%] after:h-[1px] after:w-[55px] after:translate-x-[-50%] after:bg-[#000] sm:text-[25px] sm:after:w-[80px]'>
        Наши партнеры
      </h3>
      <div className='relative mt-[50px] lg:px-6'>
        <Swiper
          spaceBetween={30}
          slidesPerView={2}
          loop={true}
          autoplay={{ delay: 3000 }}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          modules={[Navigation, Autoplay]}
          breakpoints={{
            350: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            767: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
            992: {
              slidesPerView: 5,
              spaceBetween: 50,
            },
          }}
        >
          {doorsDatas.map((door, i) => (
            <SwiperSlide key={i} className='self-center'>
              <Link to={door.to} className='flex'>
                <Img
                  src={door.img}
                  className='w-[100px] sm:w-[130px] lg:w-[150px]'
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className='hidden lg:block'>
          <div className='swiper-button-prev partner'>
            <FaAngleLeft className='px-[6px] text-[#a6a4a4]' />
          </div>
        </div>
        <div className='hidden lg:block'>
          <div className='swiper-button-next partner'>
            <FaAngleRight className='px-[6px] text-[#a6a4a4]' />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePartner;
