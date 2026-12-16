/** Reading room articles: the light part the header and home page need. Bodies live in articles.tsx. */
export type ArticleMeta = { id: string; title: string; lead: string; minutes: number; color: string; age: string }

export const READING_ID = 'skaitykla'

export const ARTICLE_META: ArticleMeta[] = [
  { id: 'kas-yra-di', title: 'Kas yra dirbtinis intelektas?', lead: 'Kuo DI skiriasi nuo paprastos programos ir kur jį sutinki kasdien.', minutes: 4, color: '#2b4cff', age: '8+' },
  { id: 'kaip-mokosi', title: 'Kaip mokosi neuroninis tinklas', lead: 'Neuronai, svoriai ir klaidos: kas vyksta „DI smegenyse“.', minutes: 6, color: '#ffcc1a', age: '10+' },
  { id: 'trys-budai', title: 'Trys būdai mokytis', lead: 'Su mokytoju, be mokytojo ir iš bandymų – kaip ir žmonės.', minutes: 5, color: '#19c48a', age: '9+' },
  { id: 'pokalbiu-robotai', title: 'Kaip veikia pokalbių robotai', lead: 'Kodėl jie taip gražiai kalba ir kodėl kartais užtikrintai klysta.', minutes: 6, color: '#ff7ab6', age: '10+' },
  { id: 'istorija', title: 'Trumpa DI istorija', lead: 'Nuo Tiuringo klausimo 1950 m. iki šių dienų pokalbių robotų.', minutes: 5, color: '#9b7bff', age: '9+' },
  { id: 'saugiai', title: 'Protingai ir saugiai su DI', lead: 'Šališkumas, privatumas, netikros nuotraukos ir sąžiningas mokymasis.', minutes: 5, color: '#ff4d3d', age: '8+' },
]
