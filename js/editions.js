// Настройки витрины. true возвращает фильтры и названия коллекций на карточках.
export const collectionsEnabled = false;

// Карточка: desc — описание (строка или [RU, EN]), author — подпись автора,
// created — дата создания YYYY-MM-DD. Все три поля необязательны.
// back: 'poster' или 'reverse' — полный вид оборота в library/<id>/back.webp.
// Если оборота нет, не указывать back.
// Записи в формате JSON: их также читает генератор постоянных страниц.
// lang — язык оригинала; file нужен, если .zine лежит не в library/<id>.zine.
export const editions = [
  {
    "id": "guide",
    "lang": "ru",
    "file": "samples/ru.zine",
    "back": "poster",
    "collection": "studio",
    "mat": "lilac",
    "title": [
      "Зин за 10 минут",
      "A Zine in Ten Minutes"
    ],
    "desc": [
      "Пример из редактора: как сверстать, напечатать и сложить первый зин.",
      "The editor’s sample guide to laying out, printing and folding your first zine."
    ]
  }
];
export function editionFile(id) {
  return editions.find(edition => edition.id === id)?.file || 'library/' + id + '.zine';
}
