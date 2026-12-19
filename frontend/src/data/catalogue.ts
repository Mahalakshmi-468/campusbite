import type { FoodItem, Restaurant } from '../types'
import { IMAGE_RULES, FALLBACK_POOL } from './images'

// ALL restaurants, prices and ratings below are SAMPLE / DEMO data. No real partnerships.
export const restaurants: Restaurant[] = [
  { id: 'r1', name: 'Dosa Corner (Demo)', cuisine: 'South Indian tiffin', area: 'Near Main Gate', eta: '20-25 min', rating: 4.5, categories: ['South Indian'] },
  { id: 'r2', name: 'Biryani Junction (Demo)', cuisine: 'Biryani & grills', area: 'Hostel Road', eta: '30-35 min', rating: 4.4, categories: ['Biryani & Non-Veg'] },
  { id: 'r3', name: 'Sweet Tooth Cafe (Demo)', cuisine: 'Cakes & desserts', area: 'Library Lane', eta: '25-30 min', rating: 4.6, categories: ['Desserts'] },
  { id: 'r4', name: 'Shake Shack Campus (Demo)', cuisine: 'Shakes & juices', area: 'Student Centre', eta: '15-20 min', rating: 4.3, categories: ['Beverages'] },
  { id: 'r5', name: 'Snack Stop (Demo)', cuisine: 'Fast food & snacks', area: 'Engineering Block', eta: '15-25 min', rating: 4.2, categories: ['Snacks & Fast Food'] },
  { id: 'r6', name: 'Punjabi Tadka (Demo)', cuisine: 'North Indian', area: 'Sports Complex', eta: '30-40 min', rating: 4.4, categories: ['North Indian'] },
  { id: 'r7', name: 'Amma Mess (Demo)', cuisine: 'Meals & rice varieties', area: 'Girls Hostel Road', eta: '20-30 min', rating: 4.5, categories: ['South Indian'] },
  { id: 'r8', name: 'Midnight Munchies (Demo)', cuisine: 'Desserts, shakes & snacks', area: 'Boys Hostel', eta: '20-30 min', rating: 4.1, categories: ['Desserts', 'Beverages', 'Snacks & Fast Food'] },
]

// Format: Name|price in INR|v (veg) or n (non-veg)
const RAW: Record<string, string> = {
  'South Indian': `Idli|40|v;Mini Idli|55|v;Sambar Idli|60|v;Podi Idli|60|v;Ghee Podi Idli|70|v;Plain Dosa|50|v;Masala Dosa|70|v;Ghee Roast|85|v;Paper Roast|90|v;Mysore Masala Dosa|85|v;Onion Dosa|65|v;Podi Dosa|65|v;Rava Dosa|70|v;Onion Rava Dosa|80|v;Set Dosa|60|v;Kal Dosa|55|v;Paneer Dosa|110|v;Cheese Dosa|100|v;Uttapam|70|v;Onion Uttapam|80|v;Tomato Uttapam|80|v;Pongal|55|v;Ven Pongal|60|v;Sakkarai Pongal|65|v;Poori Masala|65|v;Chapati|20|v;Parotta|25|v;Kothu Parotta|110|v;Coin Parotta|90|v;Bun Parotta|40|v;Appam|45|v;Idiyappam|50|v;Puttu|55|v;Lemon Rice|60|v;Tomato Rice|60|v;Curd Rice|55|v;Coconut Rice|60|v;Tamarind Rice|60|v;Sambar Rice|65|v;Veg Meals|99|v;South Indian Thali|140|v;Mini Meals|80|v`,
  'Biryani & Non-Veg': `Chicken Biryani|160|n;Hyderabadi Chicken Biryani|190|n;Ambur Biryani|180|n;Dindigul Biryani|185|n;Mutton Biryani|260|n;Egg Biryani|120|n;Veg Biryani|110|v;Chicken 65|140|n;Pepper Chicken|160|n;Chicken Fry|150|n;Chicken Lollipop|170|n;Fish Fry|180|n;Egg Podimas|70|n;Egg Masala|90|n`,
  'Desserts': `Rose Milk|50|v;Dream Cake|90|v;Chocolate Dream Cake|110|v;Red Velvet Cake|120|v;Black Forest Cake|100|v;White Forest Cake|100|v;Chocolate Truffle Cake|120|v;Chocolate Brownie|80|v;Brownie with Ice Cream|130|v;Gulab Jamun|60|v;Rasmalai|80|v;Basundi|70|v;Kulfi|60|v;Falooda|110|v;Royal Falooda|150|v;Fruit Salad with Ice Cream|120|v;Vanilla Ice Cream|50|v;Chocolate Ice Cream|55|v;Strawberry Ice Cream|55|v;Butterscotch Ice Cream|60|v;Tender Coconut Ice Cream|70|v;Cheesecake|140|v;Chocolate Donut|70|v;Glazed Donut|60|v;Waffles|110|v;Chocolate Waffles|130|v;Pancakes|100|v;Chocolate Pancakes|120|v;Payasam|60|v;Jigarthanda|90|v;Caramel Pudding|70|v;Chocolate Mousse|90|v`,
  'Beverages': `Chocolate Milkshake|110|v;Oreo Milkshake|130|v;KitKat Milkshake|140|v;Brownie Milkshake|150|v;Strawberry Milkshake|110|v;Vanilla Milkshake|100|v;Butterscotch Milkshake|120|v;Mango Milkshake|120|v;Banana Milkshake|90|v;Badam Milk|70|v;Cold Coffee|90|v;Iced Coffee|100|v;Filter Coffee|30|v;Tea|20|v;Masala Tea|25|v;Lemon Tea|25|v;Fresh Lime Soda|45|v;Watermelon Juice|60|v;Muskmelon Juice|60|v;Orange Juice|70|v;Apple Juice|80|v;Pomegranate Juice|90|v;Sugarcane Juice|40|v;Tender Coconut Water|50|v`,
  'Snacks & Fast Food': `Samosa|20|v;Onion Samosa|25|v;Veg Puff|25|v;Egg Puff|30|n;Chicken Puff|40|n;French Fries|80|v;Peri Peri Fries|100|v;Cheese Fries|120|v;Veg Sandwich|60|v;Grilled Sandwich|80|v;Club Sandwich|120|v;Veg Burger|80|v;Chicken Burger|120|n;Cheese Burger|110|v;Veg Pizza|150|v;Margherita Pizza|140|v;Paneer Pizza|170|v;Chicken Pizza|190|n;Veg Momos|70|v;Chicken Momos|90|n;Fried Momos|100|n;Spring Rolls|90|v;Garlic Bread|90|v;Nachos|110|v;Paneer Tikka|160|v;Gobi 65|100|v;Baby Corn Fry|110|v`,
  'North Indian': `Paneer Butter Masala|170|v;Butter Naan|40|v;Garlic Naan|50|v;Plain Naan|35|v;Roti|15|v;Kulcha|45|v;Chole Bhature|100|v;Rajma Rice|110|v;Dal Makhani|140|v;Palak Paneer|160|v;Aloo Paratha|70|v;Punjabi Thali|180|v;Veg Pulao|110|v;Jeera Rice|80|v`,
}

const BLURB: Record<string, string> = {
  'South Indian': 'Freshly made, served hot with chutney and sambar.',
  'Biryani & Non-Veg': 'Slow-cooked with house masala, student-sized portion.',
  'Desserts': 'A sweet finish, made fresh for sharing.',
  'Beverages': 'Chilled and refreshing, perfect with friends.',
  'Snacks & Fast Food': 'Quick, crispy and made for hostel hangouts.',
  'North Indian': 'Rich, hearty and full of flavour.',
}
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
const pickImage = (name: string) => {
  const rule = IMAGE_RULES.find(r => r.match.test(name))
  const pool = rule ? rule.urls : FALLBACK_POOL
  return pool[hash(name) % pool.length]
}

export const catalogue: FoodItem[] = []
const seen = new Set<string>()
Object.entries(RAW).forEach(([category, line]) => {
  const owners = restaurants.filter(r => r.categories.includes(category))
  line.split(';').forEach((entry, i) => {
    const [name, price, d] = entry.split('|')
    if (seen.has(name)) return
    seen.add(name)
    const r = owners[(i + hash(name)) % owners.length]
    catalogue.push({
      id: 'f' + (catalogue.length + 1), name, category, price: Number(price), diet: d === 'v' ? 'veg' : 'nonveg',
      description: `${name}. ${BLURB[category]}`, restaurantId: r.id, restaurant: r.name,
      rating: +(3.9 + (hash(name) % 10) / 11).toFixed(1), popularity: 50 + (hash(name + 'p') % 50), image: pickImage(name),
    })
  })
})
export const categories = Object.keys(RAW)
export const byId = (id: string) => catalogue.find(f => f.id === id)
