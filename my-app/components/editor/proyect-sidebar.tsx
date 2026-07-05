"use client"

import { FolderOpen, Plus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

interface ProyectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 px-4 py-12 text-center">
      <FolderOpen className="h-8 w-8 text-copy-faint" />
      <p className="text-sm text-copy-muted">{message}</p>
    </div>
  )
}

export function ProyectSidebar({ isOpen, onClose }: ProyectSidebarProps) {
  return (
    <aside
      className={cn(
        "fixed top-14 bottom-0 left-0 z-30 flex w-72 flex-col border-r border-surface-border bg-elevated/95 backdrop-blur transition-transform duration-200 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
      aria-hidden={!isOpen}
    >
      <div className="flex items-center justify-between border-b border-surface-border p-4">
        <h2 className="text-sm font-medium text-copy-primary">Proyects</h2>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <Tabs defaultValue="my-proyects" className="flex flex-1 flex-col overflow-hidden">
        <TabsList className="mx-4 mt-4">
          <TabsTrigger value="my-proyects">My Proyects</TabsTrigger>
          <TabsTrigger value="shared">Shared</TabsTrigger>
        </TabsList>
        <TabsContent value="my-proyects" className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <EmptyState message="No proyects yet." />
          </ScrollArea>
        </TabsContent>
        <TabsContent value="shared" className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <EmptyState message="No shared proyects yet." />
          </ScrollArea>
        </TabsContent>
      </Tabs>

      <div className="border-t border-surface-border p-4">
        <Button className="w-full">
          <Plus className="h-4 w-4" />
          New Proyect
        </Button>
      </div>
    </aside>
  )
}
