declare module 'react-animate-on-scroll' {
    import * as React from 'react';
  
    interface ScrollAnimationProps {
      animateIn: string;
      animateOut?: string;
      animateOnce?: boolean;
      delay?: number;
      duration?: number;
      initiallyVisible?: boolean;
      offset?: number;
      scrollableParentSelector?: string;
      style?: React.CSSProperties;
      className?: string;
      animatePreScroll?: boolean;
      children?: React.ReactNode; // Add children to the props interface
    }
  
    class ScrollAnimation extends React.Component<ScrollAnimationProps> {}
  
    export default ScrollAnimation;
  }
  