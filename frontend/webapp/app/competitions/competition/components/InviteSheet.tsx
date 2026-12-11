"use client";

import { Button, Input, Sheet } from "@heroui/react";
import { Copy, Share } from "lucide-react";
import { useState } from "react";

const INVITATION_LINK =
  "https://mberx.com.au/join/vf2cx0slcd7ri0z0xmu52wanrsy0anr6";
const INVITATION_PIN = "K7M2PX";

export function InviteSheet() {
  const [status, setStatus] = useState("");

  async function copyText(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(`${label} copied.`);
    } catch {
      setStatus(`Couldn't copy the ${label.toLowerCase()}.`);
    }
  }

  async function shareInvitation() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join my MberX comp",
          url: INVITATION_LINK,
        });
        setStatus("Invitation shared.");
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setStatus("Couldn't share the invitation.");
        }
      }
      return;
    }

    await copyText(INVITATION_LINK, "Invitation link");
  }

  return (
    <Sheet>
      <Sheet.Trigger>
        <Button
          variant="secondary"
          className="h-10 w-full gap-2 rounded-3xl text-base font-medium"
        >
          <Share />
          Invite
        </Button>
      </Sheet.Trigger>
      <Sheet.Backdrop>
        <Sheet.Content className="mx-auto w-full max-w-sm">
          <Sheet.Dialog className="rounded-t-2xl bg-overlay px-6 pt-6 pb-[18px] text-foreground">
            <Sheet.Handle className="absolute top-2 left-1/2 w-9 -translate-x-1/2 py-0 [&_.sheet__handle-bar]:h-1 [&_.sheet__handle-bar]:w-9 [&_.sheet__handle-bar]:rounded-sm [&_.sheet__handle-bar]:bg-border" />
            <Sheet.Header className="mt-1.5 p-0">
              <Sheet.Heading className="text-base font-semibold leading-6">
                Invite
              </Sheet.Heading>
            </Sheet.Header>
            <Sheet.Body className="flex w-full flex-col gap-6 p-0 py-3">
              <section className="flex w-full flex-col gap-2" aria-labelledby="invite-link-heading">
                <h2 id="invite-link-heading" className="text-base font-semibold leading-6">
                  Invitation link
                </h2>
                <Input
                  aria-label="Invitation link"
                  readOnly
                  value="mberx.com.au/join/vf2cx0slcd7ri0z0xmu52wanrsy0anr6"
                  className="h-12 w-full rounded-xl bg-field px-3 text-sm text-foreground"
                />
                <div className="flex w-full gap-4">
                  <Button
                    variant="outline"
                    className="h-9 min-w-0 flex-1 gap-2 rounded-3xl border-border px-4 text-sm text-accent"
                    onPress={shareInvitation}
                  >
                    <Share className="size-4" />
                    Share
                  </Button>
                  <Button
                    variant="secondary"
                    className="h-9 min-w-0 flex-1 gap-2 rounded-3xl px-4 text-sm text-accent"
                    onPress={() => copyText(INVITATION_LINK, "Invitation link")}
                  >
                    <Copy className="size-4" />
                    Copy link
                  </Button>
                </div>
              </section>

              <section className="flex w-full flex-col gap-2" aria-labelledby="invite-pin-heading">
                <h2 id="invite-pin-heading" className="text-base font-semibold leading-6">
                  Invitation PIN
                </h2>
                <div className="flex h-12 w-full gap-1.5" aria-label="Six-character invitation PIN">
                  {Array.from(INVITATION_PIN).map((character, index) => (
                    <Input
                      key={`${index}-${character}`}
                      aria-label={`PIN character ${index + 1}`}
                      readOnly
                      value={character}
                      className="h-12 min-w-0 flex-1 rounded-xl bg-field px-2 text-center text-sm text-foreground"
                    />
                  ))}
                </div>
                <Button
                  variant="secondary"
                  className="h-9 w-full gap-2 rounded-3xl px-4 text-sm text-accent"
                  onPress={() => copyText(INVITATION_PIN, "Invitation PIN")}
                >
                  <Copy className="size-4" />
                  Copy PIN
                </Button>
              </section>
              <span className="sr-only" role="status" aria-live="polite">
                {status}
              </span>
            </Sheet.Body>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  );
}
