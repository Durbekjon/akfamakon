import { Link } from "react-router-dom";
import Img from "../../../components/lazyLoadImage/Img";
import ScrollAnimation from "react-animate-on-scroll";

function HomeCategory2() {
  const categData = [
    {
      img: "https://alsys.uz/wp-content/uploads/2020/10/4.png",
      title: `Aldoks`,
      texts: `Yangi formatli oynalar`,
    },
    {
      img: "https://eurstroy.ru/wp-content/uploads/2022/05/eurstroy-alyuminievye-vitrazhi.jpg",
      title: `Fasad vitrajlari`,
      texts: `Zamonaviy fasad vitrajlari`,
    },
    {
      img: "https://www.korsa.ua/sites/default/files/3_4.jpeg",
      title: `Termo vitrajli eshiklar`,
      texts: `Sizning interyeringiz uchun zamonaviy eshiklar`,
    },
    {
      img: "https://www.dvernoy.ru/img/item-4.jpg",
      title: `PVX sistemalar 5800, 6000, 7000`,
      texts: `Turli yechimlarni talab qiladiganlar uchun ENgelberg, Infity`,
    },
    {
      img: "https://api.uznews.uz/storage/uploads/posts/temporary/ykDcHeCqau9oZG2YWD3X.jpg",
      title: `Alyumin profil AKFA Engelberg Termo 70, 57, 65, 98 tizimlari`,
      texts: `Yorqin uslub hohlovchilar uchun ajoyib yechim`,
    },
    {
      img: "https://kompas-grupp.com.ua/catalog/celnosteklyannye-sistemy/razdvizhnye-sistemy-pg/sliding-track/attachment/sliding-track-1/",
      title: `Yuruvchi (Раздвижной) sistemalar`,
      texts: `Maksimal komfort darajasida uchun yaratilgan`,
    },
  ];
  return (
    <div className='container mb-[100px] font-sans'>
      <div className='my-[50px] flex items-center justify-end pr-[2%] text-end 2md:justify-center 2sm:my-[30px]'>
        <p className='relative pr-[21px] text-[21px] font-normal uppercase text-[#212529] opacity-[.9] after:absolute after:right-0 after:top-0 after:h-full after:w-[1px] after:border-r after:border-black 2sm:text-[13px]'>
          Qanday hizmatlarimiz <br />
          bor?
        </p>
        <h2 className='pl-[20px] text-[60px] font-extrabold uppercase text-redorange 2sm:text-[38px]'>
          Turlari
        </h2>
      </div>
      <div className='grid grid-cols-2 gap-6 2md:gap-4'>
        {categData.map((categ, i) => (
          <ScrollAnimation key={i} animateIn='fadeIn' animateOnce={true}>
            <div className='group flex h-full cursor-pointer flex-col items-end'>
              <div className='relative after:absolute after:left-0 after:top-0 after:aspect-square after:w-full after:bg-black after:opacity-[.2] after:transition-opacity after:duration-500 group-hover:after:opacity-0'>
                <Img
                  className='aspect-square h-full w-full object-cover'
                  src={categ.img}
                  alt='eshik'
                />
                <img
                  className='absolute left-[50%] top-[50%] z-[1] translate-x-[-50%] translate-y-[-50%] opacity-[.1] transition-opacity duration-500 group-hover:opacity-0 2md:max-w-[80px]'
                  src='https://www.dvernoy.ru/img/eye.png'
                  alt='eye'
                />
              </div>
              <div className='flex w-full flex-grow flex-col bg-[#f5f5f5] p-4'>
                <h3 className='mb-[2px] text-[16px] font-normal leading-none text-[#212529] md:text-[18px] 2md:mb-1'>
                  {categ.title}
                </h3>
                <span className='mb-2 text-[12px] tracking-[-.5px] opacity-[.4] md:text-[13px] md:opacity-[.6]'>
                  {categ.texts}
                </span>
                <Link
                  className='2md:w-full mt-[auto] block self-center border-2 border-afterHovergrey bg-transparent px-5 py-3 text-[11px] font-normal uppercase text-afterHovergrey transition-colors duration-500 hover:bg-afterHovergrey hover:text-white sm:self-end sm:text-[11px] lg:text-[13px] 2sm:px-3'
                  to={"/"}
                >
                  Ko'proq ma'lumot
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
}

export default HomeCategory2;
