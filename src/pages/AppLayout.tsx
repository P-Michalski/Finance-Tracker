// src/layouts/AppLayout.tsx
import { useDispatch, useSelector } from 'react-redux'
import { Sidebar } from '@/app/components/Sidebar'
import { selectPlannersData, selectPlannersLoading, selectPlannersInitialized } from '@/store/selectors/plannersSelectors'
import { CreateFirstPlannerCard } from '@/app/components/CreateFirstPlannerCard'
import { useEffect, useRef } from 'react'
import { useUser, useSession } from '@clerk/react-router'
import { selectUser } from '@/store/selectors/authSelectors'
import { initializeSupabaseClient, setSession, setUser } from '@/store/slices/authSlice'
import { Toaster } from '@/components/ui/sonner'
import ClickSpark from '@/components/ClickSpark'


interface AppLayoutProps {
    children: React.ReactNode
}

export const AppLayout = ({ children }: AppLayoutProps) => {
    const dispatch = useDispatch()
    const loading = useSelector(selectPlannersLoading)
    const initialized = useSelector(selectPlannersInitialized)
    const hasInitialized = useRef(false)

    // Clerk hooks
    const { user, isLoaded } = useUser()
    const { session } = useSession()

    // Redux selectors
    const reduxUser = useSelector(selectUser)
    const planners = useSelector(selectPlannersData)

    useEffect(() => {
        if (user && user.id !== reduxUser?.id) {
            dispatch(setUser(user))
        }
    }, [user?.id, reduxUser?.id, dispatch])

    useEffect(() => {
        // Inicjalizuj tylko raz gdy mamy session i nie był jeszcze zainicjalizowany
        if (session && isLoaded && !hasInitialized.current) {
            hasInitialized.current = true
            dispatch(setSession(session))
            dispatch(initializeSupabaseClient({ session }))
        }
    }, [session, isLoaded, dispatch])

    // Pokaż loading gdy:
    // - Clerk nie jest załadowany ALBO
    // - Mamy session ale dane nie są jeszcze zainicjalizowane ALBO
    // - Aktualnie ładujemy dane
    if (!isLoaded || (session && !initialized)) {
        return (
            <div className="min-h-screen w-full flex items-center justify-center">
                <div className="text-lg">Loading...</div>
            </div>
        )
    }

    // Nie ma session = nie zalogowany = nie pokazuj nic (niech Clerk redirect)
    if (!session) {
        return null
    }

    // Dane są załadowane - pokaż odpowiedni interfejs
    return planners.length > 0 ? (
        <ClickSpark>
            <Sidebar>
                {children}
                <Toaster />
            </Sidebar>
        </ClickSpark>
    ) : (
        <ClickSpark>
            <CreateFirstPlannerCard />
        </ClickSpark>

    );
}