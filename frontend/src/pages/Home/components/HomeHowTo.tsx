import ScrollAnimation from "react-animate-on-scroll";

function HomeHowTo() {
  const datas = [
    {
      img: "https://www.dvernoy.ru/img/item-work/item-1.png",
      number: 1,
      texts: "Вы звоните и записываетесь на замер",
    },
    {
      img: "https://www.dvernoy.ru/img/item-work/item-2.png",
      number: 2,
      texts: "Наш специалист приезжает и делает замер",
    },
    {
      img: "https://www.dvernoy.ru/img/item-work/item-3.png",
      number: 3,
      texts: "Выбираете дверь на сайте или в нашем магазине",
    },
    {
      img: "https://www.dvernoy.ru/img/item-work/item-4.png",
      number: 4,
      texts: "Расчитываем общую стоимость и заключаем договор",
    },
    {
      img: "https://www.dvernoy.ru/img/item-work/item-5.png",
      number: 5,
      texts: "Вы оплачиваете договор",
    },
    {
      img: "https://www.dvernoy.ru/img/item-work/item-6.png",
      number: 6,
      texts: "Мы монтируем двери в удобное для Вас время",
    },
  ];
  return (
    <div className="relative font-sans">
      <div className="after:absolute after:left-0 after:top-0 after:z-[-2] after:h-full after:w-full after:bg-[#161411]">
        <img
          className="absolute z-[-1] h-full w-full opacity-[.12] object-cover"
          src="https://www.dvernoy.ru/img/parallax-2.jpg"
          alt="parallax"
        />
      </div>
      <div className="pb-[30px] pt-[55px]">
        <div className="relative text-center uppercase">
          <p className="text-[14px] leading-normal text-white sm:text-[25px]">
            как мы
          </p>
          <span className="text-[40px] font-extrabold leading-none tracking-[-1.5px] text-[#aba294] after:absolute after:bottom-[-4px] after:left-[50%] after:h-[2px] after:w-[80px] after:translate-x-[-50%] after:bg-[#999] sm:text-[60px]">
            Работаем
          </span>
        </div>
      </div>
      <div className="container mt-4 grid grid-cols-2 gap-x-[0px] gap-y-[30px] pb-[60px] sm:grid-cols-3 lg:grid-cols-6">
        {datas.map((data) => (
          <ScrollAnimation
            key={data.number}
            animateIn="fadeIn"
            animateOnce={true}
            delay={data.number * 100}
            className={`${(data.number === 1 || data.number === 3 || data.number === 5) && "lg:mb-[90px]"} flex scale-[.9] items-end gap-3`}
          >
            <span className="text-[50px] font-extrabold leading-none text-[#e7e0cd] md:text-[60px]">
              {data.number}
            </span>
            <div className="flex flex-col gap-3">
              <div>
                <img
                  className="h-[50px] w-[50px] object-contain md:h-auto md:w-auto"
                  src={data.img}
                  alt=""
                />
              </div>
              <p className="text-[13px] leading-tight tracking-[.5px] text-white md:max-w-[70%] md:text-[14px] lg:max-w-full">
                {data.texts}
              </p>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
}

export default HomeHowTo;
