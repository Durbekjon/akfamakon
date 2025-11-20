import HeaderBottom from "./HeaderBottom";
import HeaderMiddle from "./HeaderMiddle";
import HeaderTop from "./HeaderTop";

function Header() {
  return (
    <header>
      <HeaderTop />
      <div className="border-b-[1.5px] border-dashed border-[rgba(122,121,119,.8)]"></div>
      <HeaderMiddle />
      <HeaderBottom />
    </header>
  );
}

export default Header;
