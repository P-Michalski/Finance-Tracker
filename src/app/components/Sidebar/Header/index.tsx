import {
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    useSidebar,
} from "@/components/ui/sidebar";

import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut
} from "@/components/ui/dropdown-menu";

import { ChevronsUpDown, DollarSign, Plus } from "lucide-react";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectPlannersData, selectPlannersLoading } from "@/store/selectors/plannersSelectors";
import { selectCurrentPlannerData } from "@/store/selectors/currentPlannerSelectors";
import { fetchPlannersRequest } from "@/store/slices/plannersSlice";
import { switchPlannerRequest } from "@/store/slices/currentPlannerSlice";
import { CreatePlannerDialog } from "../../CreatePlannerDialog";



export const AppSidebarHeader = () => {
    const { isMobile } = useSidebar();

    const dispatch = useDispatch(); // ← Dodaj

    // Redux selectors - ← Dodaj jeśli nie ma
    const planners = useSelector(selectPlannersData);
    const currentPlanner = useSelector(selectCurrentPlannerData);
    const loading = useSelector(selectPlannersLoading);

    const [showCreateDialog, setShowCreateDialog] = useState(false);

    // ← Dodaj ten useEffect
    useEffect(() => {
        dispatch(fetchPlannersRequest());
    }, [dispatch]);

    // ← Dodaj ten useEffect dla auto-select
    useEffect(() => {
        if (!currentPlanner && planners.length > 0 && !loading) {
            dispatch(switchPlannerRequest({ plannerId: planners[0].id }));
        }
    }, [currentPlanner, planners, loading, dispatch]);

    const handlePlannerSwitch = (plannerId: string) => {
        dispatch(switchPlannerRequest({ plannerId }));
    };

    const handleCreatePlannerClick = (e: React.MouseEvent) => {
        setShowCreateDialog(true); // ← Otwórz dialog
    };

    return (
        <>
            <SidebarHeader className="p-2 border-b border-sidebar-border">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger className="!w-full">
                                <SidebarMenuButton
                                    size="lg"
                                    className="!p-0 !h-8 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                                >
                                    <div className="flex gap-2 flex-1">
                                        <div className="flex aspect-square size-8 items-center justify-center border rounded-lg">
                                            <DollarSign className="size-4" />
                                        </div>
                                        <div className="grid flex-1 text-left text-sm leading-tight">
                                            <span className="truncate font-medium">{currentPlanner?.name}</span>
                                            <span className="truncate text-xs">Planer</span>
                                        </div>
                                    </div>
                                    <ChevronsUpDown className="!ml-auto" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                                align="start"
                                side={isMobile ? "bottom" : "right"}
                                sideOffset={4}
                            >
                                <DropdownMenuLabel className="text-muted-foreground text-xs">
                                    Planners
                                </DropdownMenuLabel>
                                {planners.map((planner, index) => (
                                    <DropdownMenuItem
                                        key={planner.name}
                                        onClick={() => handlePlannerSwitch(planner.id)}
                                        className="gap-2 p-2"
                                    >
                                        <div className="flex size-6 items-center justify-center rounded-md border">
                                            <DollarSign className="size-3.5 shrink-0" />
                                        </div>
                                        {planner.name}
                                        <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                                    </DropdownMenuItem>
                                ))}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="gap-2 p-2" onClick={handleCreatePlannerClick}>
                                    <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                                        <Plus className="size-4" />
                                    </div>
                                    <div className="text-muted-foreground font-medium">Add Planner</div>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <CreatePlannerDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} />
        </>
    );
};