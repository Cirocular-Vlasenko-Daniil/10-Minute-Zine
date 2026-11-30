// Catalog metadata is bilingual; these editions are printed in Russian.
export const editions = [
  {id:'walk', collection:'city', square:true, mat:'meadow', title:['Атлас прогулки','A Walking Atlas'], desc:['Шесть заданий, чтобы пройти знакомый квартал другим маршрутом.','Six prompts for taking a new route through a familiar neighbourhood.']},
  {id:'sound', collection:'practice', mat:'rose', title:['Дневник шума','A Diary of Noise'], desc:['Упражнения на слух: найти ритм улицы и записать минуту тишины.','Listening exercises: find a street rhythm and record a minute of silence.']},
  {id:'guide', collection:'studio', mat:'lilac', title:['Зин за десять минут','A Zine in Ten Minutes'], desc:['Пример из редактора: как сверстать, напечатать и сложить первый зин.','The editor’s sample guide to laying out, printing and folding your first zine.']},
  {id:'windows', collection:'city', square:true, mat:'sky', title:['Окна города','City Windows'], desc:['Прогулка по фасадам в поисках рам, отражений и ритма.','A walk among façades in search of frames, reflections and rhythm.']},
  {id:'line', collection:'practice', square:true, mat:'blush', title:['Одна линия','A Single Line'], desc:['Слепой рисунок, петли и штрихи без отрыва карандаша.','Blind drawing, loops and strokes without lifting the pencil.']},
  {id:'fold', collection:'studio', square:true, mat:'violet', title:['Машина сгибов','The Folding Machine'], desc:['Семь опытов с рельефом одного бумажного листа.','Seven experiments with the relief of a folded sheet.']},
  {id:'shadow', collection:'city', mat:'sand', title:['Тень за углом','Shadow Around the Corner'], desc:['Проследите путь света от утренней чашки до вечернего окна.','Trace the light from a morning cup to an evening window.']},
  {id:'color', collection:'practice', mat:'aqua', title:['Охота за цветом','Colour Hunt'], desc:['Соберите карманную палитру из оттенков своей улицы.','Gather a pocket palette from the colours on your street.']},
  {id:'type', collection:'studio', mat:'peach', title:['Азбука пятен','Letters as Shapes'], desc:['Посмотрите на букву как на пятно, просвет и оттиск.','Look at a letter as a shape, a counter and an impression.']}
];
export function editionFile(id) {
  return id === 'guide' ? 'samples/ru.zine' : 'gallery/' + id + '.zine';
}
