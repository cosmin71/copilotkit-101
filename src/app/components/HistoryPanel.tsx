import { XIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HistoryList } from "./HistoryList";
import { useChatContext } from "../state/ChatProvider";

type HistoryPanelProps = {
  historyItems: any[];
  loadHistoryItem: (id: string) => void;
};

export function HistoryPanel({
  historyItems,
  loadHistoryItem,
}: HistoryPanelProps) {
  const { setIsHistoryOpen } = useChatContext();
  return (
    <TooltipProvider>
      <aside className={cn("w-[350px] h-screen border-r bg-muted p-4 ")}>
        <button
          onClick={() => setIsHistoryOpen(false)}
          className="mb-4 flex items-center justify-center rounded bg-accent p-2 text-accent-foreground hover:bg-accent/80 transition"
        >
          <XIcon size={20} />
        </button>

        <HistoryList
          historyItems={historyItems}
          loadHistoryItem={loadHistoryItem}
        />
      </aside>
    </TooltipProvider>
  );
}
