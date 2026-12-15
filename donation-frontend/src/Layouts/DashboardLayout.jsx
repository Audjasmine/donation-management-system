import { useState } from "react"
import { Outlet } from "react-router"
import { Menu } from "lucide-react"
import AppSidebar from "../components/AppSidebar"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

function DashboardLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop: fixed sidebar */}
      <AppSidebar className="fixed inset-y-0 left-0 z-30 hidden lg:flex" />

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          {/* Tablet / mobile: same sidebar inside the shadcn Dialog */}
          <Dialog open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
            <DialogTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="-ml-1.5 text-muted-foreground lg:hidden"
                  aria-label="Open navigation"
                />
              }
            >
              <Menu className="size-5" />
            </DialogTrigger>

            <DialogContent
              showCloseButton={false}
              className="top-0 left-0 flex h-dvh w-72 max-w-[85vw] translate-x-0 translate-y-0 gap-0 rounded-none p-0 ring-0 duration-200 sm:max-w-72 data-open:zoom-in-100! data-open:slide-in-from-left data-closed:zoom-out-100! data-closed:slide-out-to-left"
            >
              <DialogTitle className="sr-only">Navigation</DialogTitle>
              <AppSidebar
                className="w-full"
                onNavigate={() => setMobileNavOpen(false)}
              />
            </DialogContent>
          </Dialog>

          <p className="truncate text-sm font-medium text-foreground">
            Donation Management System
          </p>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground sm:inline">
              Admin User
            </span>
            <Avatar>
              <AvatarFallback className="bg-secondary text-xs font-medium text-secondary-foreground">
                AU
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
