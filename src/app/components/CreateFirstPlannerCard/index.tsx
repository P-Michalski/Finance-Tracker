import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { selectPlannersError, selectPlannersLoading } from "@/store/selectors/plannersSelectors"
import { createPlannerRequest } from "@/store/slices/plannersSlice"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { DollarSign } from "lucide-react"
import { useSidebar } from "@/components/ui/sidebar"

export const CreateFirstPlannerCard = () => {
    const [plannerName, setPlannerName] = useState("")
    const dispatch = useDispatch()
    const loading = useSelector(selectPlannersLoading)
    const error = useSelector(selectPlannersError)
    const { isMobile } = useSidebar()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!plannerName.trim()) {
      return
    }
    
    dispatch(createPlannerRequest({ name: plannerName.trim() }))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && plannerName.trim()) {
      handleSubmit(e as any)
    }
  }
 return (
  <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <Card className={`w-full ${isMobile ? 'max-w-sm' : 'max-w-md'} shadow-lg border-0 bg-white/80 backdrop-blur-sm`}>
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gray-800 to-gray-900 shadow-lg">
            <DollarSign className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Create Your First Planner
          </CardTitle>
          <CardDescription className="text-gray-600 mt-2">
            Start managing your finances. Create your first planner to add categories and track expenses.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pt-0">
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="planner-name" className="text-sm font-medium text-gray-700">
                  Planner&apos;s Name
                </Label>
                <Input
                  id="planner-name"
                  type="text"
                  placeholder="e.g. Home Budget"
                  value={plannerName}
                  onChange={(e) => setPlannerName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  autoFocus
                  required
                  className="transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-200 p-3 rounded-md flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">⚠️</span>
                  <span>{error}</span>
                </div>
              )}
            </div>
          </form>
        </CardContent>
        
        <CardFooter className="flex-col gap-4 pt-2">
          <Button 
            type="submit" 
            className="w-full h-11 transition-all duration-200"
            onClick={handleSubmit}
            disabled={!plannerName.trim() || loading}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Creating...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <span>Create</span>
              </div>
            )}
          </Button>
          
          <p className="text-center text-sm text-gray-400">
            After creating a planner, you can add categories and start tracking your expenses.
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
