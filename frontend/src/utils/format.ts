export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')
export const uid = (p = '') => p + Math.random().toString(36).slice(2, 8)
export const makeCode = () => 'CB-' + Math.random().toString(36).slice(2, 7).toUpperCase()
export const CAMPUS_LOCATIONS = ['Main Gate', 'Boys Hostel Block A', 'Boys Hostel Block B', 'Girls Hostel', 'Central Library Entrance', 'Engineering Block', 'Student Activity Centre', 'Sports Complex']
export const DELIVERY_FEE = 30, PLATFORM_FEE = 5, TAX_RATE = 0.05
