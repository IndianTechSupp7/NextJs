"use client";

import Lottie from "lottie-react";
import animationData from "@/public/animation.json";

function Animation() {
  return <Lottie animationData={animationData} loop={true} autoplay={true} />;
}

export default Animation;
