import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Component/common/Header'
import Footer from './Component/common/Footer'
import Home from './Component/pages/Home'
import RootLayout from './Component/common/RootLayout';
import DynamicProduct from './Component/pages/DynamicProduct';
import Register from './Component/pages/Register';
import Login from './Component/pages/Login';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />} >
            <Route path='/' element={<Home />} />
            <Route path='/products/:id' element={<DynamicProduct />} />
            <Route path='/register' element={<Register/>} />
            <Route path='/login' element={<Login />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
