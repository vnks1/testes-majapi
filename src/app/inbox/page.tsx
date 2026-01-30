import { RecentEmails } from "@/components/RecentEmails";
import { Sidebar } from "@/components/Sidebar";

export default function InboxPage() {
  return (
    <div className="flex h-screen bg-white font-sans text-zinc-900 overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <RecentEmails />
      </main>
    </div>
  );
}
