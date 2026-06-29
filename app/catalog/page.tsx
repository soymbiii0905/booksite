"use client"; // Шүүлтүүр хийхэд энэ заавал байх ёстой

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { books } from "@/lib/books";

export default function CatalogPage() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");

  // Ангилал сонгогдсон бол шүүнэ, үгүй бол бүх номыг харуулна
  const filteredBooks = category
    ? books.filter((book) => book.category === category)
    : books;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-center mb-12">
        {category
          ? `Ангилал: ${category.toUpperCase()}`
          : "Бүх ном (Шилдэг 50)"}
      </h1>

      {/* Шүүлтүүрийн линкүүд */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        <Link
          href="/catalog"
          className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300"
        >
          Бүгд
        </Link>
        <Link
          href="/catalog?category=mongol"
          className="px-4 py-2 bg-blue-100 rounded-full hover:bg-blue-200"
        >
          Монгол
        </Link>
        <Link
          href="/catalog?category=classic"
          className="px-4 py-2 bg-blue-100 rounded-full hover:bg-blue-200"
        >
          Сонгодог
        </Link>
        <Link
          href="/catalog?category=development"
          className="px-4 py-2 bg-blue-100 rounded-full hover:bg-blue-200"
        >
          Хөгжил
        </Link>
      </div>

      {/* Номнуудын жагсаалт */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {filteredBooks.map((book) => (
          <Link href={`/book/${book.id}`} key={book.id}>
            <div className="group cursor-pointer bg-white p-4 rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border">
              <div className="relative w-full aspect-[2/3] mb-4 overflow-hidden rounded-lg bg-gray-200">
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="font-semibold text-sm line-clamp-2">
                {book.title}
              </h3>
              <p className="text-gray-500 text-xs mt-1">{book.author}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
