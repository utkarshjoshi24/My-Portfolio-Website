import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { MousePointer2, Pointer } from 'lucide-react';

const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  // Instant coordinates tracking
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Very snappy spring for the actual pointing icon
  const shapeSpringConfig = { damping: 25, stiffness: 600, mass: 0.1 };
  const shapeXSpring = useSpring(cursorX, shapeSpringConfig);
  const shapeYSpring = useSpring(cursorY, shapeSpringConfig);

  // Slower trail for the glowing aura
  const auraSpringConfig = { damping: 30, stiffness: 150, mass: 0.6 };
  const auraXSpring = useSpring(cursorX, auraSpringConfig);
  const auraYSpring = useSpring(cursorY, auraSpringConfig);

  useEffect(() => {
    // Only show custom cursor on devices that support hover/pointer
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;
    setIsVisible(true);

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (isHidden) setIsHidden(false);
    };

    const handleMouseLeaveWindow = () => setIsHidden(true);
    const handleMouseEnterWindow = () => setIsHidden(false);

    // Event delegation to check if we are hovering over an interactive element
    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, input, textarea, select, label, [role="button"]')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isHidden]);

  if (!isVisible) return null;

  return (
    <>
      {/* Hide the default system cursor globally while using our custom pointer */}
      <style>{`
        @media (pointer: fine) {
          * { cursor: none !important; }
        }
      `}</style>
      
      {/* Dynamic Glowing Aura underneath the cursor */}
      <motion.div
        className="fixed top-0 left-0 w-64 h-64 rounded-full pointer-events-none z-[98] mix-blend-screen"
        style={{
          x: auraXSpring,
          y: auraYSpring,
          translateX: '-50%',
          translateY: '-50%',
          background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 60%)",
        }}
        animate={{
          opacity: isHidden ? 0 : 1,
          scale: isHovered ? 1.4 : 1,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />

      {/* The stylized replacing Hand / Arrow Icon */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[100] text-white flex items-center justify-center drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] mix-blend-difference"
        style={{
          x: shapeXSpring,
          y: shapeYSpring,
          // Offsets so the tip of the icon maps perfectly to the actual mouse X/Y click target
          translateX: '-20%',
          translateY: '-10%',
        }}
        animate={{
          opacity: isHidden ? 0 : 1,
          scale: isHovered ? 1.4 : 1.1,
          rotate: isHovered ? -15 : 0, // Tilt the hand forward when hovering
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {isHovered ? (
          <Pointer className="w-8 h-8 text-white fill-white/20" strokeWidth={1.5} />
        ) : (
          <MousePointer2 className="w-8 h-8 text-white fill-white" strokeWidth={1.5} />
        )}
      </motion.div>
    </>
  );
};

export default CustomCursor;
