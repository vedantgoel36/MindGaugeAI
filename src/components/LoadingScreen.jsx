export default function LoadingScreen({ label = 'Loading…' }) {
  return (
    <div className="container-x animate-pulse space-y-4 py-16" role="status">
      <span className="sr-only">{label}</span>
      <div className="h-10 w-2/3 rounded-2xl bg-violet-100 dark:bg-white/10" />
      <div className="h-64 rounded-3xl bg-violet-100 dark:bg-white/10" />
      <div className="h-24 rounded-3xl bg-violet-100 dark:bg-white/10" />
    </div>
  )
}
