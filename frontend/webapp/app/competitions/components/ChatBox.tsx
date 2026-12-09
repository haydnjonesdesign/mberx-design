"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@heroui/react";
import { MessagesSquare, MessageCircle, Settings } from "lucide-react";
import { BottomNavigation } from "../../components/BottomNavigation";
import { ChatComposer } from "./ChatComposer";
import { DemoMessages } from "./DemoMessages";
import { EmojiText, reactionPill } from "./Message";

export function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const messageLog = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const restoringFocus = useRef(false);
  const dragStartY = useRef<number | null>(null);
  const dragMoved = useRef(false);

  function changeOpen(open: boolean) {
    if (!open) restoringFocus.current = true;
    setIsOpen(open);
    setNotice("");
  }

  function scrollToNewest() {
    const log = messageLog.current;
    if (log) log.scrollTop = log.scrollHeight;
  }

  useEffect(() => {
    if (isOpen) scrollToNewest();
  }, [isOpen, messages]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        changeOpen(false);
        panelRef.current
          ?.querySelector<HTMLButtonElement>("[aria-label='Expand chat']")
          ?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  function sendMessage(text: string) {
    setMessages((previous) => [...previous, text]);
  }

  return (
    <section
      ref={panelRef}
      aria-label="Competition chat"
      className={`fixed bottom-0 left-1/2 ${isOpen ? "z-40" : "z-20"} flex w-full max-w-sm -translate-x-1/2 flex-col overflow-hidden rounded-t-2xl bg-overlay px-6 text-foreground shadow-[inset_0_0_1px_var(--overlay-shadow)] transition-[height] duration-300 ${isOpen ? "h-[calc(100dvh_-_40px)] pt-6 pb-6" : "pt-6 pb-28"}`}
    >
      <Button
        variant="ghost"
        aria-label={isOpen ? "Collapse chat" : "Expand chat"}
        aria-expanded={isOpen}
        onPress={() => {
          if (dragMoved.current) {
            dragMoved.current = false;
            return;
          }
          changeOpen(!isOpen);
        }}
        onPointerDown={(event) => {
          dragStartY.current = event.clientY;
          dragMoved.current = false;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (dragStartY.current === null) return;
          const distance = event.clientY - dragStartY.current;
          if (Math.abs(distance) >= 8) dragMoved.current = true;
        }}
        onPointerUp={(event) => {
          if (dragStartY.current === null) return;
          const distance = event.clientY - dragStartY.current;
          dragStartY.current = null;
          if (Math.abs(distance) >= 36) changeOpen(distance < 0);
        }}
        onPointerCancel={() => {
          dragStartY.current = null;
          dragMoved.current = false;
        }}
        className="absolute top-2 left-[calc(50%_-_18px)] z-10 h-6 w-9 touch-none bg-transparent p-0"
      >
        <span className="h-1 w-9 rounded-sm bg-border" />
      </Button>

      <header className="mt-3 flex shrink-0 flex-row items-center justify-between gap-2">
        <Button
          variant="ghost"
          aria-label="Expand chat"
          aria-expanded={false}
          onPress={() => changeOpen(true)}
          className="justify-start px-0 text-base font-semibold text-foreground"
        >
          <MessageCircle />
          Chat
        </Button>
        {!isOpen ? (
          <span
            className="flex items-center gap-1.5 text-sm text-muted"
            aria-label={`${3 + messages.length} messages`}
          >
            <span className="text-success">•</span>
            <MessagesSquare />
            {3 + messages.length}
          </span>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onPress={() =>
                setNotice("Chat rules are not available in this prototype.")
              }
            >
              Rules
            </Button>
            <Button
              isIconOnly
              variant="secondary"
              size="sm"
              aria-label="Chat settings"
              onPress={() =>
                setNotice("Chat settings are not available in this prototype.")
              }
            >
              <Settings />
            </Button>
          </div>
        )}
      </header>

      {notice && (
        <div
          className="absolute top-[62px] left-6 right-6 z-[2] rounded-xl border border-border bg-default p-2 text-xs"
          role="status"
        >
          {notice}
          <Button variant="ghost" size="sm" onPress={() => setNotice("")}>
            Dismiss
          </Button>
        </div>
      )}
      <div
        className={`min-h-0 flex-1 overscroll-contain p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${isOpen ? "overflow-y-auto" : "hidden"} relative`}
        ref={messageLog}
        role="log"
        aria-label="Chat messages"
        aria-live="polite"
        aria-relevant="additions"
      >
        <DemoMessages />
        <div className="flex flex-col gap-6 py-3 pl-10">
          <article className="relative flex gap-2 text-xs">
            <span className="shrink-0 text-xs text-muted">now</span>
            <p className="min-w-0 flex-1 rounded-xl border border-border bg-default px-2 pt-1.5 pb-4 [overflow-wrap:anywhere]">
              <EmojiText
                text={"Pies by a kick tonight. My heart can’t take it 😂"}
              />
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
        {isOpen && (
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 80,
              pointerEvents: "none",
              background: "var(--surface)",
              maskImage: "url('/competitions/expanded-imgLayer.svg')",
              maskSize: "100% 80px",
              transform: "rotate(180deg)",
            }}
          />
        )}
      </div>

      <ChatComposer isOpen={isOpen} onSend={sendMessage} />

      <BottomNavigation isOpen={isOpen} />
    </section>
  );
}
