import * as React from "react";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";

interface PainPointItem {
  pain: readonly string[];
  gain: readonly string[];
}

const PAIN_POINTS: readonly PainPointItem[] = [
  {
    pain: ["ลองผิดลองถูกมาเยอะ", "แต่ยังอยู่ที่เดิม"],
    gain: ["รู้ว่าติดตรงไหน", "แล้วค่อยๆ แก้ทีละจุด"],
  },
  {
    pain: ["ฟังมาหลายโค้ช", "ไม่รู้จะเชื่อใครดี"],
    gain: ["แนวทางเดียวที่ปรับให้ตรงกับคุณ", "พร้อมบอกเหตุผล"],
  },
  {
    pain: ["อยากลดพุง", "แต่ไม่อยากอดอาหาร"],
    gain: ["กินของที่ชอบได้", "ไม่ต้องรู้สึกผิด"],
  },
  {
    pain: ["เริ่มทีไร", "ก็เลิกกลางทาง"],
    gain: ["แผนที่พอดีกับชีวิต", "ทำต่อเนื่องได้แบบไม่กดดัน"],
  },
  {
    pain: ["ไม่มีคนคอยบอก", "ก็ไม่กล้าฝึกเอง"],
    gain: ["สอนจนทำเองเป็น", "ไม่ต้องมีโค้ชคอยบอกทุกครั้ง"],
  },
];

function PhraseText({ phrases }: { phrases: readonly string[] }) {
  return (
    <>
      {phrases.map((phrase, index) => (
        <React.Fragment key={`${phrase}-${index}`}>
          {index > 0 ? " " : null}
          <span className="inline-block whitespace-nowrap">{phrase}</span>
        </React.Fragment>
      ))}
    </>
  );
}

export function PainPoints() {
  return (
    <section className="container-page py-12 max-[640px]:py-8">
      <SectionHeading
        phrases={["กำลังเจอ", "แบบนี้อยู่ไหม"]}
        className="mb-[30px]"
      />

      <div
        aria-hidden="true"
        className="mb-3 grid grid-cols-[minmax(0,1fr)_38px_minmax(0,1fr)] gap-6 px-[30px] font-semibold text-foreground max-[640px]:hidden"
      >
        <span>ปัญหาที่กำลังเจอ</span>
        <span />
        <span>สิ่งที่จะได้</span>
      </div>

      <ul className="flex flex-col gap-2.5">
        {PAIN_POINTS.map((item, index) => (
          <li
            key={index}
            className="grid grid-cols-[minmax(0,1fr)_38px_minmax(0,1fr)] items-center gap-6 rounded-[18px] bg-card px-[30px] py-5 max-[640px]:flex max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-0 max-[640px]:px-5 max-[640px]:py-[18px]"
          >
            <p className="font-heading text-[25px] leading-[1.4] font-bold text-foreground max-[640px]:text-[27px] max-[640px]:leading-[1.35] max-[370px]:text-[24px]">
              <PhraseText phrases={item.pain} />
            </p>

            <span
              aria-hidden="true"
              className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground max-[640px]:hidden"
            >
              <ArrowRight className="size-3.5" strokeWidth={2.25} />
            </span>

            <p className="text-[19px] leading-[1.6] font-semibold text-foreground max-[640px]:mt-3 max-[640px]:border-t max-[640px]:border-border-card max-[640px]:pt-3 max-[640px]:text-[18px] max-[370px]:text-[16px]">
              <span className="sr-only max-[640px]:not-sr-only max-[640px]:mb-1 max-[640px]:block max-[640px]:text-[15px] max-[640px]:leading-[1.4] max-[640px]:font-normal max-[640px]:text-muted-foreground">
                สิ่งที่จะได้{" "}
              </span>
              <PhraseText phrases={item.gain} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
