import { FaMapMarkerAlt } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
function HeaderTop() {
  const linksDatas = [
    {
      to: "/",
      Icon: FaTelegram,
    },
    {
      to: "/",
      Icon: FaInstagram,
    },
    {
      to: "/",
      Icon: FaYoutube,
    },
  ];
  return (
    <div className='2md:justify-center container flex items-center justify-between py-1 text-[14px] 2md:text-[12px] font-semibold text-grey'>
      <address className='2md:hidden flex items-center gap-[2px] not-italic opacity-[.9]'>
        <FaMapMarkerAlt /> Zomin sh. Olmazor m., 19a
      </address>
      <nav className='2md:hidden'>
        <ul className='flex items-center gap-2 text-[15px]'>
          {linksDatas.map((link, i) => (
            <li key={i}>
              <Link
                className='opacity-50 transition-colors duration-500 hover:text-afterHovergrey'
                to={link.to}
              >
                <link.Icon />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <span className='opacity-[.9]'>
        Akfamakon kompaniyasining rasmiy sayti
      </span>
    </div>
  );
}

export default HeaderTop;
