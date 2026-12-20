# ใบงาน 09: ขึ้นเว็บบน Cloudflare Workers

สถานะ: โค้ดพร้อม (20 ธ.ค. 2569 Claude ทำ) · รอเจ้าของต่อ GitHub ในบัญชี Cloudflare ของโค้ช

ที่อยู่เว็บ: `https://web.xuncoaching.workers.dev` (บัญชี subdomain `xuncoaching`, ชื่อ Worker `web`)

## ที่ทำในโค้ด
| ไฟล์ | หน้าที่ |
|---|---|
| `package.json` | เพิ่ม `@opennextjs/cloudflare` 1.21.2, `wrangler` 4.176.0 และคำสั่ง `preview` `deploy` `upload` `cf-typegen` |
| `wrangler.jsonc` | ตั้งค่า Worker ชื่อ `web`, ไฟล์ static, binding รูป `IMAGES` |
| `open-next.config.ts` | เก็บหน้าที่ build แล้วไว้กับไฟล์ static (เว็บเป็น static ทั้งหมด ไม่ต้องใช้ R2) |
| `next.config.ts` | ปิด `cacheComponents` และ `partialPrefetching` เพราะ OpenNext ยังรองรับไม่เต็มที่ ทุกหน้ายัง static เหมือนเดิม |
| `public/_headers` | ให้เบราว์เซอร์เก็บไฟล์ `/_next/static/*` ไว้ 1 ปี |
| `.gitignore` | ไม่เอา `.open-next`, `.wrangler`, `.dev.vars*` เข้า git |

## ขั้นตอนฝั่งเจ้าของ
1. `npm install` แล้ว `npm run build` ให้ผ่าน แล้ว commit + push
2. เข้า Cloudflare บัญชีโค้ช → Workers & Pages → Create → Import a repository → เลือก `xuncoaching/xuncoaching-webapp`
3. ตั้งค่า: Project name `web` · Build command `npx opennextjs-cloudflare build` · Deploy command `npx opennextjs-cloudflare deploy` · Branch `main`
4. ครั้งแรกถ้าถามชื่อ workers.dev subdomain ให้ตั้ง `xuncoaching`
5. รอ build เสร็จ เปิด `https://web.xuncoaching.workers.dev`
6. หลังจากนี้ทุก `git push` ขึ้น main = เว็บอัปเดตเอง

## หมายเหตุ
- build ครั้งแรกล้มที่ขั้น Installing: `npm ci` ฟ้องว่า lockfile ไม่ตรง (`Missing: diff@9.0.0`) เพราะ OpenNext ขอ `diff` ^9 แบบไม่บังคับ แต่ shadcn ใช้ `diff` 8 · แก้โดยเพิ่ม `diff` ^9 ใน devDependencies (ทดสอบ `npm ci` ผ่าน)
- ค่าที่ Cloudflare ใส่ให้เองคือ `npm run build` / `npx wrangler deploy` ต้องแก้เป็นคำสั่งของ OpenNext ตามขั้นตอนข้างบน
- บน Windows อย่าใช้ `npm run preview` / `npm run deploy` (OpenNext ยังรองรับ Windows ไม่เต็มที่) ให้ Cloudflare build จาก GitHub แทน ส่วน `npm run dev` ใช้ได้ปกติ
- แผนฟรี: Worker ไม่เกิน 3 MiB (ตอนนี้ ~1.06 MiB หลังบีบอัด), 100,000 request ต่อวัน
- log อาจขึ้น `StaticAssetsIncrementalCache: Failed to set to read-only cache` เป็นเรื่องปกติของแบบ static ไม่มีผลกับหน้าเว็บ

---
## ผลตรวจ (Claude เขียน)
ตรวจ 20 ธ.ค. 2569 · **ผ่าน (ฝั่งโค้ด)** · ผู้เขียนโค้ด: Claude

- `opennextjs-cloudflare build` ผ่าน ไม่มีคำเตือน · `wrangler deploy --dry-run`: 4,650 KiB / gzip 1,060 KiB
- รันด้วย `wrangler dev` (ตัวจำลอง Cloudflare): `/`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image.jpg`, `/favicon.ico`, `/_next/image` ตอบ 200 ทั้งหมด · CSS โหลดได้ มี Cache-Control 1 ปี · หน้าตาเหมือนตอน `next start`
- ยังต้องตรวจบน Cloudflare จริงหลังเจ้าของต่อ GitHub
