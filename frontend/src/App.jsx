import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Component/common/Header'
import Footer from './Component/common/Footer'
import Home from './Component/pages/Home'
import RootLayout from './Component/common/RootLayout';
import DynamicProduct from './Component/pages/DynamicProduct';
import Register from './Component/pages/Register';
import Login from './Component/pages/Login';
import About from './Component/pages/About';
import Services from './Component/pages/Services';
import Contact from './Component/pages/Contact';
import Products from './Component/pages/Products';
import UserProfile from './Component/pages/UserProfile';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />} >
            <Route path='/' element={<Home />} />
            <Route path='/products/:id' element={<DynamicProduct />} />
            <Route path='/about' element={<About />} />
            <Route path='/services' element={<Services />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/products' element={<Products />} />
            <Route path='/profile' element={<UserProfile/>} />
          </Route>
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
