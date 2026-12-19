// Photo strategy (never shows an unrelated photo):
// 1. Your own photo: put frontend/public/images/<dish-slug>.jpg (e.g. payasam.jpg, kal-dosa.jpg). Used first if it exists.
// 2. Otherwise a Wikipedia article photo for that dish (loaded in the browser), only for dishes with a clear article.
// 3. Otherwise a plain tile with the dish name. Better a clean tile than a wrong photo.
export const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const WIKI: [RegExp, string][] = [
  [/payasam/i, 'Payasam'], [/rasmalai/i, 'Rasmalai'], [/gulab jamun/i, 'Gulab_jamun'], [/kulfi/i, 'Kulfi'], [/falooda/i, 'Falooda'],
  [/jigarthanda/i, 'Jigarthanda'], [/basundi/i, 'Basundi'], [/pongal/i, 'Pongal_(dish)'], [/puttu/i, 'Puttu'], [/idiyappam/i, 'Idiyappam'],
  [/appam/i, 'Appam'], [/idli/i, 'Idli'], [/uttapam/i, 'Uttapam'], [/dosa|roast/i, 'Dosa'], [/poori/i, 'Puri_(food)'],
  [/kothu|parotta/i, 'Parotta'], [/chapati|roti/i, 'Roti'], [/curd rice/i, 'Curd_rice'], [/lemon rice/i, 'Lemon_rice'],
  [/meals|thali/i, 'Thali'], [/hyderabadi.*biryani/i, 'Hyderabadi_biryani'], [/biryani/i, 'Biryani'], [/pulao/i, 'Pilaf'],
  [/chicken 65/i, 'Chicken_65'], [/lollipop/i, 'Chicken_lollipop'], [/brownie/i, 'Chocolate_brownie'], [/mousse/i, 'Chocolate_mousse'],
  [/cheesecake/i, 'Cheesecake'], [/donut/i, 'Doughnut'], [/waffle/i, 'Waffle'], [/pancake/i, 'Pancake'], [/pudding/i, 'Crème_caramel'],
  [/red velvet/i, 'Red_velvet_cake'], [/black forest/i, 'Black_Forest_gateau'], [/cake/i, 'Chocolate_cake'], [/ice cream/i, 'Ice_cream'],
  [/milkshake/i, 'Milkshake'], [/filter coffee/i, 'Indian_filter_coffee'], [/coffee/i, 'Iced_coffee'], [/masala tea/i, 'Masala_chai'],
  [/sugarcane/i, 'Sugarcane_juice'], [/coconut water/i, 'Coconut_water'], [/orange juice/i, 'Orange_juice'], [/apple juice/i, 'Apple_juice'],
  [/pomegranate/i, 'Pomegranate_juice'], [/samosa/i, 'Samosa'], [/french fries|peri peri|cheese fries/i, 'French_fries'],
  [/club sandwich/i, 'Club_sandwich'], [/sandwich/i, 'Sandwich'], [/burger/i, 'Hamburger'], [/margherita/i, 'Pizza_Margherita'], [/pizza/i, 'Pizza'],
  [/momos/i, 'Momo_(food)'], [/spring roll/i, 'Spring_roll'], [/garlic bread/i, 'Garlic_bread'], [/nachos/i, 'Nachos'],
  [/paneer tikka/i, 'Paneer_tikka'], [/gobi 65/i, 'Gobi_Manchurian'], [/butter naan|garlic naan|plain naan/i, 'Naan'], [/kulcha/i, 'Kulcha'],
  [/chole bhature/i, 'Chole_bhature'], [/rajma/i, 'Rajma'], [/dal makhani/i, 'Dal_makhani'], [/palak paneer/i, 'Palak_paneer'],
  [/paneer butter/i, 'Paneer_tikka_masala'], [/aloo paratha/i, 'Aloo_paratha'], [/punjabi thali/i, 'Thali'],
]
export const wikiTitleFor = (name: string) => WIKI.find(([re]) => re.test(name))?.[1]
