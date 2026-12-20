"use client";

import type * as React from "react";
import { MotionConfig, motion } from "motion/react";

interface FadeInItemProps {
  /** ลำดับของการ์ดในกลุ่ม ใช้หน่วงให้การ์ดขึ้นมาทีละใบ */
  index?: number;
  className?: string;
  children: React.ReactNode;
}

const STAGGER = 0.08;
const MAX_DELAY = 0.32;

/**
 * การ์ดใน list (`<li>`) ที่ค่อยๆ เฟดขึ้นมาเมื่อเลื่อนมาเห็น เล่นครั้งเดียว
 * ผู้ใช้ที่ตั้งเครื่องให้ลดการเคลื่อนไหว จะเห็นแค่เฟด ไม่มีการเลื่อนขึ้น
 */
export function FadeInItem({ index = 0, className, children }: FadeInItemProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.li
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
          delay: Math.min(index * STAGGER, MAX_DELAY),
        }}
      >
        {children}
      </motion.li>
    </MotionConfig>
  );
}
