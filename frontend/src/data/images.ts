// Each dish gets its own photo: a keyword for the dish type + a fixed "lock" number per dish,
// so different dishes show different photos and the photo never changes between visits.
// Photos come from loremflickr.com (Flickr, keyword search). To use your own photos instead,
// put files in frontend/public/images and return '/images/<file>' from imageFor().
// If any photo fails to load, the card shows a plain tile with the dish name.
const RULES: [RegExp, string][] = [
  [/rasmalai/i, 'rasmalai'], [/gulab jamun/i, 'gulab,jamun'], [/kulfi/i, 'kulfi'], [/falooda/i, 'falooda'],
  [/payasam/i, 'payasam'], [/jigarthanda/i, 'milkshake,dessert'], [/basundi/i, 'rabri,dessert'],
  [/pongal/i, 'pongal'], [/puttu/i, 'puttu'], [/idiyappam/i, 'idiyappam'], [/appam/i, 'appam'],
  [/idli/i, 'idli'], [/uttapam/i, 'uttapam'], [/dosa|roast/i, 'dosa'], [/poori/i, 'poori'],
  [/kothu|parotta|chapati/i, 'parotta'], [/curd rice/i, 'curd,rice'], [/lemon rice|tomato rice|coconut rice|tamarind rice|sambar rice/i, 'south,indian,rice'],
  [/meals|thali/i, 'thali'], [/biryani|pulao/i, 'biryani'], [/chicken 65|chicken fry|pepper chicken|lollipop/i, 'fried,chicken'],
  [/fish/i, 'fish,fry'], [/podimas|egg masala/i, 'egg,curry'], [/egg puff|chicken puff|veg puff/i, 'puff,pastry'],
  [/brownie/i, 'brownie'], [/mousse/i, 'chocolate,mousse'], [/cheesecake/i, 'cheesecake'], [/donut/i, 'donut'],
  [/waffle/i, 'waffle'], [/pancake/i, 'pancake'], [/pudding/i, 'caramel,pudding'], [/cake/i, 'cake'],
  [/fruit salad/i, 'fruit,salad'], [/ice cream/i, 'icecream'],
  [/milkshake/i, 'milkshake'], [/rose milk|badam milk/i, 'pink,milk,drink'], [/coffee/i, 'coffee'], [/tea/i, 'tea,chai'],
  [/lime soda/i, 'lime,soda'], [/watermelon/i, 'watermelon,juice'], [/muskmelon/i, 'melon,juice'], [/orange juice/i, 'orange,juice'],
  [/apple juice/i, 'apple,juice'], [/pomegranate/i, 'pomegranate,juice'], [/sugarcane/i, 'sugarcane,juice'], [/coconut water/i, 'coconut,water'],
  [/samosa/i, 'samosa'], [/peri peri|cheese fries|french fries/i, 'fries'], [/club sandwich/i, 'club,sandwich'], [/sandwich/i, 'sandwich'],
  [/burger/i, 'burger'], [/pizza/i, 'pizza'], [/momos/i, 'momos'], [/spring roll/i, 'spring,rolls'], [/garlic bread/i, 'garlic,bread'],
  [/nachos/i, 'nachos'], [/paneer tikka/i, 'paneer,tikka'], [/gobi/i, 'gobi,manchurian'], [/baby corn/i, 'baby,corn'],
  [/paneer butter|palak paneer/i, 'paneer,curry'], [/naan/i, 'naan'], [/roti|kulcha|paratha/i, 'indian,bread'], [/chole bhature/i, 'chole,bhature'],
  [/rajma/i, 'rajma'], [/dal makhani/i, 'dal'], [/punjabi thali/i, 'thali'], [/jeera rice/i, 'jeera,rice'],
]
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
export function imageFor(name: string): string {
  const kw = RULES.find(([re]) => re.test(name))?.[1] ?? name.toLowerCase().replace(/[^a-z ]/g, '').split(' ').join(',')
  return `https://loremflickr.com/600/400/${kw}/all?lock=${hash(name) % 9000}`
}
