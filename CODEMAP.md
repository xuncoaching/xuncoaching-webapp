# CODEMAP: แผนที่โค้ดเว็บ XunCoaching

อัปเดต 21 ธ.ค. 2569 · ใช้คู่กับ `PLAN.md` (แผนและการตัดสินใจ) และ `README.md` (วิธีรัน)

> กติกา: ทุกครั้งที่เพิ่มหรือย้ายไฟล์ ให้แก้ไฟล์นี้ในงานเดียวกัน 1 บรรทัดก็พอ

## ภาพรวมใน 30 วินาที

เว็บนี้เป็น**หน้าเดียว** (`/`) สร้างด้วย Next.js แบบ static ทุกอย่างเรียงจากบนลงล่างตาม `src/app/page.tsx`

```
page.tsx
├─ Header        แถบเมนูติดด้านบน + เส้นบอกระยะการเลื่อน
└─ main
   ├─ Hero        หัวข้อใหญ่ ปุ่ม รูปโค้ช
   ├─ PainPoints  "กำลังเจอแบบนี้อยู่ไหม" 5 ข้อ
   ├─ Care        ระบบดูแล 4 เรื่อง + ภาพหน้าจอจำลอง
   ├─ Packages    แพ็กเกจ Onsite/Online
   └─ Story       เรื่องเล่าโค้ช 3 บท + ข้อมูลโค้ช
└─ Footer        ติดต่อ + เครดิต
```

ข้อมูลทุกอย่าง (ข้อความ ราคา) **อยู่บนสุดของไฟล์ส่วนนั้นเอง** ไม่มีฐานข้อมูล แก้แล้ว push = เว็บอัปเดต

---

## อยากแก้... ไปที่ไหน

| อยากแก้ | ไฟล์ | ตรงไหน |
|---|---|---|
| ราคา / ชื่อแพ็กเกจ / ประหยัดเท่าไหร่ | `src/components/site/packages.tsx` | ก้อน `MODES` บนสุดของไฟล์ (`onsite` / `online`) |
| เพิ่มหรือลบแพ็กเกจ | `packages.tsx` | เพิ่ม/ลบ 1 บรรทัดใน `packages: [...]` |
| ป้าย "คุ้มที่สุด" / "แนะนำ" / ป้ายเขียวทดลอง | `packages.tsx` | ใส่ `best: true` / `pick: true` / `trial: true` ในแถวนั้น |
| คำโปรยแพ็กเกจ Online | `packages.tsx` | `tagline` ในแถวนั้น (ใส่ `\|` คั่นจุดตัดบรรทัด) และ `perShort` ราคาเฉลี่ยแบบสั้นบนมือถือ |
| รายการ "ทุกแพ็กเกจได้" | `packages.tsx` | `includes: [...]` |
| หัวข้อใหญ่หน้าแรก / ปุ่มหน้าแรก | `src/components/site/hero.tsx` | ใน `<h1>` และ `<CtaLink>` |
| รูปโค้ชหน้าแรก | `public/images/coach-hero.jpg` | วางไฟล์ใหม่ชื่อเดิมทับ |
| ปัญหา 5 ข้อ | `src/components/site/pain-points.tsx` | ก้อน `PAIN_POINTS` |
| ระบบดูแล 4 เรื่อง | `src/components/site/care.tsx` | ก้อน `CARE_ITEMS` |
| ภาพหน้าจอจำลองในระบบดูแล | `src/components/site/care-mocks.tsx` | `SetsMock` `LogMock` `ChatMock` `ProgressMock` |
| เรื่องเล่าโค้ช / ใบรับรอง | `src/components/site/story.tsx` | ก้อน `CHAPTERS` และ `FACTS` (ข้อที่ค่ายังเป็น `[ ]` จะถูกซ่อน) |
| รูปก่อน / หลังในเรื่องเล่า | `public/images/story-day1.jpg`, `story-now.jpg` | ก้อน `PHOTOS` ใน `story.tsx` (`position` = จุดที่ให้รูปโฟกัส) |
| ลิงก์ LINE OA | `src/lib/site.ts` | `LINE_URL`, `LINE_ID` (ใช้ทั้งปุ่มทัก LINE บนเมนูและปุ่มเพิ่มเพื่อนท้ายเว็บ) |
| เบอร์ / พื้นที่ / เวลา / IG / TikTok | `src/components/site/footer.tsx` | ก้อน `CONTACT_ITEMS` (`value` = ข้อความ ใส่ `\|` คั่นวลี, `links` = ลิงก์ เช่น `tel:` หรือโซเชียลที่ใส่ `external: true`) |
| เมนูด้านบน | `src/components/site/header.tsx` | ก้อน `NAV_ITEMS` (ลิงก์ไป `id` ของแต่ละส่วน) |
| สีหลัก / สีพื้น / สีเขียวราคาพิเศษ | `src/app/globals.css` | ส่วน `:root` (เช่น `--primary`, `--deal`) |
| ฟอนต์ | `src/app/layout.tsx` | `Kanit` (หัวข้อ), `IBM_Plex_Sans_Thai` (เนื้อหา) |
| ชื่อเว็บ / คำอธิบายบน Google | `src/lib/site.ts` | `SITE_TITLE`, `SITE_DESCRIPTION` |
| ที่อยู่เว็บ (ตอนมีโดเมนจริง) | ตั้ง `NEXT_PUBLIC_SITE_URL` | ถ้าไม่ตั้งใช้ค่าใน `src/lib/site.ts` |
| รูปตอนแชร์ลิงก์ | `src/app/opengraph-image.jpg` | ต้นฉบับอยู่ `design/brand/og.html` |
| favicon | `src/app/favicon.ico`, `src/app/icon.png` | ต้นฉบับ `design/brand/icon.html` |

---

## ทุกไฟล์ทำอะไร

### `src/app/` หน้าเว็บและการตั้งค่าระดับเว็บ
| ไฟล์ | หน้าที่ |
|---|---|
| `page.tsx` | หน้าแรก เรียงส่วนต่างๆ จากบนลงล่าง |
| `layout.tsx` | กรอบนอกสุดของทุกหน้า: ฟอนต์, `<html lang="th">`, metadata (title, OG, ผู้เขียน) |
| `globals.css` | ธีมสีทั้งหมด, ขนาดตัวอักษรพื้นฐาน, `container-page` (ความกว้างเนื้อหา 1200px) |
| `robots.ts`, `sitemap.ts` | สร้าง `/robots.txt` และ `/sitemap.xml` ให้ Google |
| `favicon.ico`, `icon.png`, `apple-icon.png`, `opengraph-image.*` | Next.js หยิบไฟล์ชื่อพวกนี้ไปใส่ `<head>` เอง แค่วางไฟล์ไว้ก็ใช้ได้ |

### `src/components/site/` ส่วนต่างๆ ของหน้า (เขียนเองทั้งหมด)
| ไฟล์ | หน้าที่ | หมายเหตุ |
|---|---|---|
| `header.tsx` | แถบเมนูติดด้านบน, เมนูมือถือที่กางในแถบ | `"use client"` เพราะต้องจำว่าเมนูเปิดอยู่ไหม |
| `scroll-progress.tsx` | เส้นแดงขอบล่างแถบเมนู ยาวตามที่เลื่อนอ่าน | ใช้ Motion |
| `hero.tsx` | ส่วนแรกของหน้า | ใช้ `next/image` แสดงรูปโค้ช |
| `pain-points.tsx` | ปัญหา → สิ่งที่จะได้ 5 ข้อ | |
| `care.tsx` | ระบบดูแล 4 เรื่อง | ดึงภาพจำลองจาก `care-mocks.tsx` |
| `care-mocks.tsx` | หน้าจอแอปจำลอง 4 แบบ (ตารางเซ็ต, บันทึก, แชท, กราฟ) | วาดด้วย HTML ไม่ใช่รูป |
| `packages.tsx` | แพ็กเกจ + แท็บ Onsite/Online | ไฟล์ใหญ่สุด ดูหัวข้อถัดไป |
| `story.tsx` | รูปคู่ก่อน/หลัง + เรื่องเล่า 3 บทแบบไทม์ไลน์แนวตั้ง, คำพูดเด่น, ข้อมูลโค้ช | ใช้ `next/image` |
| `footer.tsx` | ส่วนติดต่อ `id="contact"` (เบอร์ พื้นที่ เวลา โซเชียล) + เครดิต | |
| `cta-link.tsx` | ปุ่มลิงก์มน (แดง / ขอบ / ดำ) พร้อมวงลูกศร | ใช้ทุกปุ่มบนเว็บ |
| `section-heading.tsx` | หัวข้อของแต่ละส่วน + คำอธิบายข้างหัวข้อ | |
| `phrase-text.tsx` | ตัวช่วยตัดบรรทัดภาษาไทยเป็นวลี | ดูหัวข้อ "ภาษาไทยตัดบรรทัด" |
| `fade-in.tsx` | การ์ดเฟดขึ้นตอนเลื่อนมาเห็น | ใช้ Motion เล่นครั้งเดียว |

### `src/components/ui/` ชิ้นส่วนจาก shadcn (ไม่ค่อยต้องแตะ)
| ไฟล์ | ใช้อยู่ที่ |
|---|---|
| `button.tsx` | `cta-link.tsx` |
| `tabs.tsx` | แท็บ Onsite/Online ใน `packages.tsx` |
| `sheet.tsx`, `badge.tsx`, `card.tsx`, `toggle.tsx`, `toggle-group.tsx` | **ยังไม่ได้ใช้** (ติดมาตอนตั้งโปรเจกต์ ลบได้ถ้าแน่ใจ) |

### `src/lib/`
| ไฟล์ | หน้าที่ |
|---|---|
| `site.ts` | ชื่อเว็บ คำอธิบาย ที่อยู่เว็บ ใช้ร่วมกันใน metadata/sitemap/robots |
| `utils.ts` | ฟังก์ชัน `cn()` รวม className (มาจาก shadcn) |

### ไฟล์ตั้งค่าที่ราก
| ไฟล์ | หน้าที่ |
|---|---|
| `next.config.ts` | ตั้งค่า Next.js (ปิด `cacheComponents` เพราะ Cloudflare ยังไม่รองรับเต็มที่) |
| `wrangler.jsonc`, `open-next.config.ts` | ตั้งค่าขึ้น Cloudflare Workers (Worker ชื่อ `web`) |
| `public/_headers` | ให้เบราว์เซอร์จำไฟล์ `/_next/static/*` 1 ปี |
| `components.json` | ตั้งค่า shadcn (ใช้ตอนเพิ่มคอมโพเนนต์ใหม่) |
| `eslint.config.mjs` | กฎตรวจโค้ด `npm run lint` |
| `AGENTS.md` | Next.js สร้างเองตอน `npm run dev` ไม่ต้องแก้ |
| `GEMINI.md` | กฎให้ Gemini CLI |

### โฟลเดอร์เอกสาร
| โฟลเดอร์ | หน้าที่ |
|---|---|
| `briefs/` | ใบงาน 00–09 และผลตรวจ |
| `design/` | ภาพอ้างอิงดีไซน์ของแต่ละใบงาน, `design/brand/` ต้นฉบับรูปแชร์และไอคอน |

---

## เจาะ `packages.tsx` (ไฟล์ที่ซับซ้อนที่สุด)

```
MODES                ข้อมูลทั้งหมด: onsite / online → packages, includes, summary
RowMain              ส่วนที่เห็นตลอดของ 1 แถว: ชื่อ ป้าย บรรทัดรอง ราคาเฉลี่ย ราคา
PackageRow           1 แถว = ลิงก์ทั้งแถวไป #contact + วงลูกศร (ซ่อนบนมือถือ)
Packages             หัวข้อ + แท็บ + วนสร้างแถว + กล่อง "ทุกแพ็กเกจได้"
                     จำว่าแท็บไหนเปิด (mode)
```

ฟิลด์ของ 1 แถวแพ็กเกจ:

| ฟิลด์ | ความหมาย |
|---|---|
| `name` | ชื่อ ใส่ `\|` คั่นจุดที่ให้ตัดบรรทัดได้ เช่น `"ทดลอง\|ครั้งแรก"` |
| `note` | บรรทัดเล็กใต้ชื่อ เช่น "ประหยัด ฿480" (ไม่บังคับ) |
| `per` | ราคาต่อครั้ง/เฉลี่ยต่อเดือน |
| `price` | ราคารวม |
| `best` / `pick` / `trial` | ป้าย คุ้มที่สุด (แถวแดง) / แนะนำ / ครั้งแรกเท่านั้น (เขียว) |
| `tagline` | คำโปรยใต้ชื่อ ใส่ `\|` คั่นจุดที่ให้ตัดบรรทัดได้ |
| `perShort` | ราคาเฉลี่ยแบบสั้น แสดงแทน `per` บนมือถือ |

---

## เรื่องที่ควรรู้ (จะเจอบ่อย)

**ภาษาไทยตัดบรรทัด** เบราว์เซอร์ตัดคำไทยกลางวลีได้ เช่น "ทดลองครั้ง / แรก" เว็บนี้จึงห่อแต่ละวลีด้วย `inline-block whitespace-nowrap` (ผ่าน `PhraseText` หรือ `SectionHeading`) แล้วให้ตัดได้แค่ระหว่างวลี ถ้าเพิ่มข้อความยาว ให้แบ่งเป็นวลีแบบเดียวกัน

**`max-[640px]:`** คลาสที่ขึ้นต้นแบบนี้ใช้เฉพาะจอกว้างไม่เกิน 640px (มือถือ) จุดแบ่งที่ใช้ในเว็บ: 370 (มือถือเล็ก), 640 (มือถือ), 860 (แท็บเล็ต)

**`rounded-lg` = 18px** ในธีมนี้ ถ้าต้องการมุม 8px ใช้ `rounded-[8px]`

**`"use client"`** ไฟล์ที่มีบรรทัดนี้ทำงานในเบราว์เซอร์ด้วย (มีการกด/จำค่า) ได้แก่ `header`, `packages`, `fade-in`, `scroll-progress` ไฟล์อื่นสร้างเป็น HTML ตอน build อย่างเดียว

**ข้อมูลที่ยังไม่จริง** ทุกอย่างใน `[ ]` รอโค้ช ดูรายการเต็มที่ `briefs/07-real-data.md`

**ขึ้นเว็บ** push ขึ้น `main` แล้ว Cloudflare build ให้เอง บน Windows ไม่ต้องรัน `npm run deploy`
