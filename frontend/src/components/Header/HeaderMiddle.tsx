import { Link } from "react-router-dom";
import { logo } from "../../assets";
import { FaPencilRuler } from "react-icons/fa";
import { FaPhoneVolume } from "react-icons/fa6";
function HeaderMiddle() {
  const linksDatas = [
    {
      Icon: FaPencilRuler,
      text: "O'lchovga buyurtma",
      to: "/",
    },
    {
      Icon: FaPhoneVolume,
      text: "Qo'ngiroqga buyurtma",
      to: "/",
    },
  ];
  return (
    <div className='container py-5'>
      <div className='2md:flex-wrap 2sm:flex-nowrap flex items-center justify-between gap-3'>
        <div className='2md:w-[40%] 2sm:w-max 2md:flex-grow 2sm:flex-grow-0 flex items-center'>
          <Link
            className='max-w-[140px] sm:max-w-[180px] lg:max-w-[220px]'
            to={"/"}
          >
            <img src={logo} alt='' />
          </Link>
        </div>
        <div
          className='2md:w-[40%] 2md:flex-grow hidden flex-col text-center sm:flex'
          itemScope
          itemType='https://schema.org/Organization'
        >
          <a
            href='tel:+998995667788'
            className='font-exo text-[22px] font-semibold text-afterHovergrey lg:text-[30px]'
            itemProp='telephone'
          >
            +998 (99) 566-77-88
          </a>
          <p className='text-[11px] font-semibold leading-tight text-grey lg:text-sm'>
            Professional konsultatsiya olish uchun <br /> bizga qo'n'g'iroq
            qiling
          </p>
        </div>
        <div className='2md:w-[40%] 2sm:w-max 2md:flex-grow 2sm:flex-grow-0 flex justify-center md:justify-end'>
          <div className='flex flex-row gap-2 font-exo text-sm font-bold md:flex-col lg:flex-row'>
            {linksDatas.map((link) => (
              <Link
                key={link.text}
                to={link.to}
                className='2sm:rounded-[30%] relative h-[44px] w-[50px] gap-1 border-2 border-afterHovergrey bg-transparent text-center leading-[1.1] transition-colors duration-500 hover:bg-afterHovergrey hover:text-white sm:h-[44px] sm:w-[170px]  md:h-[30px] md:w-[165px] lg:h-[50px] lg:w-[140px] xl:h-[44px] xl:w-[170px]'
              >
                <link.Icon className='absolute left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] sm:left-[14px] sm:translate-x-[0] md:text-[16px] lg:text-[20px]' />
                <p className='absolute right-[13px] top-[50%] hidden translate-y-[-50%] text-center sm:block md:p-0 lg:pl-[50px] xl:pl-0'>
                  {link.text}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeaderMiddle;
