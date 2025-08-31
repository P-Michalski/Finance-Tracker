import { SidebarContent } from "@/components/ui/sidebar";
import { AppSidebarApplicationGroup } from "./Groups/ApplicationGroup";

export const AppSidebarContent = () => {
    return (
        <SidebarContent>
            <AppSidebarApplicationGroup />
        </SidebarContent>
    );
};
