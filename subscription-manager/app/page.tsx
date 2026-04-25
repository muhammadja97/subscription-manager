import Link from 'next/link'

export default function Home() {
  return (
    <main className="p-10 text-center">
      <h1 className="text-4xl font-bold">Subscription Manager</h1>
      <p className="mt-4 text-gray-600">Track all your subscriptions in one place.</p>
      <div className="mt-6 flex gap-4 justify-center">
        <Link href="/login" className="bg-black text-white px-4 py-2 rounded-xl">Login</Link>
        <Link href="/signup" className="bg-gray-200 px-4 py-2 rounded-xl">Signup</Link>
      </div>
    </main>
  )
}
