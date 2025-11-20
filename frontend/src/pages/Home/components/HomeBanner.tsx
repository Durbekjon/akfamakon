import Img from "../../../components/lazyLoadImage/Img";
import { doors, logo } from "../../../assets";
import ScrollAnimation from "react-animate-on-scroll";

function HomeBanner() {
  return (
    <div className='relative left-0 top-0  flex h-[30vh] w-[100%] after:absolute after:h-full after:w-full after:bg-[rgba(33,30,25,.55)] md:h-[50vh] lg:h-[70vh] xl:h-[80vh]'>
      <Img className='h-full w-full object-cover' src={doors} />
      <div className='absolute left-[50%] top-[30%] z-[1] translate-x-[-50%] translate-y-[-50%]  whitespace-nowrap border-2 border-redorange px-8 py-3 font-sans text-[13px] text-white md:text-[15px] lg:text-[20px] xl:text-[24px]'>
        <ScrollAnimation className='' animateIn='fadeInUp' animateOnce={true}>
          <p>Eshik va oynalarni siz uchun tayyorlaymiz !</p>
        </ScrollAnimation>
      </div>
      <ScrollAnimation
        className='absolute left-[50%] top-[55%] 2sm:top-[60%] z-[1]'
        animateIn='fadeInUp'
        animateOnce={true}
      >
        <img
          className='max-w-[120px] translate-x-[-50%] translate-y-[-50%] sm:max-w-[160px] md:max-w-[220px] lg:max-w-[350px]'
          src={logo}
          alt=''
        />
      </ScrollAnimation>
    </div>
  );
}

export default HomeBanner;
