import { Sidebar } from "@/components/Sidebar";
import { Dashboard } from "@/components/Dashboard";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-white font-sans text-zinc-900">
      <Sidebar />
      <main className="flex-1 relative">
        <Dashboard />
      </main>
    </div>
  );
}
