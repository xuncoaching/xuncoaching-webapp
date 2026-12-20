"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

import { CtaLink } from "@/components/site/cta-link";
import { FadeInItem } from "@/components/site/fade-in";
import { PhraseText } from "@/components/site/phrase-text";
import { SectionHeading } from "@/components/site/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Mode = "onsite" | "online";

interface PackageItem {
  name: string;
  note: string;
  per: string;
  price: string;
  best?: boolean;
}

interface ModeData {
  label: string;
  summary: readonly string[];
  packages: readonly PackageItem[];
  includes: readonly string[];
}

const MODES: Record<Mode, ModeData> = {
  onsite: {
    label: "Onsite",
    summary: ["ครั้งละ 90 นาที", "เดือนละ 12 ครั้ง", "เดินทางฟรี 10 กม.แรก"],
    packages: [
      { name: "ทดลองครั้งแรก", note: "ลองก่อนตัดสินใจ", per: "เทรน 90 นาที", price: "฿390" },
      { name: "1 เดือน", note: "เทรน 12 ครั้ง", per: "ครั้งละ ฿490", price: "฿5,880" },
      { name: "3 เดือน", note: "36 ครั้ง ประหยัด ฿720", per: "ครั้งละ ฿470", price: "฿16,920" },
      { name: "6 เดือน", note: "72 ครั้ง ประหยัด ฿2,880", per: "ครั้งละ ฿450", price: "฿32,400" },
      { name: "9 เดือน", note: "108 ครั้ง ประหยัด ฿5,400", per: "ครั้งละ ฿440", price: "฿47,520" },
      { name: "12 เดือน", note: "144 ครั้ง ประหยัด ฿8,640", per: "ครั้งละ ฿430", price: "฿61,920", best: true },
    ],
    includes: ["เทรนส่วนตัว 90 นาที", "วางโปรแกรมตามเป้าหมาย", "สอนและแก้ไขท่าออกกำลังกาย"],
  },
  online: {
    label: "Online",
    summary: ["โปรแกรมเฉพาะคุณ", "ตรวจฟอร์มผ่านวิดีโอ"],
    packages: [
      { name: "1 เดือน", note: "ราคาเต็ม", per: "เดือนละ ฿1,490", price: "฿1,490" },
      { name: "3 เดือน", note: "ประหยัด ฿480", per: "เฉลี่ยเดือนละ ฿1,330", price: "฿3,990" },
      { name: "6 เดือน", note: "ประหยัด ฿1,350", per: "เฉลี่ยเดือนละ ฿1,265", price: "฿7,590" },
      { name: "9 เดือน", note: "ประหยัด ฿2,520", per: "เฉลี่ยเดือนละ ฿1,210", price: "฿10,890" },
      { name: "12 เดือน", note: "ประหยัด ฿3,980", per: "เฉลี่ยเดือนละ ฿1,158", price: "฿13,900", best: true },
    ],
    includes: [
      "โปรแกรมเฉพาะบุคคล",
      "คำแนะนำด้านโภชนาการ",
      "ตรวจฟอร์มผ่านวิดีโอ",
      "ติดตามน้ำหนักและสัดส่วน",
      "ปรับโปรแกรมตามพัฒนาการ",
      "ให้คำปรึกษาออนไลน์",
    ],
  },
};

const MODE_ORDER: readonly Mode[] = ["onsite", "online"];

function PackageRow({ item, index }: { item: PackageItem; index: number }) {
  const sub = item.best ? "text-primary-foreground" : "text-muted-foreground";
  return (
    <FadeInItem index={index}>
      <a
        href="#contact"
        className={cn(
          "flex items-center gap-6 rounded-[18px] py-6 pr-6 pl-[30px] text-foreground no-underline hover:no-underline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-foreground max-[640px]:px-5 max-[640px]:py-[18px] max-[370px]:p-4",
          item.best ? "bg-primary" : "bg-card"
        )}
      >
        <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-8 gap-y-2 max-[860px]:grid max-[860px]:grid-cols-[minmax(0,1fr)_auto] max-[860px]:gap-x-3.5 max-[860px]:gap-y-0 max-[370px]:gap-x-2">
          <span className="min-w-0 flex-[999_1_400px] max-[860px]:row-span-2 max-[370px]:text-[14px]">
            <span className="flex flex-wrap items-center gap-x-3.5 gap-y-0.5 max-[640px]:flex-col-reverse max-[640px]:items-start">
              <span className="font-heading text-[32px] leading-[1.4] font-bold max-[640px]:text-[27px] max-[370px]:text-[24px]">
                {item.name}
              </span>
              {item.best ? (
                <span className="rounded-[14px] bg-secondary px-3 py-px text-[14px] font-semibold whitespace-nowrap text-primary">
                  คุ้มที่สุด
                </span>
              ) : null}
            </span>
            <span className={cn("block", sub)}>{item.note}</span>
          </span>
          <span
            className={cn(
              "flex-[1_0_170px] max-[860px]:col-start-2 max-[860px]:row-start-2 max-[860px]:self-start max-[860px]:text-right max-[640px]:text-[16px] max-[370px]:text-[14px]",
              sub
            )}
          >
            {item.per}
          </span>
          <span className="flex-[1_0_150px] font-heading text-[36px] leading-[1.3] font-bold max-[860px]:col-start-2 max-[860px]:row-start-1 max-[860px]:self-end max-[860px]:text-right max-[640px]:text-[29px] max-[370px]:text-[25px]">
            {item.price}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-12 flex-none items-center justify-center rounded-full max-[640px]:hidden",
            item.best
              ? "bg-secondary text-primary"
              : "bg-primary text-primary-foreground"
          )}
        >
          <ArrowRight className="size-3.5" strokeWidth={2.25} />
        </span>
      </a>
    </FadeInItem>
  );
}

export function Packages() {
  const [mode, setMode] = React.useState<Mode>("onsite");

  return (
    <section id="courses" className="container-page py-12 max-[640px]:py-8">
      <SectionHeading
        phrases={["แพ็กเกจเทรน", "เลือกที่ใช่"]}
        joinWithSpace
        description={
          <PhraseText phrases={["ไม่แน่ใจว่าแบบไหนเหมาะ", "ทักมาถามก่อนได้"]} />
        }
      />

      <Tabs
        value={mode}
        onValueChange={(value) => setMode(value as Mode)}
        className="gap-0"
      >
        <div className="mb-5 flex flex-wrap items-center gap-x-[22px] gap-y-3">
          <TabsList
            aria-label="เลือกรูปแบบการเทรน"
            className="h-auto rounded-[29px] bg-accent p-[5px] group-data-horizontal/tabs:h-auto max-[640px]:flex max-[640px]:w-full"
          >
            {MODE_ORDER.map((key) => (
              <TabsTrigger
                key={key}
                value={key}
                className="h-auto min-h-[46px] min-w-[124px] rounded-[23px] border-0 px-6 text-[17px] font-semibold text-foreground hover:text-foreground focus-visible:ring-0 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-foreground data-active:bg-secondary data-active:text-secondary-foreground data-active:shadow-none data-active:hover:text-secondary-foreground dark:data-active:hover:text-secondary-foreground dark:text-foreground dark:data-active:border-transparent dark:data-active:bg-secondary dark:data-active:text-secondary-foreground max-[640px]:min-w-0 max-[640px]:flex-1 max-[640px]:px-2.5"
              >
                {MODES[key].label}
              </TabsTrigger>
            ))}
          </TabsList>
          <p className="text-muted-foreground">
            <PhraseText phrases={MODES[mode].summary} />
          </p>
        </div>

        {MODE_ORDER.map((key) => (
          <TabsContent key={key} value={key} className="text-[17px]">
            <ul className="grid gap-2.5">
              {MODES[key].packages.map((item, index) => (
                <PackageRow key={item.name} item={item} index={index} />
              ))}
            </ul>
            <div className="mt-2.5 rounded-[18px] bg-card px-[30px] py-5">
              <h3 className="mb-2.5 font-heading text-[22px] leading-[1.4] font-bold">
                ทุกแพ็กเกจได้
              </h3>
              <ul className="flex flex-wrap gap-2">
                {MODES[key].includes.map((text) => (
                  <li
                    key={text}
                    className="rounded-full border-[1.5px] border-border-chip px-4 py-1"
                  >
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div
        id="promo"
        className="mt-2.5 flex scroll-mt-24 flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-[18px] bg-secondary py-6 pr-6 pl-[30px] text-secondary-foreground max-[640px]:px-5 max-[640px]:py-[22px]"
      >
        <div className="min-w-0 flex-[1_1_420px] max-[640px]:basis-full">
          <h3 className="font-heading text-[32px] leading-[1.4] font-bold text-primary max-[640px]:text-[28px]">
            โปรเปิดตัว ลด [00]%
          </h3>
          <p>
            <PhraseText
              phrases={["ใช้ได้กับ [ชื่อแพ็กเกจ] ถึง [วันหมดเขต]", "รับ [จำนวน] คน"]}
            />
          </p>
        </div>
        <CtaLink
          href="#contact"
          variant="black"
          surface="light"
          className="max-[640px]:w-full"
        >
          รับโปรนี้
        </CtaLink>
      </div>
    </section>
  );
}
