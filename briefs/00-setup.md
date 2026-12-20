# ใบงาน 00: ตั้งโปรเจกต์ Next.js + Tailwind + shadcn + ธีม

สถานะ: อนุมัติ (20 ธ.ค. 2569)

## เป้าหมาย
ตั้งโครงโปรเจกต์ให้พร้อมเริ่มทำหน้าเว็บ พร้อมธีมสีและฟอนต์ของ XunCoaching และหน้าทดสอบธีม 1 หน้า

## ทำอะไร
1. สร้าง Next.js ในโฟลเดอร์นี้ (โฟลเดอร์มี `PLAN.md`, `GEMINI.md`, `briefs/` อยู่แล้ว ห้ามลบ):
   `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`
   ถ้าคำสั่งไม่ยอมเพราะโฟลเดอร์ไม่ว่าง ให้สร้างในโฟลเดอร์ชั่วคราวแล้วย้ายไฟล์เข้ามา อย่าลบไฟล์เดิม
2. ติดตั้ง shadcn/ui: `npx shadcn@latest init` (base color: neutral) แล้วเพิ่มคอมโพเนนต์:
   `npx shadcn@latest add button sheet tabs toggle-group card badge`
3. ฟอนต์ผ่าน `next/font/google` ใน `src/app/layout.tsx`:
   - Kanit น้ำหนัก 700, subsets `thai` และ `latin` → ตัวแปร CSS `--font-heading`
   - IBM Plex Sans Thai น้ำหนัก 400 และ 600, subsets `thai` และ `latin` → ตัวแปร CSS `--font-sans` (ฟอนต์หลักของทั้งเว็บ)
   - ให้ `h1`–`h3` ใช้ `--font-heading` ผ่าน Tailwind (เช่น utility `font-heading`)
4. `<html lang="th">` และ metadata: title `XunCoaching`, description `1:1 Coaching สำหรับคนที่เล่นเองแล้วไม่เห็นผล ค่อยๆ แก้ไปทีละจุดแบบไม่กดดัน จนคุณทำเองได้`
5. ธีม: ใช้โหมดมืดอย่างเดียว ตั้งตัวแปรสีของ shadcn ใน `src/app/globals.css` ตามนี้ (ใส่เป็น hex ได้):

   | ตัวแปร | ค่า |
   |---|---|
   | background | #0D0D0D |
   | foreground | #FFFFFF |
   | card / popover | #1C1C1C |
   | card-foreground / popover-foreground | #FFFFFF |
   | primary | #D3131B |
   | primary-foreground | #FFFFFF |
   | secondary | #FFFFFF |
   | secondary-foreground | #0D0D0D |
   | muted | #1C1C1C |
   | muted-foreground | #CFCFCF |
   | accent | #2A2A2A |
   | accent-foreground | #FFFFFF |
   | border / input | #333333 |
   | ring | #D3131B |
   | radius | 1.125rem (18px) |

   ปุ่ม (`Button`) ทุกแบบให้มุมโค้งเต็ม (`rounded-full`) โดยแก้ที่ variant ของ `src/components/ui/button.tsx` ได้เฉพาะคลาสมุมโค้ง
6. หน้า `src/app/page.tsx` เป็นหน้าทดสอบธีมชั่วคราว (ใบงาน 01 จะแทนที่):
   - `h1` ข้อความ `XunCoaching`
   - ย่อหน้า ข้อความ `ทดสอบธีม ฟอนต์ไทยต้องอ่านง่าย`
   - `Button` แบบปกติ ข้อความ `นัดคุยกับโค้ช` และ `Button variant="secondary"` ข้อความ `ดูแพ็กเกจ`
7. ลบไฟล์ตัวอย่างของ create-next-app ที่ไม่ใช้ (โลโก้ svg ใน `public/`)
8. commit เดียว: `ใบงาน 00: ตั้งโปรเจกต์ Next.js + Tailwind + shadcn + ธีม`

## ห้ามทำ
- ห้ามทำส่วนต่างๆ ของหน้าเว็บ (เมนู hero แพ็กเกจ ฯลฯ)
- ห้ามติดตั้งไลบรารีอื่นนอกจากที่ create-next-app และ shadcn ติดตั้งให้
- ห้ามตั้งค่า Cloudflare หรือ deploy (เป็นใบงาน 09)
- ห้ามทำโหมดสว่างหรือปุ่มสลับธีม
- ห้ามแก้คอมโพเนนต์ shadcn นอกจากคลาสมุมโค้งของปุ่ม

## ไฟล์ที่แตะได้
ไฟล์ที่ create-next-app และ shadcn สร้าง, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/components/ui/button.tsx`, `public/`

## เกณฑ์ตรวจรับ
- `npm run build` และ `npm run lint` ผ่าน ไม่มี error
- `npm run dev` แล้วเปิดหน้าแรก: พื้นดำ #0D0D0D, หัวข้อเป็น Kanit ตัวหนา, เนื้อความเป็น IBM Plex Sans Thai, ปุ่มแรกแดง #D3131B ตัวหนังสือขาว, ปุ่มที่สองขาวตัวหนังสือดำ, มุมปุ่มโค้งเต็ม
- `<html lang="th">` และ title เป็น `XunCoaching`
- มีไฟล์ใน `src/components/ui/`: button, sheet, tabs, toggle-group, card, badge
- `.gitignore` มี `node_modules`, `.next`, `.env*`
- มี commit เดียวตามข้อความที่กำหนด และ `PLAN.md`, `GEMINI.md`, `briefs/` ยังอยู่ครบ

## สิ่งที่ต้องส่งกลับ
1. เวอร์ชันของ next, react, tailwindcss (จาก `package.json`)
2. คำสั่งที่รันทั้งหมด และตัวเลือกที่เลือกตอน `shadcn init`
3. รายการไฟล์ที่สร้างหรือแก้
4. คำเตือนหรือปัญหาที่เจอระหว่างทาง (ถ้ามี)

---
## ผลตรวจ (Claude เขียน)
ยังไม่ตรวจ
