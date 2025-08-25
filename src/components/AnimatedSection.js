import React from 'react';
import { useInView } from 'react-intersection-observer';

const AnimatedSection = ({ children, id }) => {
  const { ref, inView } = useInView({
    triggerOnce: true, // Animation triggers only once
    threshold: 0.1,    // Trigger when 10% of the element is visible
  });

  return (
    <section id={id} ref={ref} className={`fade-in ${inView ? 'visible' : ''}`}>
      {children}
    </section>
  );
};

export default AnimatedSection;