import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "cn";

import { PhraseText } from "@/components/site/phrase-text";

function MockRow({
  cols,
  first = false,
  children,
}: {
  cols: string;
  first?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid items-center gap-2 py-2 whitespace-nowrap",
        !first && "border-t border-border"
      )}
      style={{ gridTemplateColumns: cols }}
    >
      {children}
    </div>
  );
}

function SubText({ children }: { children: React.ReactNode }) {
  return <span className="text-sm text-muted-mock">{children}</span>;
}

const SETS = [
  { set: "เซ็ต 1", weight: "20 กก.", reps: "12 ครั้ง", done: true },
  { set: "เซ็ต 2", weight: "25 กก.", reps: "10 ครั้ง", done: true },
  { set: "เซ็ต 3", weight: "25 กก.", reps: "10 ครั้ง", done: false },
] as const;

export function SetsMock() {
  return (
    <>
      <p className="mb-1 font-heading text-[22px] leading-[1.4] font-bold">
        วันขา: สควอท
      </p>
      {SETS.map((row) => (
        <MockRow key={row.set} cols="1fr 1.1fr 1.2fr 22px">
          <SubText>{row.set}</SubText>
          <span>{row.weight}</span>
          <span>{row.reps}</span>
          {row.done ? (
            <span className="flex size-[22px] items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-3" strokeWidth={3} />
            </span>
          ) : (
            <span className="box-border size-[22px] rounded-full border-2 border-muted-mock" />
          )}
        </MockRow>
      ))}
    </>
  );
}

const LOG_ROWS = [
  { name: "สควอท", weight: "22.5 กก.", reps: "× 12" },
  { name: "ฮิปทรัสต์", weight: "35 กก.", reps: "× 12" },
] as const;

export function LogMock() {
  return (
    <>
      <p className="text-sm text-muted-mock">Week 2</p>
      <div className="flex items-center gap-2">
        <span className="font-heading text-[20px] leading-[1.4] font-bold">
          ขาและก้น
        </span>
        <span className="rounded-full bg-primary px-[9px] py-px text-[13px] font-semibold text-primary-foreground">
          Onsite
        </span>
      </div>
      <p className="mt-1.5 mb-1 rounded-[8px] bg-border px-2.5 py-1.5 text-sm">
        <PhraseText
          phrases={["โค้ชจด: สควอทลงลึกขึ้น", "ครั้งหน้าเพิ่ม 2.5 กก."]}
        />
      </p>
      {LOG_ROWS.map((row, index) => (
        <MockRow key={row.name} cols="1.6fr 1fr 0.9fr" first={index === 0}>
          <span>{row.name}</span>
          <span>{row.weight}</span>
          <SubText>{row.reps}</SubText>
        </MockRow>
      ))}
    </>
  );
}

function Bubble({
  fromTrainee,
  phrases,
}: {
  fromTrainee: boolean;
  phrases: readonly string[];
}) {
  return (
    <span
      className={cn(
        "max-w-[86%] px-3.5 py-2 leading-[1.5]",
        fromTrainee
          ? "self-end rounded-[16px_16px_4px_16px] bg-primary text-primary-foreground"
          : "self-start rounded-[16px_16px_16px_4px] bg-border text-foreground"
      )}
    >
      <PhraseText phrases={phrases} />
    </span>
  );
}

export function ChatMock() {
  return (
    <>
      <p className="mb-2 text-sm text-muted-mock">แชต LINE กับโค้ช</p>
      <div className="flex flex-col gap-2">
        <Bubble fromTrainee phrases={["เย็นนี้กินหมูกระทะ", "ได้ไหมโค้ช"]} />
        <Bubble
          fromTrainee={false}
          phrases={["ได้ เริ่มจากเนื้อไม่ติดมัน", "กับผักก่อน"]}
        />
        <Bubble fromTrainee phrases={["โอเค เดี๋ยวส่งรูปให้ดู"]} />
      </div>
    </>
  );
}

const LIFTS = [
  { name: "สควอท", change: "15 → 22.5 กก." },
  { name: "แลตพูลดาวน์", change: "20 → 25 กก." },
] as const;

export function ProgressMock() {
  return (
    <>
      <p className="text-sm text-muted-mock">น้ำหนักตัว 4 สัปดาห์</p>
      <svg
        viewBox="0 0 240 70"
        className="mt-1 mb-0.5 block h-16 w-full text-foreground"
        fill="none"
      >
        <path d="M4 64H236" stroke="var(--border)" strokeWidth={2} />
        <path
          d="M6 14C50 18 70 26 110 30S180 44 234 52"
          stroke="currentColor"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </svg>
      <p className="mb-1.5 text-sm">
        ลดลง <b>1.3 กก.</b>
      </p>
      {LIFTS.map((row, index) => (
        <MockRow key={row.name} cols="1fr auto" first={index === 0}>
          <span>{row.name}</span>
          <span className="font-semibold">{row.change}</span>
        </MockRow>
      ))}
    </>
  );
}
