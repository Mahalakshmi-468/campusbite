export type Diet = 'veg' | 'nonveg'
export interface Restaurant { id: string; name: string; cuisine: string; area: string; eta: string; rating: number; categories: string[] }
export interface FoodItem { id: string; name: string; category: string; price: number; diet: Diet; description: string; restaurantId: string; restaurant: string; rating: number; popularity: number; image: string; wiki?: string }
export interface Member { id: string; name: string; budget: number; items: Record<string, number> }
export interface Group { id: string; name: string; code: string; budget: number; creator: string; members: Member[]; location: string }
export interface Order { id: string; groupName: string; members: Member[]; location: string; subtotal: number; delivery: number; platform: number; tax: number; total: number; placedAt: string }
