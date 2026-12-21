// components/TiltCard.js
import { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

const TiltCard = ({ children, options = {} }) => {
  const tiltRef = useRef(null);

  useEffect(() => {
    const node = tiltRef.current; // snapshot of current ref

    if (node) {
      VanillaTilt.init(node, options);
    }

    return () => {
      if (node?.vanillaTilt) {
        node.vanillaTilt.destroy();
      }
    };
  }, [options]);

  return (
    <div ref={tiltRef} className="tilt-card">
      {children}
    </div>
  );
};

export default TiltCard;
