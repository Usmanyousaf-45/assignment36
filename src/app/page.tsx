export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-extrabold mb-4">👋 Welcome to My Website</h1>
      <p className="text-lg max-w-2xl mb-8">
        یہ ایک simple multi-page website ہے۔ اس میں Home, About اور Contact pages شامل ہیں۔
      </p>
      <div className="flex gap-4">
        <a href="/about" className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-200 transition">
          About
        </a>
        <a href="/contact" className="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-300 transition">
          Contact
        </a>
      </div>
    </main>
  );
}
