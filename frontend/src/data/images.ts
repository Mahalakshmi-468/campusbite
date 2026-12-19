// Image pools by dish keyword. Edit/replace URLs freely: any dish whose image fails to load
// automatically shows a warm placeholder tile (see components/FoodImage.tsx).
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`
export const IMAGE_RULES: { match: RegExp; urls: string[] }[] = [
  { match: /dosa|roast|uttapam|appam/i, urls: [u('photo-1589301760014-d929f3979dbc'), u('photo-1668236543090-82eba5ee5976')] },
  { match: /idli|pongal|puttu|idiyappam/i, urls: [u('photo-1589301760014-d929f3979dbc'), u('photo-1630383249896-424e482df921')] },
  { match: /biryani|pulao|rice|meals|thali/i, urls: [u('photo-1631515243349-e0cb75fb8d3a'), u('photo-1589302168068-964664d93dc0')] },
  { match: /chicken|fish|egg|mutton|pepper|parotta/i, urls: [u('photo-1610057099443-fde8c4d50f91'), u('photo-1599487488170-d11ec9c172f0')] },
  { match: /cake|brownie|mousse|cheesecake|pudding|donut|waffle|pancake/i, urls: [u('photo-1578985545062-69928b1d9587'), u('photo-1606313564200-e75d5e30476c'), u('photo-1565958011703-44f9829ba187')] },
  { match: /ice cream|kulfi|falooda|jigarthanda/i, urls: [u('photo-1551024506-0bccd828d307'), u('photo-1563805042-7684c019e1cb')] },
  { match: /jamun|rasmalai|basundi|payasam/i, urls: [u('photo-1601303516534-bf4b5a7e1f4c'), u('photo-1666190092159-3171cf0fbb12')] },
  { match: /shake|milk/i, urls: [u('photo-1572490122747-3968b75cc699'), u('photo-1553787499-6f9133860278')] },
  { match: /coffee|tea/i, urls: [u('photo-1461023058943-07fcbe16d735'), u('photo-1556679343-c7306c1976bc')] },
  { match: /juice|lime|sugarcane|coconut water|soda/i, urls: [u('photo-1622597467836-f3285f2131b8'), u('photo-1600271886742-f049cd451bba')] },
  { match: /burger/i, urls: [u('photo-1568901346375-23c9450c58cd')] },
  { match: /pizza/i, urls: [u('photo-1513104890138-7c749659a591'), u('photo-1565299624946-b28f40a0ae38')] },
  { match: /fries|nachos|garlic bread/i, urls: [u('photo-1573080496219-bb080dd4f877'), u('photo-1513456852971-30c0b8199d4d')] },
  { match: /momos|spring roll/i, urls: [u('photo-1534422298391-e4f8c172dddb'), u('photo-1625220194771-7ebdea0b70b9')] },
  { match: /sandwich/i, urls: [u('photo-1528735602780-2552fd46c7af')] },
  { match: /samosa|puff|gobi|corn|tikka/i, urls: [u('photo-1601050690597-df0568f70950'), u('photo-1567188040759-fb8a883dc6d8')] },
  { match: /naan|roti|kulcha|paratha|paneer|dal|rajma|chole|palak/i, urls: [u('photo-1585937421612-70a008356fbe'), u('photo-1631452180519-c014fe946bc7')] },
]
export const FALLBACK_POOL = [u('photo-1546069901-ba9599a7e63c'), u('photo-1565299585323-38d6b0865b47')]
