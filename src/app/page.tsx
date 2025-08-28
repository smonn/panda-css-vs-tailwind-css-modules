import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-8 flex flex-col items-center justify-center gap-8">
      <main className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">
          Next.js Styling Performance Comparison
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          Compare rendering performance and development experience between CSS Modules and Panda CSS
        </p>

        <div className="flex gap-6 justify-center flex-col sm:flex-row">
          <Link
            href="/css-modules/dashboard"
            className="rounded-lg border border-solid border-gray-300 dark:border-gray-600 transition-colors flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 font-medium text-base h-12 px-6 min-w-[200px]"
          >
            CSS Modules Demo
          </Link>
          <Link
            href="/panda-css/dashboard"
            className="rounded-lg border border-solid border-gray-300 dark:border-gray-600 transition-colors flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 font-medium text-base h-12 px-6 min-w-[200px]"
          >
            Panda CSS Demo
          </Link>
        </div>

        <div className="mt-12 text-sm text-gray-500 dark:text-gray-400">
          <p>Both demos implement identical functionality using different styling approaches</p>
        </div>
      </main>
    </div>
  );
}
