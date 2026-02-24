"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef(null);
  const carRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      // 1. Initial Load Animation
      gsap.from(".road-container", {
        scaleX: 0,
        duration:1.0,
        ease: "expo.out"
      });

      // 2. Main Scroll Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end:"+30",   // restrict scroll to section only
          scrub: 1.0,
          pin: true,
          anticipatePin: 1,
        }
      });

      // Car movement & Trail reveal
      tl.to(carRef.current, { x: "85vw", ease: "none" }, 0)
        .to(trailRef.current, { width: "100%", ease: "none" }, 0);

      // Welcome Text change color
      tl.to(".value-letter", {
        color: "black",
        opacity: 1,
        stagger: 0.05,
        ease: "none"
      }, 0);

      // Stats Reveal (Bigger boxes pop-up)
      tl.fromTo("#box1, #box2", 
        { opacity: 0, scale: 0.7, y: 50 }, 
        { opacity: 1, scale: 1, y: 0, duration: 1.5 }, 
        0.2
      );

      tl.fromTo("#box3, #box4", 
        { opacity: 0, scale: 0.7, y: 50 }, 
        { opacity: 1, scale: 1, y: 0, duration: 1.5 }, 
        0.6
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="h-screen w-full flex flex-col justify-center items-center bg-[#d1d1d1] relative overflow-hidden"
    >
     
      <div id="box1" className="absolute top-[8%] left-[8%] px-24 py-28 flex flex-col justify-center items-center bg-[#def54f] rounded-2xl text-black shadow-2xl opacity-0 z-40 text-center min-w-[320px]">
        <h2 className="text-7xl font-black mb-4">58%</h2>
        <p className="text-xl font-bold uppercase tracking-widest">Increase in pick up</p>
      </div>

      <div id="box3" className="absolute top-[8%] right-[8%] px-24 py-28 flex flex-col justify-center items-center bg-[#333] rounded-2xl text-white shadow-2xl opacity-0 z-40 text-center min-w-[320px]">
        <h2 className="text-7xl font-black mb-4">27%</h2>
        <p className="text-xl font-bold uppercase tracking-widest">Efficiency Boost</p>
      </div>

      {/* --- Road Track --- */}
      <div className="road-container relative w-full h-[220px] bg-[#1e1e1e] flex items-center shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        <div ref={trailRef} className="absolute left-0 top-0 h-full bg-[#45db7d] w-0 z-10" />

        <div className="absolute left-10 flex gap-2 z-20">
          {"WELCOME ITZFIZZ".split("").map((char, i) => (
            <span 
              key={i} 
              className="value-letter text-7xl md:text-[9rem] font-black opacity-10 text-white select-none leading-none"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>

        <img 
          ref={carRef}
          src="car1.png" 
          className="absolute left-0 h-1000 md:h-52 z-30 pointer-events-none -translate-x-full drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]" 
          alt="car"
        />
      </div>

      {/* --- Bottom Stats (BIGGER BOXES) --- */}
      <div id="box2" className="absolute bottom-[8%] left-[15%] px-24 py-28 flex flex-col justify-center items-center bg-[#6ac9ff] rounded-2xl text-black shadow-2xl opacity-0 z-40 text-center min-w-[320px]">
        <h2 className="text-7xl font-black mb-4">23%</h2>
        <p className="text-xl font-bold uppercase tracking-widest">Decreased Calls</p>
      </div>

      <div id="box4" className="absolute bottom-[8%] right-[15%] px-24 py-28 flex flex-col justify-center items-center bg-[#fa7328] rounded-2xl text-black shadow-2xl opacity-0 z-40 text-center min-w-[320px]">
        <h2 className="text-7xl font-black mb-4">40%</h2>
        <p className="text-xl font-bold uppercase tracking-widest">Satisfaction Rate</p>
      </div>
    </section>
  );
}
