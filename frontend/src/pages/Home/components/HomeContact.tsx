import { InputMask } from "@react-input/mask";
import ScrollAnimation from "react-animate-on-scroll";
function HomeContact() {
  return (
    <div className="overflow-hidden bg-[#f1f1f0] xl:py-[100px]">
      <div className="container items-start py-[50px] xl:flex xl:py-0">
        <div className="justify-center gap-12 py-[30px] text-center font-sans sm:flex lg:justify-around xl:flex-col xl:px-[20px] xl:py-0 ">
          <div>
            <p className="my-2 text-[14px] uppercase text-black opacity-[.9] md:text-[25px]">
              У вас остались
            </p>
            <span className="relative text-[40px] font-extrabold uppercase leading-[1] tracking-[-1.5px] text-[#dcd2c3] opacity-[.9] after:absolute after:bottom-[-4px] after:left-[50%] after:h-[1px] after:w-[55px] after:translate-x-[-50%] after:bg-[#000] sm:text-[60px] sm:after:w-[80px] md:text-[60px]">
              Вопросы?
            </span>
          </div>
          <ScrollAnimation
            className="justify-center xl:mt-[100px] xl:flex"
            animateIn="fadeInUp"
            animateOnce={true}
          >
            <img
              className="hidden w-[150px] sm:block md:mt-[-24px] md:w-auto"
              src="https://www.dvernoy.ru/img/wrapping-door.png"
              alt="wrapping door"
            />
          </ScrollAnimation>
        </div>
        <div className="md:mt-[100px] md:flex lg:justify-center xl:mt-0">
          <div className="px-[15px] font-sans">
            <div className="border-image-custom relative mx-auto mt-[20px] max-w-[418px] border-[14px] border-black after:absolute after:right-[-17px] after:top-[50px] after:h-[180px] after:w-[17px] after:bg-[#f1f1f0] md:w-[418px] xl:mt-0">
              <div className="absolute left-[16px] top-[17px] h-[105%] w-[105%] border-[14px] border-black bg-transparent opacity-[.05] "></div>
              <form className="relative py-[40px] pl-[40px] pr-[10px] ">
                <div className="mt-4 flex flex-col pl-[10px]">
                  <label
                    className="mb-[30px] text-[14px] text-[#000] opacity-[.4]"
                    htmlFor=""
                  >
                    Имя
                  </label>
                  <input
                    className="border-b-[3px] border-[#dcd2c3cc] bg-transparent pb-[20px] text-[21px] text-[#000] outline-none placeholder:text-[#000] md:max-w-[250px]"
                    type="text"
                    placeholder="Ваше имя..."
                  />
                </div>
                <div className="mt-[30px] flex flex-col pl-[10px]">
                  <label className="mb-[30px] text-[14px] text-[#000] opacity-[.4]">
                    Телефон
                  </label>
                  <InputMask
                    mask="+998 (__) ___-__-__"
                    replacement={{ _: /\d/ }}
                    showMask={true}
                    className="border-b-[3px] border-[#dcd2c3cc] bg-transparent pb-[20px] text-[21px] text-[#000] opacity-[.5] outline-none md:max-w-[250px]"
                  />
                </div>
                <div className="mr-4 mt-[30px] flex justify-center">
                  <button
                    type="button"
                    className="border-2 border-afterHovergrey px-[14px] py-[8px] font-exo text-[16px] font-bold transition-colors duration-500 hover:bg-afterHovergrey hover:text-white"
                  >
                    Заказать звонок
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="ml-[-40px] mt-[120px] hidden md:flex xl:mt-[100px]">
            <ScrollAnimation animateIn="fadeInRight" animateOnce={true}>
              <p className="relative font-sans text-[26px] font-bold uppercase leading-[1.3] text-afterHovergrey opacity-[.95] after:absolute after:left-[45%] after:top-[-20px] after:h-[9px] after:w-[105px] after:translate-x-[-50%] after:bg-[#dcd2c3] lg:text-[31px]">
                ЗАПИШИТЕСЬ <br /> НА ЗАМЕР ЧЕРЕЗ САЙТ <br /> И ПОЛУЧИТЕ СКИДУ
              </p>
            </ScrollAnimation>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeContact;
