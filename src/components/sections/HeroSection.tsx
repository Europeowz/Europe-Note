"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

const roles = [
  { label: "历史爱好者", href: "/#influencer" },
  { label: "AI 探索者", href: "/#ai" },
  { label: "网页开发者", href: "/#code" },
  { label: "游戏开发者", href: "/#game" },
  { label: "少女乐队 lover", href: "/#music" },
  { label: "内容创作者", href: "/#influencer" },
];

function TiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)"
  );

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      setTransform(
        `translateX(0px) translateY(0px) translateZ(0px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(0deg)`
      );
    };

    const handleMouseLeave = () => {
      setTransform(
        "translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)"
      );
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div ref={cardRef} style={{ perspective: 1000 }}>
      <div
        className="transition-all duration-200 ease-linear"
        style={{ transformStyle: "preserve-3d", transform }}
      >
        <div className="[transform-style:preserve-3d] [&>*]:[transform-style:preserve-3d]">
          <div className="p-6 sm:p-8 relative accentLightBg rounded-3xl" style={{ boxShadow: '0 4px 40px -8px rgba(0,0,0,0.15), 0 2px 8px -2px rgba(0,0,0,0.1)' }}>
            <div className="w-fit transition duration-200 ease-linear">
              <p className="text-base sm:text-lg font-bold">我叫:</p>
            </div>
            <div className="w-fit transition duration-200 ease-linear">
              <h1 className="py-4 sm:py-6 border-b-2 border-slate-700">
                <span className="z-10 inline-block relative px-2 text-orange-400 font-bold text-3xl sm:text-5xl md:text-6xl font-coda whitespace-nowrap text-center">
                  {[...profile.handle].map((char, i) => (
                    <span
                      key={i}
                      className="inline-block animate-fade-in-up"
                      style={{ animationDelay: `${0.3 + i * 0.08}s`, animationFillMode: "backwards" }}
                    >
                      {char}
                    </span>
                  ))}
                </span>
              </h1>
            </div>
            <div className="[transform-style:preserve-3d] [&>*]:[transform-style:preserve-3d]">
              <div className="pt-4 text-base sm:text-md md:text-xl leading-tight text-end">
                <div className="w-fit transition duration-200 ease-linear">
                  <p className="text-base sm:text-lg mb-4 text-start font-bold">我是:</p>
                </div>
                {roles.map((role, i) => (
                  <div
                    key={role.label}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${1 + i * 0.1}s`, animationFillMode: "backwards" }}
                  >
                    <a href={role.href} className="transition-colors hover:text-orange-400">
                      {role.label}
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-orange-400 w-12 h-12 sm:w-16 sm:h-16 absolute -left-3 sm:-left-4 -bottom-3 sm:-bottom-4 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

const orbitItems = [
  { size: 48, radius: 310, duration: 12, delay: -20, icon: "/icons/chrome.png", alt: "Chrome", imgClass: "w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover drop-shadow-lg" },
  { size: 48, radius: 280, duration: 20, delay: -25, icon: "/icons/edge.webp", alt: "Edge", imgClass: "w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover drop-shadow-lg" },
  { size: 40, radius: 370, duration: 14, delay: -10, icon: "/icons/firefox.webp", alt: "Firefox", imgClass: "w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover drop-shadow-lg" },
  { size: 56, radius: 430, duration: 22, delay: -30, icon: "/icons/gpt.jpeg", alt: "ChatGPT", imgClass: "w-10 h-10 sm:w-14 sm:h-14 rounded-full object-cover drop-shadow-lg" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="w-full px-4 lg:px-16 xl:px-32 2xl:px-44 relative z-10 my-8 md:mt-40 md:mb-12 py-16 md:py-24 flex items-center justify-center overflow-hidden lg:overflow-visible"
    >
      {/* 中心面板 + 环绕轨道 */}
      <div className="relative flex items-center justify-center">
        {/* 虚线轨道圆 — hidden on mobile */}
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 hidden sm:block" width="600" height="600">
          <circle className="stroke-black/10 stroke-1" cx="300" cy="300" r="260" fill="none" strokeDasharray="4 4" />
          <circle className="stroke-black/10 stroke-1" cx="300" cy="300" r="230" fill="none" strokeDasharray="4 4" />
          <circle className="stroke-black/10 stroke-1" cx="300" cy="300" r="400" fill="none" strokeDasharray="4 4" />
        </svg>

        {/* 旋转图标 — hidden on mobile */}
        {orbitItems.map((item, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 hidden sm:flex transform-gpu animate-orbit items-center justify-center [animation-delay:calc(var(--delay)*1000ms)]"
            style={{
              "--duration": String(item.duration),
              "--radius": String(item.radius),
              "--delay": String(item.delay),
              width: item.size + "px",
              height: item.size + "px",
              marginTop: -(item.size / 2) + "px",
              marginLeft: -(item.size / 2) + "px",
            } as React.CSSProperties}
          >
            <img src={item.icon} alt={item.alt} className={item.imgClass} />
          </div>
        ))}

        {/* 中间的方形面板 */}
        <div className="relative z-10">
          <TiltCard />
        </div>
      </div>
    </section>
  );
}

