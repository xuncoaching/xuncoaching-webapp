# XunCoaching

เว็บไซต์ของ **XunCoaching** เทรนส่วนตัว 1:1 กับ**โค้ชซัน** ครั้งละ 90 นาที ทั้งที่ยิม (Onsite) และออนไลน์ (Online) สำหรับคนที่เล่นเองมานานแต่ยังไม่เห็นผล

- 🌐 เว็บไซต์: [web.xuncoaching.workers.dev](https://web.xuncoaching.workers.dev)
- 📱 แอปสมาชิก (LINE MINI App): อยู่ในแผน

## Features

- **หน้าเดียวจบ** ปัญหาที่เจอ → ระบบดูแล → แพ็กเกจ → เรื่องเล่าโค้ช → ทัก LINE
- **แพ็กเกจ Onsite / Online** สลับแท็บได้ พร้อม**ทดลองครั้งแรก ฿390**
- **เมนูติดด้านบน** บนมือถือกางลงในแถบเดิม
- **การ์ดเฟดขึ้น** ตอนเลื่อนหน้า (เคารพการตั้งค่าลดการเคลื่อนไหว)
- **SEO + รูปแชร์ลิงก์** Open Graph, ไอคอน, `robots.txt`, `sitemap.xml`
- **Static ทั้งเว็บ** โหลดเร็ว รองรับจอ 320px ขึ้นไป

## Tech stack

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-FFF312?style=for-the-badge&logo=framer&logoColor=black)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

- **Next.js 16** + **React 19** + **TypeScript**
- **Tailwind CSS 4** + **shadcn/ui**
- **Motion** สำหรับแอนิเมชัน
- **Cloudflare Workers** ผ่าน OpenNext

## รันในเครื่อง

ต้องมี Node.js 20.9 ขึ้นไป

```bash
npm install
npm run dev      # เปิด http://localhost:3000
npm run build    # เช็คก่อน commit
```

ไม่ต้องตั้ง `.env` ถ้ามีโดเมนจริงค่อยตั้ง `NEXT_PUBLIC_SITE_URL=https://xuncoaching.com`

## ขึ้นเว็บ

ต่อ repo กับ Cloudflare Workers Builds ไว้แล้ว **push ขึ้น `main` = เว็บอัปเดตเอง**

| | |
|---|---|
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |

> บน Windows ไม่ต้องรัน `npm run deploy` เอง ให้ Cloudflare build จาก GitHub

## วิธีพัฒนา

แบ่งงานเป็น**ใบงาน**ใน [`briefs/`](briefs) ดูแผนและสถานะรวมได้ที่ [`PLAN.md`](PLAN.md)

- **เจ้าของ** ตัดสินใจ และ commit / push เอง
- **Claude** ออกใบงานและตรวจงานเทียบดีไซน์ใน [`design/`](design)
- **Gemini CLI** เขียนโค้ดตามใบงาน ([`GEMINI.md`](GEMINI.md))

## เครดิต

- **โค้ชซัน** เจ้าของ XunCoaching · [Instagram](https://www.instagram.com/_xunshinx/)
- **kxittamet.r** ออกแบบและพัฒนาเว็บ · [Instagram](https://www.instagram.com/kxittamet.r/)
