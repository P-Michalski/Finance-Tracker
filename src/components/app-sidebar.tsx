import * as React from "react"
import {
  Calculator,
  CreditCard,
  DollarSign,
  PieChart,
  Settings,
  TrendingUp,
  Wallet,
  Users,
} from "lucide-react"
import { useUser } from '@clerk/clerk-react'

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// Finance Tracker data
const data = {
  teams: [
    {
      name: "Finance Tracker",
      logo: DollarSign,
      plan: "Personal",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: PieChart,
      isActive: true,
      items: [
        {
          title: "Overview",
          url: "#",
        },
        {
          title: "Analytics",
          url: "#",
        },
        {
          title: "Reports",
          url: "#",
        },
      ],
    },
    {
      title: "Planners",
      url: "#",
      icon: Calculator,
      items: [
        {
          title: "All Planners",
          url: "#",
        },
        {
          title: "Create New",
          url: "#",
        },
        {
          title: "Shared",
          url: "#",
        },
      ],
    },
    {
      title: "Transactions",
      url: "#",
      icon: CreditCard,
      items: [
        {
          title: "All Transactions",
          url: "#",
        },
        {
          title: "Income",
          url: "#",
        },
        {
          title: "Expenses",
          url: "#",
        },
        {
          title: "Categories",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings,
      items: [
        {
          title: "Profile",
          url: "#",
        },
        {
          title: "Preferences",
          url: "#",
        },
        {
          title: "Security",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Budget Tracking",
      url: "#",
      icon: TrendingUp,
    },
    {
      name: "Expense Management",
      url: "#",
      icon: Wallet,
    },
    {
      name: "Family Budget",
      url: "#",
      icon: Users,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useUser()

  const userData = {
    name: user?.fullName || "User",
    email: user?.emailAddresses[0]?.emailAddress || "user@example.com",
    avatar: user?.imageUrl || "/avatars/default.jpg",
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}