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
    "id": "preparing",
    "lang": "ru",
    "file": "library/Preparing EP/Preparing....zine",
    "back": "poster",
    "collection": "studio",
    "mat": "rose",
    "title": [
      "Preparing...",
      "Preparing..."
    ],
    "desc": [
      "Как звучат гонки во дворе и что общего у картины «Move» с гитарным риффом? Фрагменты интервью Loudness Blog о записи EP «Preparing...» проекта pixel in space. Музыка — pixel in space, дизайн — Даниил Власенко.",
      "What do street races sound like, and how did a painting called Move inspire a guitar riff? Excerpts from a Loudness Blog interview on the making of the Preparing... EP. Music by pixel in space; design by Daniil Vlasenko."
    ]
  },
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
