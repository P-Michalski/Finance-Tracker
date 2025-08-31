import { SignedIn, SignedOut, SignIn } from '@clerk/clerk-react';
import { PlannerTest } from './PlannerTestRedux';
import { Sidebar } from './app/components/Sidebar';


function App() {
  return (
    <>
      {/* Layout dla zalogowanych użytkowników - z Sidebar */}
      <SignedIn>
        <Sidebar>
            <PlannerTest />
        </Sidebar>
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
    </>
  );
}

export default App;
