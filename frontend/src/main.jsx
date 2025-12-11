import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import App from './App.jsx';
import Succes from './Succes.jsx';
import Fail from './Fail.jsx'
import "./index.css"
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App />}></Route>
      <Route path='/sucess' element={<Succes />}></Route>
      <Route path='/fail' element={<Fail />}></Route>
    </Routes>
  </BrowserRouter>,
)
