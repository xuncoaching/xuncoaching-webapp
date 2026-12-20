import { FadeInItem } from "@/components/site/fade-in";
import Image from "next/image";

import { SectionHeading } from "@/components/site/section-heading";

interface Chapter {
  title: string;
  text: string;
}

const CHAPTERS: readonly Chapter[] = [
  {
    title: "จุดเริ่มต้น",
    text: "ผมก็เคยเป็นคนที่ไม่รู้จะเริ่มตรงไหน อยากมีหุ่นที่ดีขึ้น แต่ไม่รู้ว่าต้องฝึกยังไง หรือต้องกินแบบไหน",
  },
  {
    title: "6-7 ปีที่ลองผิดลองถูก",
    text: "ผมใช้เวลาหลายปีกับการลองผิดลองถูก ทั้งเรื่องฝึกและเรื่องกิน เสียเวลาไปกับความเข้าใจผิดเยอะ กว่าจะเจอวิธีที่ใช่",
  },
  {
    title: "สิ่งที่อยากทำให้คุณ",
    text: "ผมไม่อยากให้คุณต้องลองผิดลองถูกเองเหมือนผม เลยอยากช่วยให้คุณลงมือทำตามแผนได้จริง แบบไม่กดดัน และไปถึงเป้าหมายได้อย่างต่อเนื่อง",
  },
];

/** รูปคู่ ก่อน / หลัง (แนวตั้ง 9:16) */
const PHOTOS = [
  {
    label: "ก่อน",
    src: "/images/story-day1.jpg",
    alt: "โค้ชซันวันแรกที่เริ่มฝึก ถอดเสื้อยืนหน้ากระจก",
    position: "50% 50%",
  },
  {
    label: "หลัง",
    src: "/images/story-now.jpg",
    alt: "โค้ชซันในวันนี้ ถอดเสื้อยืนหน้ากระจกในยิม",
    position: "50% 50%",
  },
] as const;

const FACTS = [
  { label: "ใบรับรอง", value: "[ชื่อใบรับรอง สถาบัน ปีที่ได้รับ]" },
  { label: "การศึกษา", value: "[สาขา และสถาบัน]" },
  { label: "ประสบการณ์", value: "[ที่ฝึกงานหรือช่วยสอน]" },
] as const;

// แสดงเฉพาะข้อที่มีข้อมูลจริงแล้ว (ข้อที่ยังเป็น [ ] จะถูกซ่อน) ถ้าไม่มีสักข้อ แถบนี้หายไปทั้งแถบ
const VISIBLE_FACTS = FACTS.filter((fact) => !fact.value.startsWith("["));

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

      <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center gap-x-14 gap-y-10 max-[860px]:grid-cols-1">
        {/* รูปคู่ ก่อน / หลัง */}
        <div className="grid grid-cols-2 gap-3 max-[860px]:mx-auto max-[860px]:w-full max-[860px]:max-w-[520px]">
          {PHOTOS.map((photo) => (
            <figure
              key={photo.label}
              className="relative aspect-[9/16] overflow-hidden rounded-[18px] bg-border"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 860px) 50vw, 300px"
                className="object-cover"
                style={{ objectPosition: photo.position }}
              />
              <figcaption
                className={`absolute bottom-3 left-3 rounded-[14px] px-3 py-px text-[15px] font-semibold ${
                  photo.label === "หลัง"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background/85 text-foreground"
                }`}
              >
                {photo.label}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* เรื่องเล่า 3 บท เป็นไทม์ไลน์แนวตั้ง */}
        <ol className="relative flex flex-col gap-9 max-[640px]:gap-7">
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[6.5px] w-[3px] bg-primary"
          />
          {CHAPTERS.map((chapter, index) => (
            <FadeInItem
              key={chapter.title}
              index={index}
              className="relative min-w-0 pl-10 max-[640px]:pl-8"
            >
              <span
                aria-hidden="true"
                className="absolute top-3 left-0 size-4 rounded-full bg-primary"
              />
              <h3 className="mb-2 font-heading text-[27px] leading-[1.4] font-bold max-[640px]:text-[24px]">
                {chapter.title}
              </h3>
              <p className="text-foreground-soft">{chapter.text}</p>
            </FadeInItem>
          ))}
        </ol>
      </div>

      <figure
        className={`mt-[72px] max-w-[950px] max-[640px]:mt-14 ${
          VISIBLE_FACTS.length > 0 ? "mb-10 max-[640px]:mb-8" : ""
        }`}
      >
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

      {VISIBLE_FACTS.length > 0 ? (
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-8 gap-y-4 border-t border-border-card pt-[22px]">
        {VISIBLE_FACTS.map((fact) => (
          <div key={fact.label} className="max-[640px]:flex max-[640px]:gap-4">
            <dt className="font-semibold max-[640px]:flex-[0_0_100px]">
              {fact.label}
            </dt>
            <dd className="min-w-0 text-muted-foreground">{fact.value}</dd>
          </div>
        ))}
      </dl>
      ) : null}
    </section>
  );
}
