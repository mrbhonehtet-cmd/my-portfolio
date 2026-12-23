"use client";
import dynamic from "next/dynamic";

const Hero3DModel = dynamic(() => import("./Hero3DModel"), { ssr: false });

export default function Scroll3DBackground() {
  return <Hero3DModel />;
}
