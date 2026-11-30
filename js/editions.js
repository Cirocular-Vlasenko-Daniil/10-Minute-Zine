// Настройки витрины. true возвращает фильтры и названия коллекций на карточках.
export const collectionsEnabled = false;

// Карточка: desc — описание (строка или [RU, EN]), author — подпись автора,
// created — дата создания YYYY-MM-DD. Все три поля необязательны.
// back: 'poster' или 'reverse' — полный вид оборота в library/<id>/back.webp.
// Если оборота нет, не указывать back.
export const editions = [
  {id:'guide', back:'poster', collection:'studio', mat:'lilac',
    title:['Зин за 10 минут','A Zine in Ten Minutes'],
    desc:['Пример из редактора: как сверстать, напечатать и сложить первый зин.','The editor’s sample guide to laying out, printing and folding your first zine.']}
];
export function editionFile(id) {
  return id === 'guide' ? 'samples/ru.zine' : 'library/' + id + '.zine';
}
