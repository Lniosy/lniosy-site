"use client";

import { TextEffect } from "@/components/motion/text-effect";

export default function HeroTitle() {
  return (
    <h1 className="relative z-10 mt-3 text-[34px] font-black leading-[1.25] tracking-tight sm:text-[48px]">
      <TextEffect as="span" per="char">
        我是李天才。
      </TextEffect>
      <br />
      <span className="text-[#49317f]">
        <TextEffect as="span" per="char" delay={0.12}>
          折腾，也分享。
        </TextEffect>
      </span>
    </h1>
  );
}
