import type * as React from "react";

import {
  ChatMock,
  LogMock,
  ProgressMock,
  SetsMock,
} from "@/components/site/care-mocks";
import { FadeInItem } from "@/components/site/fade-in";
import { PhraseText } from "@/components/site/phrase-text";
import { SectionHeading } from "@/components/site/section-heading";

interface CareItem {
  title: string;
  lead: readonly string[];
  sub: readonly string[];
  Mock: React.ComponentType;
}

const CARE_ITEMS: readonly CareItem[] = [
  {
    title: "โปรแกรมฝึก",
    lead: ["โค้ชจัดตารางเวทให้เฉพาะคุณ", "ตามเป้าหมาย เวลา", "และอุปกรณ์ที่มี"],
    sub: ["เปิดในแอป ติ๊กทีละเซ็ต", "ปรับน้ำหนักเองได้"],
    Mock: SetsMock,
  },
  {
    title: "บันทึกทุกครั้งที่เทรน",
    lead: ["มาเทรนกับโค้ช", "โค้ชจดท่า น้ำหนัก และจำนวนครั้ง", "ให้ทุกครั้ง"],
    sub: ["ย้อนดูได้", "แยกเป็นรายสัปดาห์"],
    Mock: LogMock,
  },
  {
    title: "ดูแลเรื่องกิน",
    lead: ["ค่อยๆ สอนคุมอาหาร", "ไม่ต้องอด", "ยังกินของที่ชอบได้"],
    sub: ["สงสัยตรงไหน", "ทักถามโค้ชทาง LINE ได้ทุกวัน"],
    Mock: ChatMock,
  },
  {
    title: "เห็นความคืบหน้า",
    lead: ["กราฟน้ำหนัก", "และท่าที่ยกได้มากขึ้น"],
    sub: ["โค้ชสรุปผลทุกสัปดาห์", "แล้วปรับแผนให้ตรงกับคุณ"],
    Mock: ProgressMock,
  },
];

export function Care() {
  return (
    <section id="care" className="container-page py-[72px] max-[640px]:py-8">
      <SectionHeading
        phrases={["ระบบดูแล", "ครบ 4 เรื่อง"]}
        joinWithSpace
        description={
          <PhraseText
            phrases={["ดูแลต่อเนื่องถึงวันที่ไม่ได้เทรน", "ภาพเป็นตัวอย่างหน้าจอ"]}
          />
        }
      />

      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-2.5">
        {CARE_ITEMS.map(({ title, lead, sub, Mock }, index) => (
          <FadeInItem
            key={title}
            index={index}
            className="flex flex-wrap items-stretch gap-x-3 gap-y-2 rounded-[18px] bg-card p-3"
          >
            <div
              aria-hidden="true"
              className="flex min-h-[224px] min-w-0 flex-[1_1_250px] flex-col justify-center rounded-[14px] bg-background px-[18px] py-4 text-[15px] leading-[1.6] text-foreground"
            >
              <Mock />
            </div>
            <div className="min-w-0 flex-[1_1_220px] self-center px-3.5 pt-3.5 pb-4">
              <h3 className="mb-2 font-heading text-[27px] leading-[1.4] font-bold text-foreground">
                {title}
              </h3>
              <p className="mb-2 text-foreground">
                <PhraseText phrases={lead} />
              </p>
              <p className="text-muted-foreground">
                <PhraseText phrases={sub} />
              </p>
            </div>
          </FadeInItem>
        ))}
      </ul>
    </section>
  );
}
