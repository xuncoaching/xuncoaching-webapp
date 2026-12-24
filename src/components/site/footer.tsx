import { CtaLink } from "@/components/site/cta-link";
import { PhraseText } from "@/components/site/phrase-text";
import { LINE_ID, LINE_URL } from "@/lib/site";

interface ContactLink {
  text: string;
  href: string;
  /** ลิงก์ออกนอกเว็บ เปิดแท็บใหม่ */
  external?: boolean;
}

interface ContactItem {
  label: string;
  /** ข้อความธรรมดา ใส่ "|" คั่นจุดที่ให้ตัดบรรทัดได้ */
  value?: string;
  /** ลิงก์ (เบอร์โทร โซเชียล) แสดงต่อกันในบรรทัดเดียว */
  links?: readonly ContactLink[];
}

const CONTACT_ITEMS: readonly ContactItem[] = [
  { label: "โทร", links: [{ text: "064-021-3037", href: "tel:0640213037" }] },
  { label: "พื้นที่ให้บริการ", value: "ทั่วกรุงเทพฯ" },
  { label: "เวลา", value: "นัดตามเวลา|ที่คุณสะดวก" },
  {
    label: "โซเชียล",
    links: [
      { text: "Instagram", href: "https://www.instagram.com/_xunshinx/", external: true },
      { text: "TikTok", href: "https://www.tiktok.com/@xunshinx7", external: true },
    ],
  },
];

const LINK_CLASS =
  "rounded-sm font-semibold text-secondary-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-secondary-foreground";

export function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground">
      <div className="container-page pt-20 pb-8 max-[640px]:pt-14">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-x-12 gap-y-7 max-[640px]:mb-9">
          <div>
            <h2 className="font-heading text-[clamp(38px,5vw,64px)] leading-[1.25] font-bold text-primary">
              <span className="inline-block whitespace-nowrap">
                พร้อมเมื่อไหร่
              </span>{" "}
              <span className="inline-block whitespace-nowrap">
                ทักมาได้เลย
              </span>
            </h2>
            <p className="mt-2 text-[19px] leading-[1.7] text-secondary-foreground">
              บอกแค่เป้าหมายกับวันที่ว่าง เดี๋ยวโค้ชช่วยเลือกแพ็กเกจให้
            </p>
          </div>

          <CtaLink
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="red"
            surface="light"
            className="max-[640px]:w-full max-[370px]:gap-2 max-[370px]:pl-4 max-[370px]:text-[15px] max-[370px]:whitespace-normal"
          >
            เพิ่มเพื่อน LINE {LINE_ID}
          </CtaLink>
        </div>

        <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-x-8 gap-y-5 border-t-[3px] border-secondary-foreground pt-[22px] max-[640px]:grid-cols-1">
          {CONTACT_ITEMS.map((item) => (
            <div
              key={item.label}
              className="max-[640px]:flex max-[640px]:items-baseline max-[640px]:gap-4"
            >
              <dt className="font-semibold text-secondary-foreground max-[640px]:w-[100px] max-[640px]:shrink-0">
                {item.label}
              </dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1 text-secondary-foreground">
                {item.value ? (
                  <span>
                    <PhraseText phrases={item.value.split("|")} />
                  </span>
                ) : null}
                {item.links?.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={LINK_CLASS}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.text}
                  </a>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-9 font-heading text-[22px] leading-snug font-bold">
          <span className="text-primary">Xun</span>
          <span className="text-secondary-foreground">Coaching</span>
          <span className="font-sans text-[16px] font-normal text-muted-on-light">
            {" "}
            โดยโค้ชซัน
          </span>
        </p>

        <p className="mt-2 text-[14px] leading-[1.7] text-muted-on-light">
          ส่วนที่ประหยัดคิดเทียบกับซื้อทีละเดือน มีโรคประจำตัวหรือเคยบาดเจ็บ ควรปรึกษาแพทย์ก่อนเริ่ม
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-border-on-light pt-5 text-[14px] leading-[1.7] text-muted-on-light max-[640px]:flex-col max-[640px]:items-start">
          <p>© 2026 XunCoaching</p>
          <p>
            Website by{" "}
            <a
              href="https://www.instagram.com/kxittamet.r/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-semibold text-secondary-foreground underline-offset-4 hover:underline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-secondary-foreground"
            >
              kxittamet.r
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
