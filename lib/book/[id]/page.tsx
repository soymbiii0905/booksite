import { books } from "@/lib/books";
import Image from "next/image";
import { notFound } from "next/navigation";

export default function BookDetails({ params }: { params: { id: string } }) {
  const book = books.find((b) => b.id.toString() === params.id);
  if (!book) return notFound();

  return (
    <div className="container mx-auto px-4 py-16 flex flex-col md:flex-row gap-12">
      <div className="w-full md:w-1/3 relative aspect-[2/3] shadow-2xl rounded-2xl overflow-hidden">
        <Image
          src={book.image}
          alt={book.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1">
        <h1 className="text-4xl font-bold mb-4">{book.title}</h1>
        <p className="text-xl text-gray-600 mb-6">Зохиолч: {book.author}</p>
        <p className="text-gray-700 leading-relaxed">
          Энэ бол {book.title} номын дэлгэрэнгүй хуудас юм.
        </p>
      </div>
    </div>
  );
}
