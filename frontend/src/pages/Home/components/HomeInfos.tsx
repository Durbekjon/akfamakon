import ScrollAnimation from "react-animate-on-scroll";

function HomeInfos() {
  const infoDatas = [
    {
      img: "https://www.dvernoy.ru/img/item-services/item-1.png",
      title: "Работа с производителем",
      texts: `Торговая компания AKFAMAKON является официальным представителем 10
      крупнейших заводов по всей России, это позволяет предложить нам
      выгодные цены для наших покупателей`,
    },
    {
      img: "https://www.dvernoy.ru/img/item-services/item-2.png",
      title: "Бесплатный выезд замерщика",
      texts: `Магазин AKFAMAKON предоставляет услуги замерщиков. Мастер бесплатно приедет, сделает необходимые замеры и поможет определиться с выбором нужного размера и открывания двери`,
    },
    {
      img: "https://www.dvernoy.ru/img/item-services/item-3.png",
      title: "Гарантия и сервис",
      texts: `Компания AKFAMAKON в зависимости от выбранной вами двери предоставляет гарантию и сервисное обслуживание приобретаемой продукции. Срок гарантийного обслуживания составляет - 1 год`,
    },
    {
      img: "https://www.dvernoy.ru/img/item-services/item-4.png",
      title: "Профессиональный монтаж",
      texts: `Монтажники компании AKFAMAKON являются профессионалами своего дела. Многолетний опыт и специальные навыки позволяют качественно и быстро выполнить работу любой сложности`,
    },
    {
      img: "https://www.dvernoy.ru/img/item-services/item-5.png",
      title: "Более 10 лет на рынке",
      texts: `Компания AKFAMAKON представлена на российском рынке более десяти лет. Все это время мы помогаем создавать уют и комфорт в домах наших клиентов
      `,
    },
    {
      img: "https://www.dvernoy.ru/img/item-services/item-6.png",
      title: "Знатоки своего дела",
      texts: `Менеджеры нашей компании - это квалифицированные сотрудники, имеющие большой опыт работы в дверной отрасли. Наши менеджеры - это наша гордость, профессионалы своего дела!

      `,
    },
  ];
  return (
    <div className='container mb-[80px] font-sans'>
      <div className='relative mb-[30px] mt-[78px] pr-[80px] 2sm:mt-[50px] 2sm:pr-1'>
        <div className='sm:scale-1 relative pb-[90px] sm:left-0 2sm:left-[15%] 2sm:scale-[.7]'>
          <p className='absolute right-[117px] top-[25px] inline-block text-base uppercase text-[#868686]'>
            Более
          </p>

          <p className='absolute right-[1px] top-[-1px] inline-block text-[12px] uppercase text-[#868686]'>
            Клиентов
          </p>

          <p className='absolute right-0 top-[40px] inline-block text-[24px] uppercase text-[#707070]'>
            Выбрали нас
          </p>
          <p className='absolute right-0 top-[3px] text-[36px] font-extrabold text-[#212529] opacity-[.56]'>
            15000
          </p>
          <span className='absolute right-[225px] top-[17px] text-[50px] font-extrabold uppercase leading-none tracking-[-1.5px] text-[#e7e0cd] after:absolute after:bottom-[8px] after:left-[342px] after:right-[-28px] after:top-[10px] after:h-[70%] after:w-[2px] after:bg-[#999]'>
            Nima uchun
          </span>
        </div>
      </div>

      <div className='grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-[30px] md:grid-cols-3'>
        {infoDatas.map((info, i) => (
          <ScrollAnimation
            key={i}
            animateIn='fadeInUp'
            animateOnce={true}
            delay={i * 200}
            offset={50}
          >
            <div className='flex gap-x-4'>
              <div className='h-[38px] w-[38px]'>
                <img className='w-full' src={info.img} alt='' />
              </div>
              <h1 className='text-[15px] font-semibold 2md:leading-tight lg:text-[17px] xl:text-[19px]'>
                {info.title}
              </h1>
            </div>

            <p className='mt-[10px] text-[13px] font-light leading-[1.4] text-[#535353] opacity-[.7] xl:text-[13.5px]'>
              {info.texts}
            </p>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
}

export default HomeInfos;
