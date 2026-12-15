import { NavLink } from "react-router"
import {
  LayoutDashboard,
  Users,
  HandCoins,
  Heart,
  HandHeart,
  ChartColumn,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigationItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Donors",
    path: "/donors",
    icon: Users,
  },
  {
    title: "Donations",
    path: "/donations",
    icon: HandCoins,
  },
  {
    title: "Campaigns",
    path: "/campaigns",
    icon: Heart,
  },
  {
    title: "Reports",
    path: "/reports",
    icon: ChartColumn,
  },
]

const settingsItem = {
  title: "Settings",
  path: "/settings",
  icon: Settings,
}

function SidebarLink({ item, onNavigate }) {
  const Icon = item.icon

  return (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
          isActive
            ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-sidebar-primary"
            : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            className={cn(
              "size-4 shrink-0 transition-colors",
              isActive
                ? "text-sidebar-accent-foreground"
                : "text-muted-foreground group-hover:text-sidebar-accent-foreground"
            )}
          />
          <span>{item.title}</span>
        </>
      )}
    </NavLink>
  )
}

/**
 * Application sidebar. Used for both the fixed desktop sidebar and the
 * mobile navigation panel — pass `onNavigate` to run something (e.g. close
 * the mobile panel) after a link is clicked.
 */
function AppSidebar({ className, onNavigate }) {
  return (
    <aside
      className={cn(
        "flex h-full w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
        className
      )}
    >
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-sidebar-border px-5">
        <div className="flex size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
          <HandHeart className="size-4" />
        </div>
        <span className="text-sm font-semibold tracking-tight text-sidebar-accent-foreground">
          Donation Manager
        </span>
      </div>

      <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-5">
        <p className="px-3 pb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Menu
        </p>
        <ul className="space-y-0.5">
          {navigationItems.map((item) => (
            <li key={item.path}>
              <SidebarLink item={item} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-sidebar-border p-3">
        <SidebarLink item={settingsItem} onNavigate={onNavigate} />
      </div>
    </aside>
  )
}

export default AppSidebar
