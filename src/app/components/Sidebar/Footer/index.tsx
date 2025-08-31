import {
    SidebarMenu,
    SidebarMenuItem,
    SidebarFooter,
    useSidebar
} from "@/components/ui/sidebar";
import { UserButton, useUser } from "@clerk/clerk-react";
import { useState, useEffect } from "react";


export const AppSidebarFooter = () => {
    const { user, isLoaded, isSignedIn } = useUser();
    const { state } = useSidebar();
    const isCollapsed = state === "collapsed";
    const [showName, setShowName] = useState(!isCollapsed);

    // Opóźnione ukrywanie nazwy po zwinięciu
    useEffect(() => {
        if (isCollapsed) {
            // Ukryj nazwę po 300ms (po zakończeniu animacji zwijania)
            const timer = setTimeout(() => {
                setShowName(false);
            }, 300);
            return () => clearTimeout(timer);
        } else {
            // Pokaż nazwę od razu przy rozwijaniu
            setShowName(true);
        }
    }, [isCollapsed]);

    // Loading state
    if (!isLoaded) return null;

    // Not signed in
    if (!isSignedIn || !user) {
        return null;
    }

    return (
        <SidebarFooter className="p-1 border-t border-sidebar-border">
          <SidebarMenu>
            <SidebarMenuItem>
              <div className="w-full overflow-hidden whitespace-nowrap p-1">
                <UserButton 
                  showName={showName}
                  appearance={{
                    elements: {
                      userButtonTrigger: `
                        group relative flex items-center rounded-lg
                        hover:bg-sidebar-accent active:bg-sidebar-accent/80
                        transition-all duration-300 ease-in-out
                        whitespace-nowrap
                        ${isCollapsed 
                          ? '' 
                          : 'w-full gap-3 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-1 hover:ring-2 hover:ring-blue-200/50 !pr-4'
                        }
                      `,
                      
                      userButtonAvatarBox: `
                        w-8 h-8 flex-shrink-0 order-first
                        transition-all duration-200
                        ${isCollapsed 
                          ? 'ring-2 ring-blue-200/50 group-hover:ring-blue-300/70 group-focus:ring-blue-400 ring-offset-1 rounded-full' 
                          : 'rounded-full'
                        }
                      `,
                      
                      userButtonIdentifier: `
                        flex flex-col min-w-0 overflow-hidden whitespace-nowrap
                        transition-all duration-300 ease-in-out
                        pr-4
                        ${isCollapsed 
                          ? 'opacity-0 w-0 max-w-0' 
                          : 'opacity-100 w-auto max-w-none'
                        }
                      `,
                      
                      userButtonIdentifierText: `
                        text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis
                        transition-colors duration-200
                        group-hover:text-blue-600
                        pr-4
                      `,
                      
                      userButtonPopoverCard: `
                        shadow-xl border border-gray-200 rounded-xl 
                        backdrop-blur-sm bg-white/95
                      `,
                      
                      userButtonPopoverActionButton: `
                        hover:bg-blue-50 text-gray-700 
                        transition-colors duration-150
                        rounded-lg mx-1
                      `,
                    }
                  }}
                />

                {/* I think of adding a Dark Theme toggle here */}
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
    );
};