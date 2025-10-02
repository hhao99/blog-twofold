export default function Header() {
  return (
    <header className="w-full border-b bg-white text-center text-sm text-gray-500 py-4">
      <h1 className="text-4xl font-extrabold tracking-tighter">
        Welcome to Twofold Blog
      </h1>
      <nav className="mt-2">
        <a href="/" className="text-blue-500 hover:underline mx-2">
          Home
        </a>
        <a href="/about" className="text-blue-500 hover:underline mx-2">
          About
        </a>
      </nav>
    </header>
  );
}