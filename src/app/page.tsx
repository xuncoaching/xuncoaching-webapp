import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-background px-6 py-16 text-center text-foreground">
      <h1 className="font-heading text-4xl font-bold tracking-tight">
        XunCoaching
      </h1>
      <p className="text-base text-muted-foreground">
        ทดสอบธีม ฟอนต์ไทยต้องอ่านง่าย
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button>นัดคุยกับโค้ช</Button>
        <Button variant="secondary">ดูแพ็กเกจ</Button>
      </div>
    </main>
  );
}
