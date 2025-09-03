import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export function HistoryList({
  historyItems,
  loadHistoryItem,
}: {
  historyItems: any[];
  loadHistoryItem: (threadId: string) => void;
}) {
  return (
    <div className="w-full max-w-full">
      {historyItems?.length ? (
        <ScrollArea className="h-[400px] w-full max-w-full rounded border p-2 scrollarea-fix">
          <ul className="space-y-3 w-full max-w-full">
            {historyItems.map((item) => (
              <li key={item.threadId} className="w-full max-w-full">
                <Card className="py-0 w-full max-w-full">
                  <CardContent className="p-2 w-full max-w-full">
                    <Button
                      variant="outline"
                      className="w-full max-w-full overflow-hidden break-words text-left"
                      onClick={() => loadHistoryItem(item.threadId)}
                    >
                      <span className="block truncate">
                        {item.messages[0].content}
                      </span>
                    </Button>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </ScrollArea>
      ) : (
        <div className="text-muted-foreground">No history</div>
      )}
    </div>
  );
}
