/**
 * ที่อยู่เว็บหลัก ใช้ทำลิงก์เต็มใน metadata, sitemap และ robots
 * ตั้ง NEXT_PUBLIC_SITE_URL ตอนมีโดเมนจริง (ใบงาน 10) ไม่ต้องมี / ท้าย
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://web.xuncoaching.workers.dev";

export const SITE_NAME = "XunCoaching";

/** LINE OA ของโค้ช (@491dbwzh) ใช้กับปุ่มทัก LINE ทุกปุ่ม */
export const LINE_URL = "https://lin.ee/zSysrwu";
export const LINE_ID = "@491dbwzh";

export const SITE_TITLE = "XunCoaching เทรนส่วนตัว 1:1 กับโค้ชซัน";

export const SITE_DESCRIPTION =
  "ไม่เห็นผล ลองผิดลองถูก หลงทาง? เทรนส่วนตัว 1:1 กับโค้ชซัน ครั้งละ 90 นาที ทั้งที่ยิมและออนไลน์ ไม่ใช่แค่บอกวิธี แต่สอนให้ทำเองเป็น และติดตามผลตลอด";
