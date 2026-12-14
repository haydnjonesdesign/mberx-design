"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@heroui/react";
import { MessagesSquare, MessageCircle, Settings } from "lucide-react";
import { BottomNavigation } from "../../../components/BottomNavigation";
import { ChatComposer } from "./ChatComposer";
import { DemoMessages } from "./DemoMessages";
import { Message } from "./Message";
import { compImage } from "../../competition-assets";

const COLLAPSED_HEIGHT = 188;
const CONTENT_REVEAL_HEIGHT = COLLAPSED_HEIGHT + 48;

export function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [dragHeight, setDragHeight] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const messageLog = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const restoringFocus = useRef(false);
  const dragStart = useRef<{
    pointerId: number;
    y: number;
    height: number;
    maxHeight: number;
  } | null>(null);
  const dragMoved = useRef(false);
  const isExpanded =
    dragHeight === null ? isOpen : dragHeight > CONTENT_REVEAL_HEIGHT;

  function changeOpen(open: boolean) {
    if (!open) restoringFocus.current = true;
    setIsOpen(open);
    setDragHeight(null);
    setIsDragging(false);
    setNotice("");
  }

  function scrollToNewest() {
    const log = messageLog.current;
    if (log) log.scrollTop = log.scrollHeight;
  }

  useEffect(() => {
    if (isExpanded) scrollToNewest();
  }, [isExpanded, messages]);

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

  useEffect(() => {
    function onPointerMove(event: PointerEvent) {
      const start = dragStart.current;
      if (!start || event.pointerId !== start.pointerId) return;

      const distance = event.clientY - start.y;
      if (Math.abs(distance) >= 8) dragMoved.current = true;
      const height = Math.min(
        start.maxHeight,
        Math.max(COLLAPSED_HEIGHT, start.height - distance),
      );
      setDragHeight(height);
    }

    function finishDrag(event: PointerEvent, cancelled = false) {
      const start = dragStart.current;
      if (!start || event.pointerId !== start.pointerId) return;

      dragStart.current = null;
      if (cancelled) {
        dragMoved.current = false;
        setDragHeight(null);
        setIsDragging(false);
        return;
      }

      const distance = event.clientY - start.y;
      const moved = Math.abs(distance) >= 8;
      const finalHeight = Math.min(
        start.maxHeight,
        Math.max(COLLAPSED_HEIGHT, start.height - distance),
      );
      const shouldExpand =
        finalHeight >= (COLLAPSED_HEIGHT + start.maxHeight) / 2;
      dragMoved.current = moved;
      if (moved) {
        changeOpen(shouldExpand);
      } else {
        setDragHeight(null);
        setIsDragging(false);
      }
    }

    function onPointerUp(event: PointerEvent) {
      finishDrag(event);
    }

    function onPointerCancel(event: PointerEvent) {
      finishDrag(event, true);
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
    };
  }, []);

  function sendMessage(text: string) {
    setMessages((previous) => [...previous, text]);
  }

  return (
    <section
      ref={panelRef}
      aria-label="Competition chat"
      style={dragHeight === null ? undefined : { height: `${dragHeight}px` }}
      className={`fixed bottom-0 left-1/2 ${isExpanded ? "z-40" : "z-20"} flex w-full max-w-sm -translate-x-1/2 flex-col overflow-hidden rounded-t-2xl bg-overlay px-6 text-foreground shadow-[inset_0_0_2px_var(--overlay-shadow)] ${isDragging ? "transition-none" : "transition-[height] duration-300 ease-out motion-reduce:transition-none"} ${isOpen ? "h-[calc(100dvh-50px)]" : "h-40"} ${isExpanded ? "pt-6 pb-6" : "pt-6 pb-24"}`}
    >
      <Button
        variant="ghost"
        aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
        aria-expanded={isExpanded}
        onPress={() => {
          if (dragMoved.current) {
            dragMoved.current = false;
            return;
          }
          changeOpen(!isOpen);
        }}
        onPointerDown={(event) => {
          const panel = panelRef.current;
          if (!panel) return;
          dragStart.current = {
            pointerId: event.pointerId,
            y: event.clientY,
            height: panel.getBoundingClientRect().height,
            maxHeight: Math.max(COLLAPSED_HEIGHT, window.innerHeight - 40),
          };
          setDragHeight(dragStart.current.height);
          setIsDragging(true);
          dragMoved.current = false;
        }}
        className="absolute top-2 left-[calc(50%_-_18px)] z-10 h-6 w-9 touch-none bg-transparent p-0"
      >
        <span className="h-1 w-9 rounded-sm bg-border" />
      </Button>

      <header className="mt-1 flex shrink-0 flex-row items-center justify-between gap-2">
        <Button
          variant="ghost"
          aria-label="Expand chat"
          aria-expanded={isExpanded}
          onPress={() => changeOpen(true)}
          className="justify-start px-0 text-base font-semibold text-foreground"
        >
          <MessageCircle className="size-4" />
          Chat
        </Button>
        {!isExpanded ? (
          <span
            className="flex items-center gap-1.5 text-sm text-muted"
            aria-label={`${3 + messages.length} messages`}
          >
            <span className="text-success">•</span>
            <MessagesSquare className="size-4" />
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
        className={`min-h-0 flex-1 overscroll-contain p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${isExpanded ? "overflow-y-auto" : "hidden"} relative`}
        ref={messageLog}
        role="log"
        aria-label="Chat messages"
        aria-live="polite"
        aria-relevant="additions"
      >
        <DemoMessages />
        <Message messages={messages} />
        {isExpanded && (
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
              maskImage: `url('${compImage("expanded-imgLayer.svg")}')`,
              maskSize: "100% 80px",
              transform: "rotate(180deg)",
            }}
          />
        )}
      </div>

      <ChatComposer isOpen={isExpanded} onSend={sendMessage} />

      <BottomNavigation isOpen={isExpanded} />
    </section>
  );
}
