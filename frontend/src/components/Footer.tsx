import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaRegEnvelope,
  FaLinkedinIn,
  FaTelegramPlane,
  FaYoutube,
} from "react-icons/fa";

const titleStyle = `mb-[24px] text-base font-normal text-white lg:text-[18px]`;
const linkStyle = `text-[14px] text-[#828180] opacity-[.89] transition-colors duration-500 hover:text-white lg:text-[16px] xl:text-[18px]`;
import { Link } from "react-router-dom";
function Footer() {
  const contactDatas = [
    {
      Icon: FaRegEnvelope,
      text: "magazin@akfamakon.uz",
    },
    {
      Icon: FaPhoneAlt,
      text: "+998 (99) 566-77-88",
    },
    {
      Icon: FaMapMarkerAlt,
      text: "Джизакская область, г. Джизак",
    },
  ];
  const linksDatas = [
    {
      to: "",
      Icon: FaLinkedinIn,
    },
    {
      to: "",
      Icon: FaTelegramPlane,
    },
    {
      to: "",
      Icon: FaYoutube,
    },
  ];
  const assortimentDatas = [
    {
      to: "/",
      title: "Входные двери",
    },
    {
      to: "/",
      title: "Межкомнатные двери",
    },
    {
      to: "/",
      title: "Термодвери",
    },
  ];
  const companyDatas = [
    {
      to: "/",
      title: "О компании",
    },
    {
      to: "/",
      title: "Новости",
    },
    {
      to: "/",
      title: "Акции",
    },
    {
      to: "/",
      title: "Где купить?",
    },
    {
      to: "/",
      title: "Наш опыт",
    },
  ];
  const furnitureDatas = [
    {
      to: "/",
      title: "Дверные ручки",
    },
    {
      to: "/",
      title: "Петли",
    },
    {
      to: "/",
      title: "Замки",
    },
  ];
  return (
    <div className='bg-afterHovergrey py-[30px] font-sans'>
      <div className='container'>
        <div className='mt-[20px] flex flex-wrap gap-y-[50px]'>
          <div className='w-full flex-grow text-center'>
            <h3 className='mb-[24px] text-base font-normal text-white'>
              Контакты
            </h3>
            {contactDatas.map((contact, i) => (
              <div key={i} className='flex justify-center'>
                <div className='flex items-center gap-2 border-b border-[#ffffff12] py-2'>
                  <contact.Icon className='text-[#ffd870] opacity-[.26]' />
                  <p className={`${linkStyle}`}>{contact.text}</p>
                </div>
              </div>
            ))}
            <ul className='mt-3 flex justify-center gap-x-2'>
              {linksDatas.map((link, i) => (
                <li
                  key={i}
                  className='grid aspect-square place-content-center rounded-full border-2 p-2 opacity-[.25] transition-opacity duration-500 hover:opacity-[1]'
                >
                  <Link className='text-[18px] text-[#828180]' to={link.to}>
                    <link.Icon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className='w-[50%] flex-grow text-center sm:w-[30%]'>
            <h3 className={`${titleStyle}`}>Ассортимент</h3>
            <ul className='mt-3 flex flex-col justify-center gap-y-[10px]'>
              {assortimentDatas.map((assortiment, i) => (
                <li key={i}>
                  <Link className={`${linkStyle}`} to={assortiment.to}>
                    {assortiment.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className='w-[50%] flex-grow text-center sm:w-[30%]'>
            <h3 className={`${titleStyle}`}>Компания</h3>
            <ul className='mt-3 flex flex-col justify-center gap-y-[10px]'>
              {companyDatas.map((company, i) => (
                <li key={i}>
                  <Link className={`${linkStyle}`} to={company.to}>
                    {company.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className='w-[50%] text-center sm:w-[30%]  sm:flex-grow'>
            <h3 className={`${titleStyle}`}>Фурнитура</h3>
            <ul className='mt-3 flex flex-col justify-center gap-y-[10px]'>
              {furnitureDatas.map((furniture, i) => (
                <li key={i}>
                  <Link className={`${linkStyle}`} to={furniture.to}>
                    {furniture.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className='mt-8 '>
          <h3 className={`${titleStyle} text-center md:text-start`}>
            Как нас найти
          </h3>
          <div className='h-[400px] w-full opacity-[.7] grayscale sm:aspect-video sm:h-auto'>
            <iframe
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1282.5354799704817!2d67.82317847143783!3d40.1333586927835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b2975b626b86d7%3A0x88e682f154dc7750!2sIT%20Park%20Jizzakh!5e0!3m2!1sen!2s!4v1716451321802!5m2!1sen!2s'
              className='h-full w-full'
              allowFullScreen
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
