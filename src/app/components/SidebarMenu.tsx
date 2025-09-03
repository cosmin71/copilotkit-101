import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";
import { MenuIcon, XIcon, Home, Settings, User, Delete } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useChatContext } from "../state/ChatProvider";
import { useFilterStore } from "../state/store";

type SidebarProps = {
  clearMessages: () => void;
};

export function Sidebar({ clearMessages }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { isHistoryOpen, setIsHistoryOpen } = useChatContext();

  const filters = useFilterStore((s) => s.filters);
  const setFilter = useFilterStore((s) => s.setFilter);

  const menuItems = [
    {
      label: "New chat",
      icon: Home,
      action: () => clearMessages(),
    },
    {
      label: "History",
      icon: Settings,
      action: () => setIsHistoryOpen(!isHistoryOpen),
    },
    {
      label: "Profile",
      icon: User,
      action: () => console.log("clicked profile"),
    },
  ];

  return (
    <TooltipProvider>
      <aside
        className={cn(
          "h-screen border-r bg-muted p-4 transition-all duration-300",
          collapsed ? "w-[80px]" : "w-64"
        )}
      >
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mb-4 flex items-center justify-center rounded bg-accent p-2 text-accent-foreground hover:bg-accent/80 transition"
        >
          {collapsed ? <MenuIcon size={20} /> : <XIcon size={20} />}
        </button>

        <NavigationMenu
          orientation="vertical"
          className="max-w-full justify-start"
        >
          <NavigationMenuList className="flex flex-col gap-2 items-start">
            {menuItems.map(({ label, icon: Icon, action }) => (
              <NavigationMenuItem key={label}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={action}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded hover:bg-accent transition",
                        collapsed && "justify-center px-2"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      {!collapsed && <span>{label}</span>}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right">{label}</TooltipContent>
                </Tooltip>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div style={{ marginTop: "25px", paddingLeft: "20px" }}>
          <h2
            style={{
              fontSize: "24px",
              fontWeight: "700",
              marginBottom: "10px",
            }}
          >
            Filter
          </h2>
          {Object.entries(filters).map(([name, checked]) => (
            <label key={name} style={{ display: "block", marginBottom: "8px" }}>
              <input
                type="checkbox"
                checked={checked}
                style={{ marginRight: "5px" }}
                onChange={(e) => setFilter(name, e.target.checked)}
              />
              <span style={{ textTransform: "capitalize" }}>{name}</span>
            </label>
          ))}
        </div>
      </aside>
    </TooltipProvider>
  );
}
