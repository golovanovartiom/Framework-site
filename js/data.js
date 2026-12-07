// Все тексты и данные сайта. Меняйте здесь, а не в app.js.
const NB = '\u00a0'; // неразрывный пробел

const SPECS = [
  { value: 480, decimals: 0, unit: 'л.с.',  label: 'Мощность, 353 кВт' },
  { value: 3.5, decimals: 1, unit: 'с',     label: 'Разгон до 100 км/ч (3,3 с с Sport Chrono)' },
  { value: 308, decimals: 0, unit: 'км/ч',  label: 'Максимальная скорость' },
  { value: 530, decimals: 0, unit: 'Н·м',   label: 'Крутящий момент' },
];

const ROWS = [
  ['Двигатель', `3,0${NB}л (2${NB}981${NB}см³), оппозитный 6-цилиндровый с двумя турбинами`],
  ['Коробка', '8-ступенчатая PDK'],
  ['Привод', 'Задний'],
  ['Кузов', 'Купе, 2+2 места'],
  ['Масса (DIN)', `1${NB}540${NB}кг`],
  ['Длина × ширина', `4${NB}542 × 1${NB}852${NB}мм`],
  ['Колёсная база', `2${NB}450${NB}мм`],
  ['Расход (WLTP)', '10,1–10,6 л на 100 км'],
];

const PHOTOS = [
  { src: 'images/side.jpg',    alt: 'Вид сбоку',             wide: true },
  { src: 'images/top.jpg',     alt: 'Вид сверху' },
  { src: 'images/rear.jpg',    alt: 'Вид сзади' },
  { src: 'images/rear3q.jpg',  alt: 'Сзади, три четверти',   wide: true },
  { src: 'images/front3q.jpg', alt: 'Спереди, три четверти' },
  { src: 'images/front.jpg',   alt: 'Вид спереди',           wide: true },
];
