import { SignedIn, SignedOut, SignIn } from '@clerk/clerk-react';
import { AppLayout } from './pages/AppLayout';
import { ThemeProvider } from './theme/themeProvider';
import { Route, Routes, Navigate } from 'react-router';
import { Overview } from './pages/Overview';
import { Planner } from './pages/Planner Management/Planner';
import { Categories } from './pages/Planner Management/Categories';
import { Transactions } from './pages/Planner Management/Transactions';
import { OwnedPlanners } from './pages/Owned Planners';
import { Settings } from './pages/Settings';



function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      {/* Layout dla zalogowanych użytkowników - z Sidebar */}
      <SignedIn>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Navigate to="/overview" replace />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/planners" element={<OwnedPlanners />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </AppLayout>
      </SignedIn>

      {/* Layout dla niezalogowanych użytkowników - bez Sidebar */}
      <SignedOut>
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="flex items-center justify-between p-4 max-w-6xl mx-auto">
              <h1 className="text-xl font-semibold text-gray-900">Finance Tracker</h1>
            </div>
          </header>

          <main className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4">
            <SignIn />
          </main>
        </div>
      </SignedOut>
    </ThemeProvider>
  );
}

export default App;
