import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-24 text-center">
      <h1 className="text-6xl font-extrabold text-blue-600 mb-6">
        Your Personal Workspace, Simplified.
      </h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl">
        The only todo app that gives every user their own dedicated subdomain.
        Secure, isolated, and incredibly fast.
      </p>
      <div className="flex space-x-4">
        <Link
          href="/register"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          Get Started for Free
        </Link>
      </div>
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl">
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-2">Dedicated Subdomains</h3>
          <p className="text-gray-500">Your workspace lives at yourname.todoapp.test</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-2">Strict Isolation</h3>
          <p className="text-gray-500">Your data is never shared or leaked to other tenants.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-2">Modern Stack</h3>
          <p className="text-gray-500">Built with Next.js 14, Tailwind CSS, and Django.</p>
        </div>
      </div>
    </main>
  );
}
