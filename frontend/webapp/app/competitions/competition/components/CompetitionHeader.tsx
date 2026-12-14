import { Button } from "@heroui/react";
import { Settings } from "lucide-react";
import { CompetitionAvatar } from "./CompetitionAvatar";

export function CompetitionHeader() {
  return (
    <div className="flex h-24 items-center justify-between p-4">
      <CompetitionAvatar className="flex items-center gap-2.5" />
      <Button
        isIconOnly
        variant="secondary"
        aria-label="Competition settings"
        className="size-9 min-w-9 rounded-3xl"
        onPress={() =>
          window.alert(
            "Demo only — competition settings aren't available in this prototype.",
          )
        }
      >
        <Settings />
      </Button>
    </div>
  );
}
