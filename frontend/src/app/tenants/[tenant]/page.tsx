import TaskList from "@/components/tasks/TaskList";
import { use } from "react";

interface TenantPageProps {
  params: Promise<{
    tenant: string;
  }>;
}

export default function TenantDashboard({ params }: TenantPageProps) {
  const { tenant } = use(params);
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 capitalize">
            {tenant}'s Tasks
          </h1>
          <p className="text-gray-600">Manage your personal todo list here.</p>
        </header>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <TaskList />
        </div>
      </div>
    </main>
  );
}
