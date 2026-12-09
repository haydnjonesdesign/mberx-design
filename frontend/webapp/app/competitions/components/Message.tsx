import { EmojiText, reactionPill } from "./Reply";

export function Message({ messages }: { messages: string[] }) {
  return (
    <div className="flex flex-col gap-6 py-3 pl-10">
      <article className="relative flex gap-2 text-xs">
        <span className="shrink-0 text-xs text-muted">now</span>
        <p className="min-w-0 flex-1 rounded-xl border border-border bg-default px-2 pt-1.5 pb-4 [overflow-wrap:anywhere]">
          <EmojiText text="Pies by a kick tonight. My heart can’t take it 😂" />
        </p>
        <span className={`${reactionPill} right-[21px]`}>
          <EmojiText text="😅" />
        </span>
      </article>
      {messages.map((message, index) => (
        <article
          key={index}
          className="relative flex gap-2 text-xs"
          aria-label="Your message"
        >
          <span className="shrink-0 text-xs text-muted">now</span>
          <p className="min-w-0 flex-1 rounded-xl border border-border bg-default px-2 pt-1.5 pb-4 [overflow-wrap:anywhere]">
            <EmojiText text={message} />
          </p>
        </article>
      ))}
    </div>
  );
}
