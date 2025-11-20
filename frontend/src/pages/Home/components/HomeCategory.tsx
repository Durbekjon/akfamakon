import { FaCircleChevronRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import ScrollAnimation from "react-animate-on-scroll";

function HomeCategory() {
  const categData = [
    {
      img: "https://cdn-icons-png.flaticon.com/512/3328/3328635.png",
      title: `Fasad <br /> vitrajlari`,
      texts: ` Takrorlanmas zamonaviy fasad vitrajlari qulay ko'rinish imkoniyatlarini o'z ichiga oladi...`,
    },

    {
      img: "https://cdn-icons-png.flaticon.com/512/3328/3328638.png",
      title: `Termo vitrajli <br /> eshiklar`,
      texts: `Sizning interyeringiz uchun zamonaviy eshiklar...`,
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/7864/7864970.png",
      title: `Termo vitrajli<br /> derazalar`,
      texts: `Termo vitrajli derazalar orqali uyingizda iliq va qulay muhit yarating. Ular energiya tejash va shovqinni kamaytirishda samaralidir.`,
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/9027/9027108.png",
      title: `PVX sistemalar`,
      texts: `PVX sistemalar yuqori sifatli va chidamliligi bilan tanilgan. Ular qulay o'rnatish va uzoq muddat xizmat qilish xususiyatlariga ega.`,
    },
  ];
  return (
    <div className='container relative z-[1] mt-[-100px] hidden grid-cols-4 font-sans text-[15px] md:grid md:gap-3 lg:gap-5'>
      {categData.map((categ, i) => (
        <ScrollAnimation
          key={i}
          animateIn='fadeInUp'
          animateOnce={true}
          delay={i * 200}
          offset={50}
        >
          <Link
            to={"/"}
            className='flex h-full flex-col bg-[#252524] shadow-cardShadow transition-transform  duration-500 hover:scale-[1.02] md:p-[25px] lg:min-h-[420px] lg:py-[30px] lg:pl-[30px] lg:pr-[15px] xl:min-h-[455px] xl:py-[50px] xl:pl-[50px] xl:pr-[35px]'
          >
            <div className='h-[50px] w-[50px] lg:h-[55px] lg:w-[55px]'>
              <img
                src={categ.img}
                className='h-full w-full object-contain'
                alt='outdoor'
              />
            </div>
            <h1
              dangerouslySetInnerHTML={{ __html: categ.title }}
              className='mt-6 font-bold uppercase leading-normal text-white md:text-[13px]'
            ></h1>
            <p className='my-4 leading-relaxed text-[#ffffffa6] md:text-[11px] lg:text-[14px] xl:text-[15px]'>
              {categ.texts}
            </p>
            <button className='mt-auto self-start text-[38px] text-redorange duration-500 hover:text-[#c1bbb1]'>
              <FaCircleChevronRight />
            </button>
          </Link>
        </ScrollAnimation>
      ))}
    </div>
  );
}

export default HomeCategory;
