import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Add1 from './component/Add1'
import Topbar from './component/Topbar'
import Home from './component/Home'
import { Route, Routes } from 'react-router-dom'
import Edit from './component/Edit'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <Add1/> */}
    <Topbar/>
  {/* <Home/> */}
<Routes>
  <Route path='/'element={<Home/>}/>
  <Route path ='/add'element={<Add1/>}/>
  <Route path='/edit/:id' element={<Edit/>}/>
  </Routes>



    </>
  )
}

export default App
