import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

type FadeInWhenVisibleProps = {
  children: React.ReactNode;
  delay?: number;
};

export function FadeInWhenVisible({ children, delay = 0 }: FadeInWhenVisibleProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
}

type SmoothScrollLinkProps = {
  to: string;
  children: React.ReactNode;
  className?: string;
};

export function SmoothScrollLink({ to, children, className }: SmoothScrollLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector(to);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

type ParallaxProps = {
  children: React.ReactNode;
  offset?: number;
  className?: string;
};

export function Parallax({ children, offset = 50, className = '' }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const { top } = ref.current.getBoundingClientRect();
        const scrollPosition = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        if (top < windowHeight && top > -ref.current.offsetHeight) {
          const yOffset = ((windowHeight - top) / windowHeight) * offset;
          ref.current.style.transform = `translateY(${yOffset}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [offset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
