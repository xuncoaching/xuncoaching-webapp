# XunCoaching

เว็บไซต์ของ **XunCoaching** เทรนส่วนตัว 1:1 กับ**โค้ชซัน** ครั้งละ 90 นาที มีทั้งเทรนที่ยิม (Onsite) และออนไลน์ (Online) สำหรับคนที่เล่นเองมานานแต่ยังไม่เห็นผล หน้าเดียวจบ: เลื่อนดูปัญหา ระบบดูแล แพ็กเกจ เรื่องราวของโค้ช แล้วทัก LINE ได้เลย

- 🌐 เว็บไซต์: [web.xuncoaching.workers.dev](https://web.xuncoaching.workers.dev)
- 📱 แอปสมาชิก (LINE MINI App): อยู่ในแผน ยังไม่เริ่มทำ

## Features

- **หน้าแรกหน้าเดียว** แบ่งเป็นส่วน hero, ปัญหาที่เจอ, ระบบดูแล 4 เรื่อง, แพ็กเกจ, เรื่องเล่าโค้ช และติดต่อ
- **แพ็กเกจ 2 แบบ** สลับแท็บ Onsite / Online ได้ มีราคารายเดือน ราคาต่อครั้ง และแถว**ทดลองครั้งแรก ฿390**
- **เมนูติดด้านบน** บนคอมเป็นแถบยาว บนมือถือกด ☰ แล้วเมนูกางลงในแถบเดิม
- **การ์ดเฟดขึ้นทีละใบ** ตอนเลื่อนหน้า ถ้าเครื่องตั้งให้ลดการเคลื่อนไหว จะเฟดอย่างเดียวไม่เลื่อน
- **รองรับทุกขนาดจอ** ทดสอบตั้งแต่จอกว้าง 320px ถึง 1280px
- **SEO และรูปแชร์ลิงก์** มี title, description, Open Graph, ไอคอนเว็บ, `robots.txt` และ `sitemap.xml`
- **ทุกหน้าเป็น static** build ครั้งเดียวแล้วเสิร์ฟจาก Cloudflare ได้เร็ว

## Tech stack

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-FFF312?style=for-the-badge&logo=framer&logoColor=black)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white)

- **Next.js 16** (App Router) เป็นตัวหลักของเว็บ
- **React 19** + **TypeScript**
- **Tailwind CSS 4** สีและขนาดหลักตั้งไว้ใน `src/app/globals.css`
- **shadcn/ui** (base-nova บน Base UI) ใช้กับปุ่มและแท็บแพ็กเกจ
- **Motion** (ชื่อใหม่ของ Framer Motion) ทำการ์ดเฟดตอนเลื่อนหน้า
- **lucide-react** ไอคอน
- **ฟอนต์** Kanit (หัวข้อ) และ IBM Plex Sans Thai (เนื้อหา) ผ่าน `next/font`
- **Cloudflare Workers** + **OpenNext** (`@opennextjs/cloudflare`) สำหรับขึ้นเว็บ

## รันในเครื่อง

1. ติดตั้ง Node.js 20.9 ขึ้นไป แล้วติดตั้งแพ็กเกจ
   ```bash
   npm install
   ```
2. เปิดเว็บที่ [localhost:3000](http://localhost:3000)
   ```bash
   npm run dev
   ```
3. ก่อน commit ให้เช็คว่า lint และ build ผ่าน
   ```bash
   npm run lint
   npm run build
   ```

ไม่ต้องตั้งค่า `.env` ถ้ามีโดเมนจริงแล้ว ค่อยตั้งตัวนี้ (ไม่ใส่ `/` ท้าย):

```bash
NEXT_PUBLIC_SITE_URL=https://xuncoaching.com
```

## ขึ้นเว็บ (Cloudflare)

Cloudflare Workers Builds ต่อกับ repo นี้ไว้แล้ว ทุกครั้งที่ `git push` ขึ้น `main` เว็บจะ build และอัปเดตเอง

| ตั้งค่า | ค่า |
|---|---|
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |
| Worker | `web` (ตั้งค่าใน `wrangler.jsonc`) |

> บน Windows อย่าใช้ `npm run preview` หรือ `npm run deploy` เพราะ OpenNext ยังรองรับ Windows ไม่เต็มที่ ให้ Cloudflare build จาก GitHub แทน

## วิธีพัฒนา

แบ่งงานเป็น**ใบงาน**ทีละส่วนของเว็บ บันทึกไว้ใน [`briefs/`](briefs) ส่วนแผนรวมกับสถานะของทุกใบงานอยู่ใน [`PLAN.md`](PLAN.md)

- **เจ้าของโปรเจกต์** ตัดสินใจทุกเรื่อง และเป็นคน commit กับ push เองทุกใบงาน
- **Claude** ออกใบงาน ตรวจงานเทียบกับภาพดีไซน์ใน [`design/`](design) และเขียนผลตรวจไว้ท้ายใบงาน
- **Gemini CLI** เขียนโค้ดตามใบงาน (กฎอยู่ใน [`GEMINI.md`](GEMINI.md))
- ข้อมูลจริงที่ยังไม่มีจะใส่เป็น `[ ]` ไว้ก่อน เช่น LINE ID, เบอร์โทร, รูปเรื่องเล่าโค้ช

## เครดิต

- **โค้ชซัน** เจ้าของ XunCoaching · [Instagram](https://www.instagram.com/_xunshinx/)
- **kxittamet.r** ออกแบบและพัฒนาเว็บ · [Instagram](https://www.instagram.com/kxittamet.r/)
