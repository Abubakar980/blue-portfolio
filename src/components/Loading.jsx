import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Loading() {
  const loaderRef = useRef(null);

  useEffect(() => {
    const el = loaderRef.current;
    gsap.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1, duration: 1, repeat: -1, yoyo: true }
    );
  }, []);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#020B20] to-[#071B3C] text-sky-200"
    >
      {/* Rotating circle animation */}
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-4 border-sky-400 border-t-transparent animate-spin"></div>
      </div>

      {/* Text */}
      <p className="mt-6 text-lg font-semibold tracking-wider">
        Loading portfolio...
      </p>
    </div>
  );
}
