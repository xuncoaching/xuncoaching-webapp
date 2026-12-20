import { FadeInItem } from "@/components/site/fade-in";
import { SectionHeading } from "@/components/site/section-heading";

interface Chapter {
  title: string;
  text: string;
  photoLabel: string;
}

const CHAPTERS: readonly Chapter[] = [
  {
    title: "จุดเริ่มต้น",
    text: "ผมก็เคยเป็นคนที่ไม่รู้จะเริ่มตรงไหน ตอนนั้น [ปัญหาที่เจอ]",
    photoLabel: "รูปสมัยก่อนเริ่มฝึก",
  },
  {
    title: "6-7 ปีที่ลองผิดลองถูก",
    text: "ลองมาเองทั้งเรื่องกินและเรื่องฝึก เสียเวลาไปกับ [สิ่งที่ทำผิด] กว่าจะรู้ว่า [บทเรียน]",
    photoLabel: "รูปตอนฝึกหรือเรียน",
  },
  {
    title: "สิ่งที่อยากทำให้คุณ",
    text: "ผมไม่อยากให้คุณต้องลองผิดลองถูกเอง เลยอยากช่วยให้คุณมีโปรแกรมที่ถูกต้อง และทำได้ต่อเนื่องจริง",
    photoLabel: "รูปตอนสอน",
  },
];

const FACTS = [
  { label: "ใบรับรอง", value: "[ชื่อใบรับรอง สถาบัน ปีที่ได้รับ]" },
  { label: "การศึกษา", value: "[สาขา และสถาบัน]" },
  { label: "ประสบการณ์", value: "[ที่ฝึกงานหรือช่วยสอน]" },
] as const;

const NOWRAP = "inline-block whitespace-nowrap";

export function Story() {
  return (
    <section
      id="about"
      className="container-page pt-[104px] pb-[104px] max-[640px]:pt-14 max-[640px]:pb-[72px]"
    >
      <SectionHeading
        phrases={["กว่าจะมาเป็น", "โค้ชซัน"]}
        description={
          <>
            เรื่องสั้น ๆ ว่าทำไมผมถึงอยาก
            <span className={NOWRAP}>มาเป็นโค้ช</span>
          </>
        }
      />

      <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-x-4 gap-y-10 min-[641px]:max-[920px]:grid-cols-3">
        {CHAPTERS.map((chapter, index) => (
          <FadeInItem key={chapter.title} index={index} className="min-w-0">
            {/* ช่องรูป: รอรูปจริงจากโค้ช */}
            <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[18px] bg-border px-4 text-center text-foreground max-[640px]:aspect-[3/2]">
              {chapter.photoLabel}
            </div>
            <div
              aria-hidden="true"
              className="mt-6 mb-3.5 flex items-center max-[640px]:mt-[18px] max-[640px]:mb-2.5"
            >
              <span className="size-4 flex-none rounded-full bg-primary" />
              <span className="h-[3px] flex-1 bg-primary" />
            </div>
            <h3 className="mb-2 font-heading text-[27px] leading-[1.4] font-bold">
              {chapter.title}
            </h3>
            <p className="text-foreground-soft">{chapter.text}</p>
          </FadeInItem>
        ))}
      </ol>

      <figure className="mt-[72px] mb-10 max-w-[950px] max-[640px]:mt-14 max-[640px]:mb-8">
        <blockquote className="font-heading text-[clamp(30px,3.7vw,46px)] leading-[1.45] font-bold max-[640px]:text-[clamp(22px,6.9vw,32px)]">
          “ผมลองผิดลองถูกมา <span className={NOWRAP}>6-7 ปี</span>{" "}
          <span className="inline-block">
            คุณไม่ต้องเริ่มจากศูนย์<span className={NOWRAP}>แบบผม”</span>
          </span>
        </blockquote>
        <figcaption className="mt-2.5 text-[18px] leading-[1.6] font-semibold">
          โค้ชซัน
        </figcaption>
      </figure>

      <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-8 gap-y-4 border-t border-border-card pt-[22px]">
        {FACTS.map((fact) => (
          <div key={fact.label} className="max-[640px]:flex max-[640px]:gap-4">
            <dt className="font-semibold max-[640px]:flex-[0_0_100px]">
              {fact.label}
            </dt>
            <dd className="min-w-0 text-muted-foreground">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
