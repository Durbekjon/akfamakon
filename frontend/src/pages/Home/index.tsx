import HomeBanner from "./components/HomeBanner";
import HomeCategory from "./components/HomeCategory";
import HomeCategory2 from "./components/HomeCategory2";

import "animate.css/animate.compat.css";
import HomeProducts from "./components/HomeProducts";
import HomeStat from "./components/HomeStat";
import HomeInfos from "./components/HomeInfos";
import HomeHowTo from "./components/HomeHowTo";
import HomePartner from "./components/HomePartner";
import HomeContact from "./components/HomeContact";

function Home() {
  return (
    <div className=''>
      <HomeBanner />
      <HomeCategory />
      <HomeCategory2 />
      {/* <HomeProducts /> */}
      <HomeStat />
      <HomeInfos />
      <HomeHowTo />
      <HomePartner />
      <HomeContact />
    </div>
  );
}

export default Home;
