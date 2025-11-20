import { NavLink } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
function HeaderBottom() {
  const headerDatas = [
    {
      to: "/",
      text: "Biz haqimizda",
    },
    {
      to: "/products",
      text: "Mahsulotlar",
    },
    {
      to: "/news",
      text: "Yangiliklar",
    },
    {
      to: "/contact",
      text: "Aloqa",
    },
  ];
  return (
    <div className='h-[54px] bg-afterHovergrey md:h-min'>
      <div className='container flex h-full items-center justify-center'>
        <ul className='hidden justify-center font-sans text-[#fefefe] md:flex'>
          {headerDatas.map((link, i) => (
            <li key={i}>
              <NavLink
                className={({ isActive }) =>
                  `relative block py-4 transition-colors duration-500 after:absolute after:bottom-3 after:left-[15%] after:h-[1px] after:w-[70%] after:duration-500 hover:text-[#d9d9d9] hover:after:scale-x-[1.2] md:px-6 lg:px-10 xl:px-12 ${isActive ? "text-white after:bg-redorange" : "hover:after:bg-redorange"}`
                }
                to={link.to}
              >
                {link.text}
              </NavLink>
            </li>
          ))}
        </ul>
        <button className='flex items-center justify-center gap-x-1 font-sans text-[17px] font-bold uppercase text-white md:hidden'>
          <FiMenu className='text-xl' /> Меню
        </button>
      </div>
    </div>
  );
}

export default HeaderBottom;
