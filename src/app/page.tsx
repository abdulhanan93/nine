export default function HomePage() {
  return (
    <div>
      <h2 className="text-2x1 font-bold mb-4">Welcome to Our Restaurant</h2>
      <p className="mb-4">enjoy here with your faimly and friend.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <img src="/front.jfif" alt="Food 1" className="rounded shadow" />
        <img src="/inside.jfif" alt="Food 2" className="rounded shadow" />
      </div>
    </div>
  )
}
