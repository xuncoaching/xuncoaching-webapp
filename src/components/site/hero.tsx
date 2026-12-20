import Image from "next/image";

import { CtaLink } from "@/components/site/cta-link";

export function Hero() {
  return (
    <section className="container-page pt-14 pb-[88px] max-[640px]:pt-9 max-[640px]:pb-14">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-x-6 gap-y-8 max-[640px]:gap-9">
        <div>
          <h1 className="font-heading text-[clamp(46px,6.8vw,88px)] leading-[1.18] font-bold text-foreground max-[640px]:text-[clamp(38px,14vw,72px)]">
            <span className="block whitespace-nowrap">ไม่เห็นผล</span>
            <span className="block whitespace-nowrap">ลองผิดลองถูก</span>
            <span className="block whitespace-nowrap">หลงทาง</span>
          </h1>

          <p className="mt-[22px] mb-8 max-w-[24em] text-[20px] leading-[1.7] text-foreground-soft max-[640px]:mt-4 max-[640px]:mb-[26px] max-[640px]:text-[18px]">
            <span className="inline-block whitespace-nowrap">1:1 Coaching</span>{" "}
            <span className="inline-block whitespace-nowrap">
              ไม่ใช่แค่บอกวิธี
            </span>{" "}
            <span className="inline-block whitespace-nowrap">
              แต่สอนให้ทำเองเป็น
            </span>{" "}
            <span className="inline-block whitespace-nowrap">
              และติดตามผลตลอด
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3 max-[640px]:flex-col max-[640px]:items-stretch">
            <CtaLink
              href="#contact"
              variant="red"
              surface="dark"
              className="max-[640px]:w-full"
            >
              นัดคุยกับโค้ช
            </CtaLink>
            <CtaLink
              href="#courses"
              variant="line"
              surface="dark"
              className="max-[640px]:w-full"
            >
              ดูแพ็กเกจ
            </CtaLink>
          </div>
        </div>

        <figure className="w-full max-w-[520px] justify-self-end overflow-hidden rounded-[20px] max-[920px]:max-w-none max-[920px]:justify-self-stretch">
          <div className="relative h-[510px] w-full max-[920px]:aspect-[3/2] max-[920px]:h-auto max-[640px]:aspect-[4/5]">
            <Image
              src="/images/coach-hero.jpg"
              alt="โค้ชซันในยิม"
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 920px) calc(100vw - 48px), 520px"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-primary px-6 py-[15px] text-[17px] leading-[1.4] font-semibold text-primary-foreground max-[640px]:px-5 max-[640px]:py-[13px]">
            <span>1:1 Coaching</span>
            <span>ครั้งละ 90 นาที</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
