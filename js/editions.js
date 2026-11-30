// Настройки витрины. true возвращает фильтры и названия коллекций на карточках.
export const collectionsEnabled = false;

// Карточка: desc — описание (строка или [RU, EN]), author — подпись автора,
// created — дата создания YYYY-MM-DD. Все три поля необязательны.
export const editions = [
  {id:'walk', collection:'city', square:true, mat:'meadow',
    title:['Атлас прогулки','A Walking Atlas'], author:'Codex', created:'2026-12-01',
    desc:['Шесть заданий, чтобы пройти знакомый квартал другим маршрутом.','Six prompts for taking a new route through a familiar neighbourhood.']},
  {id:'sound', collection:'practice', mat:'rose',
    title:['Дневник шума','A Diary of Noise'], author:'Codex', created:'2026-12-01',
    desc:['Упражнения на слух: найти ритм улицы и записать минуту тишины.','Listening exercises: find a street rhythm and record a minute of silence.']},
  {id:'guide', collection:'studio', mat:'lilac',
    title:['Зин за десять минут','A Zine in Ten Minutes'],
    desc:['Пример из редактора: как сверстать, напечатать и сложить первый зин.','The editor’s sample guide to laying out, printing and folding your first zine.']},
  {id:'windows', collection:'city', square:true, mat:'sky',
    title:['Окна города','City Windows'], author:'Codex', created:'2026-12-01',
    desc:['Прогулка по фасадам в поисках рам, отражений и ритма.','A walk among façades in search of frames, reflections and rhythm.']},
  {id:'line', collection:'practice', square:true, mat:'blush',
    title:['Одна линия','A Single Line'], author:'Codex', created:'2026-12-01',
    desc:['Слепой рисунок, петли и штрихи без отрыва карандаша.','Blind drawing, loops and strokes without lifting the pencil.']},
  {id:'fold', collection:'studio', square:true, mat:'violet',
    title:['Машина сгибов','The Folding Machine'], author:'Codex', created:'2026-12-01',
    desc:['Семь опытов с рельефом одного бумажного листа.','Seven experiments with the relief of a folded sheet.']},
  {id:'shadow', collection:'city', mat:'sand',
    title:['Тень за углом','Shadow Around the Corner'], author:'Codex', created:'2026-12-01',
    desc:['Проследите путь света от утренней чашки до вечернего окна.','Trace the light from a morning cup to an evening window.']},
  {id:'color', collection:'practice', mat:'aqua',
    title:['Охота за цветом','Colour Hunt'], author:'Codex', created:'2026-12-01',
    desc:['Соберите карманную палитру из оттенков своей улицы.','Gather a pocket palette from the colours on your street.']},
  {id:'type', collection:'studio', mat:'peach',
    title:['Азбука пятен','Letters as Shapes'], author:'Codex', created:'2026-12-01',
    desc:['Посмотрите на букву как на пятно, просвет и оттиск.','Look at a letter as a shape, a counter and an impression.']}
];
export function editionFile(id) {
  return id === 'guide' ? 'samples/ru.zine' : 'gallery/' + id + '.zine';
}
