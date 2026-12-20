"use client";

import * as React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "cn";

import { CtaLink } from "@/components/site/cta-link";
import { FadeInItem } from "@/components/site/fade-in";
import { PhraseText } from "@/components/site/phrase-text";
import { SectionHeading } from "@/components/site/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Mode = "onsite" | "online";

interface PackageItem {
  name: string;
  note?: string;
  per: string;
  price: string;
  best?: boolean;
  /** แถวทดลองครั้งแรก: ป้ายเขียวและราคาเขียว */
  trial?: boolean;
  /** ป้าย "แนะนำ" */
  pick?: boolean;
  /** มีคำโปรย = แถวกดเปิดดูรายละเอียดได้ (ใช้กับ Online) */
  tagline?: string;
  /** บรรทัดรองใต้คำโปรยในส่วนที่เปิด (ไม่บังคับ) */
  detail?: string;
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
      { name: "ทดลอง|ครั้งแรก", note: "ลองก่อนตัดสินใจ", per: "เทรน 90 นาที", price: "฿390", trial: true },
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
      { name: "1 เดือน", per: "เดือนละ ฿1,490", price: "฿1,490", tagline: "เริ่มต้นดูแลตัวเอง", detail: "ลองเดือนแรก ดูว่าเข้ากับคุณไหม" },
      { name: "3 เดือน", note: "ประหยัด ฿480", per: "เฉลี่ยเดือนละ ฿1,330", price: "฿3,990", tagline: "สร้างวินัยและพื้นฐาน" },
      { name: "6 เดือน", note: "ประหยัด ฿1,350", per: "เฉลี่ยเดือนละ ฿1,265", price: "฿7,590", pick: true, tagline: "เห็นรูปร่างเปลี่ยนชัด" },
      { name: "9 เดือน", note: "ประหยัด ฿2,520", per: "เฉลี่ยเดือนละ ฿1,210", price: "฿10,890", tagline: "ยกระดับรูปร่างให้ไปอีกขั้น" },
      { name: "12 เดือน", note: "ประหยัด ฿3,980", per: "เฉลี่ยเดือนละ ฿1,158", price: "฿13,900", best: true, tagline: "เวอร์ชันที่ดีที่สุดของคุณ" },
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

const ROW_PAD =
  "py-6 pr-6 pl-[30px] max-[640px]:px-5 max-[640px]:py-[18px] max-[370px]:p-4";

/** ชื่อ ป้าย ราคาต่อครั้ง/ต่อเดือน และราคารวม (ส่วนที่เห็นตลอด) */
function RowMain({ item, compact = false }: { item: PackageItem; compact?: boolean }) {
  const sub = item.best ? "text-primary-foreground" : "text-muted-foreground";
  return (
    <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-8 gap-y-2 max-[860px]:grid max-[860px]:grid-cols-[minmax(0,1fr)_auto] max-[860px]:gap-x-3.5 max-[860px]:gap-y-0 max-[370px]:gap-x-2">
      <span className="min-w-0 flex-[999_1_400px] max-[860px]:row-span-2 max-[370px]:text-[14px]">
        <span className="flex flex-wrap items-center gap-x-3.5 gap-y-0.5 max-[640px]:flex-col-reverse max-[640px]:items-start">
          <span className="font-heading text-[32px] leading-[1.4] font-bold max-[640px]:text-[27px] max-[370px]:text-[24px]">
            {/* "|" ในชื่อ = จุดที่ให้ตัดบรรทัดได้ ระหว่างนั้นไม่ตัด */}
            {item.name.split("|").map((part) => (
              <span key={part} className="inline-block whitespace-nowrap">
                {part}
              </span>
            ))}
          </span>
          {item.best ? (
            <span className="rounded-[14px] bg-secondary px-3 py-px text-[14px] font-semibold whitespace-nowrap text-primary">
              คุ้มที่สุด
            </span>
          ) : null}
          {item.pick ? (
            <span className="rounded-[14px] border border-border-chip bg-accent px-3 py-px text-[14px] font-semibold whitespace-nowrap text-foreground">
              แนะนำ
            </span>
          ) : null}
          {item.trial ? (
            <span className="rounded-[14px] bg-deal-soft px-3 py-px text-[14px] font-semibold whitespace-nowrap text-deal">
              ครั้งแรกเท่านั้น
            </span>
          ) : null}
        </span>
        {item.note ? (
          <span className={cn("block whitespace-nowrap", sub)}>{item.note}</span>
        ) : null}
      </span>
      <span
        className={cn(
          "flex-[1_0_170px] max-[860px]:col-start-2 max-[860px]:row-start-2 max-[860px]:self-start max-[860px]:text-right max-[640px]:text-[16px] max-[370px]:text-[14px]",
          sub,
          // มือถือ: แถวกดเปิดย้ายบรรทัดนี้ไปไว้ในส่วนที่เปิด ให้ชื่อมีที่พอ
          compact && "max-[640px]:hidden"
        )}
      >
        {item.per}
      </span>
      <span className={cn("flex-[1_0_150px] font-heading text-[36px] leading-[1.3] font-bold max-[860px]:col-start-2 max-[860px]:row-start-1 max-[860px]:self-end max-[860px]:text-right max-[640px]:text-[29px] max-[370px]:text-[25px]", item.trial && "text-deal", compact && "max-[640px]:row-span-2 max-[640px]:self-center max-[370px]:text-[22px]")}>
        {item.price}
      </span>
    </span>
  );
}

function PackageRow({
  item,
  index,
  open,
  onToggle,
}: {
  item: PackageItem;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = React.useId();

  // แถวทั่วไป: ทั้งแถวเป็นลิงก์ไปส่วนติดต่อ
  if (!item.tagline) {
    return (
      <FadeInItem index={index}>
        <a
          href="#contact"
          className={cn(
            "flex items-center gap-6 rounded-[18px] text-foreground no-underline hover:no-underline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-foreground",
            ROW_PAD,
            item.best ? "bg-primary" : "bg-card"
          )}
        >
          <RowMain item={item} />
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

  // แถวมีคำโปรย: กดแถวเพื่อเปิดดูรายละเอียดและปุ่มทักถาม
  return (
    <FadeInItem index={index}>
      <div
        className={cn(
          "overflow-hidden rounded-[18px] text-foreground",
          item.best ? "bg-primary" : "bg-card"
        )}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className={cn(
            "flex w-full cursor-pointer items-center gap-6 rounded-[18px] text-left transition-colors focus-visible:outline-[3px] focus-visible:-outline-offset-[3px] focus-visible:outline-foreground",
            ROW_PAD,
            !item.best && !open && "hover:bg-white/[0.04]",
            "max-[640px]:gap-3",
            // ตอนเปิด ลดช่องว่างใต้หัวแถว ให้ส่วนที่เปิดชิดขึ้น
            open && "pb-4 max-[640px]:pb-3 max-[370px]:pb-3"
          )}
        >
          <RowMain item={item} compact />
          <span
            aria-hidden="true"
            className={cn(
              "flex size-12 flex-none items-center justify-center rounded-full transition-transform duration-300 motion-reduce:transition-none max-[640px]:size-9",
              item.best ? "bg-white/20" : "bg-accent",
              open && "rotate-180"
            )}
          >
            <ChevronDown className="size-5" strokeWidth={2.25} />
          </span>
        </button>

        <div
          id={panelId}
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <div className="overflow-hidden" inert={!open}>
            <div className="mx-[30px] flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/15 pt-4 pb-6 max-[640px]:mx-5 max-[640px]:pt-3 max-[640px]:pb-[18px] max-[370px]:mx-4 max-[370px]:pb-4">
              <div className="min-w-0">
                <p className="text-[20px] leading-[1.5] font-semibold max-[370px]:text-[18px]">
                  {item.tagline}
                </p>
                <p
                  className={cn(
                    "hidden max-[640px]:block",
                    item.best ? "text-primary-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.per}
                </p>
                {item.detail ? (
                  <p
                    className={
                      item.best ? "text-primary-foreground" : "text-muted-foreground"
                    }
                  >
                    {item.detail}
                  </p>
                ) : null}
              </div>
              <CtaLink
                href="#contact"
                variant={item.best ? "black" : "red"}
                surface="dark"
                className="max-[640px]:w-full"
              >
                ทักถามแพ็กเกจนี้
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </FadeInItem>
  );
}

export function Packages() {
  const [mode, setMode] = React.useState<Mode>("onsite");
  // แถวที่เปิดอยู่ (เปิดได้ทีละแถว)
  const [openRow, setOpenRow] = React.useState<string | null>(null);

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
                <PackageRow
                  key={item.name}
                  item={item}
                  index={index}
                  open={openRow === `${key}-${item.name}`}
                  onToggle={() =>
                    setOpenRow((current) =>
                      current === `${key}-${item.name}` ? null : `${key}-${item.name}`
                    )
                  }
                />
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
