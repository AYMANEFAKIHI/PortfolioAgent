"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";

// three.js and the physics engine are only downloaded by people who hit a 404
const LostScene = dynamic(() => import("./LostScene"), { ssr: false });

export default function LostLoader(props: ComponentProps<typeof LostScene>) {
  return <LostScene {...props} />;
}
