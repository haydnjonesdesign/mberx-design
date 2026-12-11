import { Button } from "@heroui/react";
import { Info } from "lucide-react";

export function Header({ title }: { title: string }) {
  const titleId = `${title.toLowerCase().replace(/\s+/g, "-")}-title`;

  return (
    <div className="flex min-h-[85px] items-center justify-between border-b border-border px-4 py-6">
      <h1
        id={titleId}
        className="text-[22px] font-extrabold italic uppercase leading-6"
      >
        {title}
      </h1>
      <Button
        isIconOnly
        aria-label={`About ${title.toLowerCase()}`}
        variant="ghost"
        className="size-9 min-w-9 rounded-3xl text-muted"
      >
        <Info />
      </Button>
    </div>
  );
}
