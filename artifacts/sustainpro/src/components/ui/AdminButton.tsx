import { Lock } from "lucide-react";

export function AdminButton() {
  return (
    <a
      href="/admin/"
      className="fixed bottom-24 right-6 z-50 bg-gray-900 text-white p-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 hover:bg-primary transition-all duration-300 group flex items-center justify-center border border-gray-800"
      aria-label="Admin Dashboard"
      data-testid="button-admin"
    >
      <Lock className="h-5 w-5" />
      <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-800">
        Admin Console
        <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 border-6 border-transparent border-l-gray-900"></span>
      </span>
    </a>
  );
}
