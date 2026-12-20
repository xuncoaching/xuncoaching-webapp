# ใบงาน 08: SEO รูปแชร์ลิงก์ และไอคอนเว็บ

สถานะ: เสร็จ (20 ธ.ค. 2569) · เจ้าของสั่งให้ Claude ทำแทน Gemini

## เป้าหมาย
- ค้นใน Google แล้วเห็นชื่อและคำอธิบายที่ตั้งใจไว้
- แชร์ลิงก์ใน LINE / Facebook แล้วขึ้นรูปตัวอย่าง 1200×630
- แท็บเบราว์เซอร์และหน้าจอโฮมมือถือมีไอคอนของเราแทนไอคอน Next

## ที่ทำ
| ไฟล์ | หน้าที่ |
|---|---|
| `src/lib/site.ts` | ที่อยู่เว็บ ชื่อ คำอธิบาย ไว้ที่เดียว ที่อยู่เว็บอ่านจาก `NEXT_PUBLIC_SITE_URL` ถ้าไม่ตั้งใช้ `https://web.xuncoaching.workers.dev` |
| `src/app/layout.tsx` | `metadata` (title, description, canonical, Open Graph, Twitter card) และ `viewport` (theme-color #0D0D0D) |
| `src/app/opengraph-image.jpg` + `.alt.txt` | รูปตอนแชร์ลิงก์ 1200×630 ใช้กับ Twitter/X ด้วย |
| `src/app/favicon.ico` | ทับไอคอน Next เดิม (16/32/48px) |
| `src/app/icon.png` | ไอคอน 512px มุมโค้ง |
| `src/app/apple-icon.png` | ไอคอนหน้าจอโฮม iPhone 180px |
| `src/app/robots.ts`, `src/app/sitemap.ts` | `/robots.txt` และ `/sitemap.xml` |
| `design/brand/` | ไฟล์ HTML ต้นฉบับของรูปแชร์และไอคอน ใช้ทำใหม่เมื่อเปลี่ยนข้อความ |

ไอคอน: ตัว X สีขาว (Kanit) บนพื้นแดง #D3131B · รูปแชร์: หัวข้อ hero ซ้าย รูปโค้ชขวา แถบแดง "1:1 Coaching / ครั้งละ 90 นาที"

## ทำทีหลัง
- ใบงาน 07: เพิ่มข้อมูลธุรกิจแบบ JSON-LD เมื่อได้พื้นที่ให้บริการ เบอร์ และ LINE จริง
- ใบงาน 10: ตั้ง `NEXT_PUBLIC_SITE_URL` เป็นโดเมนจริง แล้วส่ง sitemap ใน Google Search Console
- ถ้าได้รูปโค้ชเห็นหน้าชัด ทำรูปแชร์ใหม่จาก `design/brand/og.html`

---
## ผลตรวจ (Claude เขียน)
ตรวจ 20 ธ.ค. 2569 · **ผ่าน** · ผู้เขียนโค้ด: Claude

- lint และ build ผ่าน · ทุกเส้นทางเป็น static (`/`, `/robots.txt`, `/sitemap.xml`, รูปและไอคอน)
- หน้าเว็บมีแท็ก title, description, canonical, og:* ครบ, twitter:* ครบ, icon 3 แบบ
- `/robots.txt` ชี้ไป sitemap, `/sitemap.xml` มีหน้าแรก
- หน้าเว็บไม่เปลี่ยนหน้าตา (แก้แค่ `<head>`)
