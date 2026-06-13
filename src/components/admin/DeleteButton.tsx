"use client"

import { Button } from "@/components/ui/button"

export function DeleteButton({ label = "Delete" }: { label?: string }) {
  return (
    <Button
      type="submit"
      variant="destructive"
      size="sm"
      onClick={(e) => {
        if (!confirm("Delete this?")) e.preventDefault()
      }}
    >
      {label}
    </Button>
  )
}
