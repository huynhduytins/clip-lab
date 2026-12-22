import { LoginForm } from "@/components/auth/LoginForm";
import { DashboardPage } from "@/pages/DashboardPage";

function App() {
  if (window.location.pathname === "/login") {
    return (
      <main className="min-h-screen bg-[#f7f7f8]">
        <LoginForm />
      </main>
    );
  }

  return <DashboardPage />;
}

export default App;
