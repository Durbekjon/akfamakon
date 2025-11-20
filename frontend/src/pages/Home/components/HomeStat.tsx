import ScrollAnimation from "react-animate-on-scroll";

function HomeStat() {
  const statDatas = [
    {
      smalltext: "не менее",
      number: 20,
      mainText: `Клиентов
      <br />в день`,
    },
    {
      smalltext: "около",
      number: 327,
      mainText: `замеров <br />в месяц`,
    },
    {
      smalltext: "точно",
      number: 2965,
      mainText: `монтажей
                <br />в год`,
    },
    {
      smalltext: "более",
      number: 15000,
      mainText: `довольных
                <br />
                клиентов`,
    },
  ];
  return (
    <div className="relative">
      <div className="after:absolute after:left-0 after:top-0 after:z-[-2] after:h-full after:w-full after:bg-[#161411]">
        <img
          className="absolute z-[-1] h-full w-full opacity-[.12]"
          src="https://www.dvernoy.ru/img/parallax-1.jpg"
          alt="parallax"
        />
      </div>
      <div className="container font-sans uppercase">
        <div className="pt-[30px]">
          <h3 className="pb-[30px] pt-[25px] text-center sm:pb-[40px] sm:pt-[50px] lg:pl-[70px] lg:text-start">
            <p className="inline-block pr-[14px] text-[4vw] font-normal text-white ssm:text-[14px] sm:text-[21px]">
              Про нас
            </p>
            <span className="relative top-[-3px] pl-[14px] align-middle text-[10vw] font-extrabold tracking-[-1.5px] text-secondary after:absolute after:left-0  after:top-[50%] after:h-[20px] after:w-[1px] after:translate-y-[-40%] after:bg-white after:opacity-[.6] ssm:text-[40px] sm:text-[60px]">
              В числах
            </span>
          </h3>
        </div>
        <div className="flex gap-x-2 pb-[70px] md:pb-[100px]">
          {statDatas.map((stat, i) => (
            <ScrollAnimation
              key={i}
              className="max-w-[25%] flex-grow"
              animateIn="fadeIn"
              animateOnce={true}
            >
              <div className="pr-3 text-right lg:pr-[90px]">
                <div className="flex flex-col items-end justify-end gap-x-[11px] gap-y-[6px] md:flex-row">
                  <p className="text-[3vw] lowercase leading-[1.3] text-white opacity-[.3] ssm:text-[9px] sm:text-[14px] md:text-[14px]">
                    {stat.smalltext}
                  </p>
                  <span className="text-[5vw] font-normal leading-[1] text-white ssm:text-[15px] sm:text-[20px] md:text-[30px] ">
                    {stat.number}
                  </span>
                </div>
                <p
                  dangerouslySetInnerHTML={{ __html: stat.mainText }}
                  className="mt-[5px] text-right text-[3vw] font-bold text-[#bbb6a7] ssm:text-[10px] sm:text-[13px] md:text-[15px]"
                ></p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[-60px] left-0 z-10 lg:bottom-[-100px] xl:bottom-[-140px]">
        <ScrollAnimation animateIn="fadeInLeft" animateOnce={true}>
          <img
            className="w-[180px] sm:w-[250px] lg:w-[350px] xl:w-[450px]"
            src="https://www.dvernoy.ru/img/handle.png"
            alt="handle"
          />
        </ScrollAnimation>
      </div>
    </div>
  );
}

export default HomeStat;
