import Link from "next/link";
// Хэрэв зураг ашиглах бол дараахыг идэвхжүүлнэ
// import Image from "next/image";

export default function HomePage() {
  // Онцлох 4 номын өгөгдөл (Нүүр хуудсанд харуулах)
  const featuredBooks = [
    {
      id: 1,
      title: "Sapiens: Хүн төрөлхтний товч түүх",
      author: "Юваль Ноа Харари",
    },
    { id: 2, title: "Алхимич", author: "Пауло Коэльо" },
    { id: 3, title: "Өглөөний гайхамшиг", author: "Хэл Элрод" },
    { id: 4, title: "Тунгалаг тамир", author: "Ч.Лодойдамба" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION (Хамгийн дээд талын танилцуулга хэсэг) */}
      <section className="relative bg-gradient-to-r from-blue-50 to-indigo-100 py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          {/* Зүүн тал: Текст болон Товч */}
          <div className="flex-1 text-center md:text-left z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Оюун санаагаа <br className="hidden md:block" />
              <span className="text-blue-600">Шилдэг номоор</span> цэнэглэ
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0">
              Монгол болон дэлхийн шилдэг сонгодог, хувь хүний хөгжлийн номуудыг
              нэг дороос уншиж, өөрийгөө нээгээрэй.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Link
                href="/catalog"
                className="px-8 py-3.5 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                Бүх номтой танилцах
              </Link>
              <Link
                href="/about"
                className="px-8 py-3.5 text-base font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-200 rounded-full shadow-sm transition-all"
              >
                Бидний тухай
              </Link>
            </div>
          </div>

          {/* Баруун тал: Чимэглэл зураг */}
          <div className="flex-1 w-full max-w-md relative">
            {/* Гоёмсог номын зураг байрлах хэсэг (Одоогоор дүрсээр орлуулав) */}
            <div className="relative aspect-square bg-white rounded-full shadow-2xl flex items-center justify-center p-8 z-10 border-8 border-indigo-50/50">
              <div className="text-center text-gray-400">
                <span className="text-6xl">📚</span>
                <p className="mt-4 font-medium">Энд гоё номын зураг тавина</p>
              </div>
            </div>
            {/* Ард талын гоё эффекнүүд */}
            <div className="absolute top-10 -right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob"></div>
            <div className="absolute -bottom-8 -left-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob animation-delay-2000"></div>
          </div>
        </div>
      </section>

      {/* 2. ОНЦЛОХ НОМУУД ХЭСЭГ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4">
              Онцлох бүтээлүүд
            </h2>
            <Link
              href="/catalog"
              className="text-blue-600 font-medium hover:underline"
            >
              Бүгдийг үзэх &rarr;
            </Link>
          </div>

          {/* Номын жагсаалт (Grid) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {featuredBooks.map((book) => (
              <div
                key={book.id}
                className="group cursor-pointer flex flex-col items-center transition-transform duration-300 hover:scale-105 hover:-translate-y-2"
              >
                <div className="relative w-full aspect-[2/3] mb-4 shadow-md rounded-lg overflow-hidden group-hover:shadow-2xl transition-shadow duration-300 bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-400">Хавтас</span>
                </div>
                <h3 className="font-bold text-center text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-gray-500 text-sm mt-1">{book.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ДАВУУ ТАЛУУД (Нэмэлт гоё хэсэг) */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-4">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-2">Шуурхай хүргэлт</h3>
              <p className="text-gray-600">
                Таны захиалсан номыг 24 цагийн дотор хүргэнэ.
              </p>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-4">📖</div>
              <h3 className="text-xl font-bold mb-2">Өргөн сонголт</h3>
              <p className="text-gray-600">
                Шилдэг 50+ номоос хүссэнээ сонгоорой.
              </p>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-xl font-bold mb-2">Найдвартай</h3>
              <p className="text-gray-600">
                Оригинал, чанартай хэвлэлтийг баталгаажуулна.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
