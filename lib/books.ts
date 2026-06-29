export interface Book {
  id: number;
  title: string;
  author: string;
  image: string;
  category: "mongol" | "classic" | "development" | "other";
}

export const books: Book[] = [
  {
    id: 1,
    title: "Монголын нууц товчоо",
    author: "Түүхэн судар",
    image: "/books/1.jpg",
    category: "mongol",
  },
  {
    id: 2,
    title: "Тунгалаг тамир",
    author: "Ч.Лодойдамба",
    image: "/books/2.jpg",
    category: "mongol",
  },
  {
    id: 21,
    title: "Зуун жилийн ганцаардал",
    author: "Г.Г.Маркес",
    image: "/books/21.jpg",
    category: "classic",
  },
  {
    id: 22,
    title: "Гэм зэм",
    author: "Ф.Достоевский",
    image: "/books/22.jpg",
    category: "classic",
  },
  {
    id: 46,
    title: "Баян аав, ядуу аав",
    author: "Р.Кийосаки",
    image: "/books/46.jpg",
    category: "development",
  },
  {
    id: 47,
    title: "Хэрхэн найз нөхөдтэй болох",
    author: "Д.Карнеги",
    image: "/books/47.jpg",
    category: "development",
  },
  {
    id: 50,
    title: "Нууц",
    author: "Ронда Берн",
    image: "/books/50.jpg",
    category: "development",
  },
  // Та энд үлдсэн номнуудаа яг энэ загвараар нэмээд 50 хүргээрэй
];
