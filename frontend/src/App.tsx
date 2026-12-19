import { Routes, Route, Link } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import { Explore, Menu } from './pages/Explore'
import { Restaurants, RestaurantDetail } from './pages/Restaurants'
import { CreateGroup, JoinGroup } from './pages/GroupForms'
import GroupRoom from './pages/GroupRoom'
import Cart from './pages/Cart'
import { Checkout, Success } from './pages/Checkout'
import { HowItWorks, About } from './pages/Info'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="menu" element={<Menu />} />
        <Route path="restaurants" element={<Restaurants />} />
        <Route path="restaurants/:id" element={<RestaurantDetail />} />
        <Route path="group/create" element={<CreateGroup />} />
        <Route path="group/join" element={<JoinGroup />} />
        <Route path="group/:code" element={<GroupRoom />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="success" element={<Success />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<div className="py-24 text-center"><p className="font-display text-3xl font-bold">Page not found</p><Link to="/" className="btn-primary mt-4">Back to home</Link></div>} />
      </Route>
    </Routes>)
}
