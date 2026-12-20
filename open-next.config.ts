import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// เว็บนี้ทุกหน้าเป็น static จึงเก็บหน้าที่ build แล้วไว้กับไฟล์ static ไม่ต้องใช้ R2
// ถ้าวันหลังมีหน้าที่ต้องอัปเดตข้อมูลเอง (เช่นส่วนแอป) ค่อยเปลี่ยนเป็น R2
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
