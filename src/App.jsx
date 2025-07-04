import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Navigation from './Components/Navigation'
import SubNavigation from './Components/SubNavigation'
import Eyeglasses from './Pages/Eyeglasses'
import Sunglasses from './Pages/Sunglasses'
import AboutPage from './Pages/AboutPage'
import HomeEyeTest from './Components/HomeEyeTest'
import StoreLocation from './Pages/StoreLocation'
import ProductDetails from './Pages/ProductDetails'
import Cart from './Pages/Cart'
import { CartProvider } from './Pages/CartContext'
import Login from './Pages/Login'
import Signup from './Pages/SignUp'
import Booking from './Components/Booking'
import LearnMore from './Components/LearnMore'
import Product1Details from './Pages/Product1Details'

const App = () => {
  return (
    <>
    <CartProvider>
    <Navigation/>
    <SubNavigation/>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/eyeglasses' element={<Eyeglasses/>}/>
        <Route path='/sun-glasses' element={<Sunglasses/>}/>
        <Route path='/about-page' element={<AboutPage/>}/>
        <Route path='/home-eye-test' element={<HomeEyeTest/>} />
        <Route path='/store-locator' element={<StoreLocation/>}/>
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/booking'element={<Booking/>}/>
        <Route path='/learnmore' element={<LearnMore/>}/>
       <Route path="/product1/:id" element={<Product1Details />} />
    </Routes>
    </CartProvider>
      
    </>
  )
}

export default App
