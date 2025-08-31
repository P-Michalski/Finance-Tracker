import {
    Sidebar,
    SidebarContent,
} from "@/components/ui/sidebar";

import { AppSidebarFooter } from "./Footer";
import { AppSidebarHeader } from "./Header";
import { AppSidebarContent } from "./Content";


export const AppSidebar = ({ ...props }: React.ComponentProps<typeof Sidebar>) => {
  return (
      <Sidebar collapsible="icon" {...props}>
        <AppSidebarHeader />
        <AppSidebarContent />
        <AppSidebarFooter />
      </Sidebar>
  )
};