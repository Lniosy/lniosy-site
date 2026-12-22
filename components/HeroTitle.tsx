"use client";

import { TextEffect } from "@/components/motion/text-effect";
import { ShinyText } from "@/components/motion/shiny-text";

export default function HeroTitle() {
  return (
    <h1 className="relative z-10 mt-3 text-[34px] font-black leading-[1.25] tracking-tight text-ink sm:text-[48px]">
      <TextEffect as="span" per="char">
        我是李天才。
      </TextEffect>
      <br />
      <ShinyText className="font-black">折腾，也分享。</ShinyText>
    </h1>
  );
}
