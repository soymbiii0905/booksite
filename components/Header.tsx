import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        {/* Зүүн тал: Лого буюу Сайтын нэр */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-blue-600">
            НомынСан<span className="text-gray-800">.мн</span>
          </span>
        </Link>

        {/* Голын хэсэг: Үндсэн цэсүүд (Компьютер дээр харагдана) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Нүүр
          </Link>
          <Link
            href="/catalog"
            className="hover:text-blue-600 transition-colors"
          >
            Бүх ном
          </Link>
          <Link
            href="/categories"
            className="hover:text-blue-600 transition-colors"
          >
            Ангилал
          </Link>
          <Link href="/about" className="hover:text-blue-600 transition-colors">
            Бидний тухай
          </Link>
        </nav>

        {/* Баруун тал: Хайлт болон Нэвтрэх товч */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block relative">
            <input
              type="text"
              placeholder="Ном хайх..."
              className="w-48 rounded-full border border-gray-300 bg-gray-50 px-4 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
            Нэвтрэх
          </button>
        </div>
      </div>
    </header>
  );
}
