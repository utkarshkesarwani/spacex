import { Outlet, Link } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-zinc-900/80 backdrop-blur border-b border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg">
            Atmosly SpaceX Mission Explorer
          </Link>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Powered by SpaceX API
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
      <footer className="mx-auto max-w-6xl px-4 pb-8 text-xs text-zinc-500 dark:text-zinc-400">
        © {new Date().getFullYear()} Atmosly
      </footer>
    </div>
  )
}

export default App
