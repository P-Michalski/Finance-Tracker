import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuSub,
    SidebarMenuSubItem
} from "@/components/ui/sidebar";

import { SettingsIcon, LayoutDashboardIcon, NotepadText, FolderCog, ChevronRight } from "lucide-react";

import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";

const items = [
    {
        title: "Overview",
        url: "/app/overview",
        icon: LayoutDashboardIcon
    },
    {
        title: "Planner Management",
        icon: NotepadText
    },
    {
        title: "Owned Planners",
        url: "/app/planners",
        icon: FolderCog
    },
    {
        title: "Settings",
        url: "/app/settings",
        icon: SettingsIcon
    },
];

const plannerManagementItems = [
    {
        title: "Planner",
        url: "/app/planner",
    },
    {
        title: "Categories",
        url: "/app/planner/categories",
    },
    {
        title: "Transactions",
        url: "/app/planner/transactions",
    }
];

export const AppSidebarApplicationGroup = () => {
    return (
        <SidebarGroup className="!p-1">
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                return item.title === "Planner Management" ?  (
                    <Collapsible defaultOpen className="group/collapsible">
                        <SidebarMenuItem key={item.title}>
                        <CollapsibleTrigger className="w-full">
                            <SidebarMenuButton className="group/menu-button">
                                <item.icon className="!size-6"/>
                                <span>{item.title}</span>
                                <ChevronRight className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                            </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <SidebarMenuSub>
                            {plannerManagementItems.map((subItem) => (
                                <SidebarMenuSubItem key={subItem.title}>
                                    <SidebarMenuButton>
                                        <a href={subItem.url} className="w-full">
                                            <span>{subItem.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuSubItem>
                            ))}
                            </SidebarMenuSub>
                        </CollapsibleContent>
                        </SidebarMenuItem>
                    </Collapsible>
                ) 
                :
                 (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <a href={item.url} className="">
                      <item.icon className="!size-6"/>
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
    );
};