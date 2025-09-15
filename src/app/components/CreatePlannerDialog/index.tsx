import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createPlannerRequest } from "@/store/slices/plannersSlice"
import { useDispatch } from "react-redux"
import { useState } from "react"

interface CreatePlannerDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const CreatePlannerDialog = ({ open, onOpenChange }: CreatePlannerDialogProps) => {
  const [plannerName, setPlannerName] = useState("")
  const [budget, setBudget] = useState("")
  const dispatch = useDispatch()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!plannerName.trim()) {
      return
    }

    dispatch(createPlannerRequest({
      name: plannerName.trim(),
      budget: budget ? parseFloat(budget) : null
    }))
    setPlannerName("")
    setBudget("")
    onOpenChange(false)
  }

  const handleCancel = () => {
    setPlannerName("")
    setBudget("")
    onOpenChange(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && plannerName.trim()) {
      handleSubmit(e as any)
    }
  }

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Pozwól tylko na liczby i jedną kropkę
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setBudget(value)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create new planner</DialogTitle>
            <DialogDescription>
              Enter the name for your new planner below. You can always change it later.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-3">
              <Label htmlFor="planner-name">Planner Name</Label>
              <Input
                id="planner-name"
                name="planner-name"
                value={plannerName}
                placeholder="ex: My Planner"
                onChange={(e) => setPlannerName(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="budget">
                Monthly Budget
                <span className="text-sm text-muted-foreground font-normal"> (optional)</span>
              </Label>
              <Input
                id="budget"
                name="budget"
                value={budget}
                placeholder="0.00"
                onChange={handleBudgetChange}
                onKeyDown={handleKeyDown}
                type="text"
              />
            </div>

          </div>
          <DialogFooter>
            <DialogClose>
              <Button
                variant="outline"
                onClick={handleCancel}
                type="button"
              >
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={!plannerName.trim()}>Create</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
