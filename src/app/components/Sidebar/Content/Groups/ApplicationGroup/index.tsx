import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuSub,
    SidebarMenuSubItem,
} from "@/components/ui/sidebar";

import { SettingsIcon, LayoutDashboardIcon, NotepadText, FolderCog, ChevronRight } from "lucide-react";

import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Link } from "react-router";

const items = [
    {
        title: "Overview",
        url: "/overview",
        icon: LayoutDashboardIcon
    },
    {
        title: "Planner Management",
        icon: NotepadText
    },
    {
        title: "Owned Planners",
        url: "/planners",
        icon: FolderCog
    },
    {
        title: "Settings",
        url: "/settings",
        icon: SettingsIcon
    },
];

const plannerManagementItems = [
    {
        title: "Planner",
        url: "/planner",
    },
    {
        title: "Categories",
        url: "/categories",
    },
    {
        title: "Transactions",
        url: "/transactions",
    }
];

export const AppSidebarApplicationGroup = () => {
    return (
        <SidebarGroup className="!p-1">
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    {items.map((item) => {
                        return item.title === "Planner Management" ? (
                            <Collapsible defaultOpen className="group/collapsible">
                                <SidebarMenuItem key={item.title}>
                                    <CollapsibleTrigger className="w-full" asChild>
                                        <SidebarMenuButton className="group/menu-button overflow-hidden whitespace-nowrap" tooltip={item.title}>
                                            <item.icon className="!size-6" />
                                            <span>{item.title}</span>
                                            <ChevronRight className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            {plannerManagementItems.map((subItem) => (
                                                <SidebarMenuSubItem key={subItem.title}
                                                    className="opacity-0 animate-fade-in-delayed"
                                                >
                                                    <SidebarMenuButton>
                                                        <Link to={subItem.url} className="w-full">
                                                            <span>{subItem.title}</span>
                                                        </Link>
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
                                    <SidebarMenuButton asChild tooltip={item.title}>
                                        <Link to={item.url as string} className="w-full">
                                            <item.icon className="!size-6" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                    })}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );
};