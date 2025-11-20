import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";
import Img from "../../../components/lazyLoadImage/Img";
import { Navigation } from "swiper/modules";
import { FaAngleRight } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";
import ScrollAnimation from "react-animate-on-scroll";
function HomeProducts() {
  const doorsDatas = [
    {
      to: "/",
      title: "Чикаго 10,5 см",
      texts: "Дуб шале (корица)",
      img: "https://www.dvernoy.ru/img/doors/door-6.png",
    },
    {
      to: "/",
      title: "Персей Термо",
      texts: "Дуб беленый",
      img: "https://www.dvernoy.ru/img/doors/door-2.png",
    },
    {
      to: "/",
      title: "Троя",
      texts: "Дуб санома с зеркалом MAXI",
      img: "https://www.dvernoy.ru/img/doors/door-3.png",
    },
    {
      to: "/",
      title: "Троя",
      texts: "Венге с зеркалом MAXI",
      img: "https://www.dvernoy.ru/img/doors/door-4.png",
    },
    {
      to: "/",
      title: "Алмаз 11 Царга",
      texts: "Кипарис с вставками черного стекла",
      img: "https://www.dvernoy.ru/img/doors/door-5.png",
    },
    {
      to: "/",
      title: "Garda 7,5 см",
      texts: "Лиственница светлая (мокка)",
      img: "https://www.dvernoy.ru/img/doors/door-1.png",
    },
  ];
  return (
    <div className='mt-[50px] bg-[#f7f7f7] font-sans'>
      <div className='container relative flex items-center justify-center py-[60px] pr-[2%] text-end 2md:justify-center 2md:py-[40px]'>
        <div className='absolute right-[10px] top-[-30px] w-[90px] sm:right-[-20px] sm:top-[-70px] sm:w-[150px] md:right-[-40px] md:top-[-80px] md:w-[200px] lg:right-0 lg:w-[250px] xl:w-auto'>
          <ScrollAnimation animateIn='fadeInRight' animateOnce={true}>
            <img src='https://www.dvernoy.ru/img/hinge.png' alt='hinge' />
          </ScrollAnimation>
        </div>
        <p className='relative pr-[17px] text-[21px] font-normal uppercase text-[#212529] opacity-[.9] after:absolute after:right-0 after:top-0 after:h-full after:w-[1px] after:border-r after:border-black 2sm:text-[12px]'>
          КАКИЕ ТОВАРЫ <br /> ВЫ НАЙДЕТЕ У НАС?
        </p>
        <h2 className='pl-[15px] font-extrabold uppercase text-[#e7e0cd] sm:text-[40px] md:text-[60px] 2sm:text-[30px]'>
          Продукты
        </h2>
      </div>
      <div className='container relative'>
        <Swiper
          spaceBetween={20}
          slidesPerView={2}
          loop={true}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          modules={[Navigation]}
          breakpoints={{
            320: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            575: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            767: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
            1200: {
              slidesPerView: 5,
              spaceBetween: 50,
            },
          }}
        >
          {doorsDatas.map((door, i) => (
            <SwiperSlide key={i} className='px-2'>
              <Link to={door.to} className='font-sans' aria-label={door.title}>
                <div className='mb-5'>
                  <h2 className='mb-1 text-lg font-extralight'>{door.title}</h2>
                  <p className='text-[10px] leading-tight text-gray-600'>
                    {door.title}
                  </p>
                </div>
                <div className='transition-transform duration-500 hover:scale-[1.05]'>
                  <Img src={door.img} alt={door.title} className='w-full' />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className='hidden lg:block'>
          <div className='swiper-button-prev'>
            <FaAngleLeft className='px-[6px] text-[#a6a4a4]' />
          </div>
        </div>
        <div className='hidden lg:block'>
          <div className='swiper-button-next'>
            <FaAngleRight className='px-[6px] text-[#a6a4a4]' />
          </div>
        </div>
      </div>
      <div className='flex justify-center'>
        <Link
          to={"/"}
          className='mb-[80px] mt-[30px] border-2 border-afterHovergrey bg-transparent px-5 py-3 text-center text-[14px] leading-[1.1] transition-colors duration-500 hover:bg-afterHovergrey hover:text-white'
        >
          Перейти в каталог дверей
        </Link>
      </div>
    </div>
  );
}

export default HomeProducts;
