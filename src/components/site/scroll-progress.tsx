"use client";

import { motion, useScroll, useSpring } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * เส้นแดงแนวนอน ยาวจากซ้ายไปขวาตามสัดส่วนที่เลื่อนอ่าน (0% บนสุด → 100% ท้ายเว็บ)
 * วางไว้ที่ขอบล่างของแถบเมนู ตำแหน่งกำหนดผ่าน className
 * เป็นของตกแต่ง โปรแกรมอ่านหน้าจอจะข้ามไป
 */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn(
        "pointer-events-none h-[3px] origin-left rounded-full bg-primary",
        className
      )}
    />
  );
}
