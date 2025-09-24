import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home from './components/Home'
import Users from "./components/Users"
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App () {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/users" element={<Users />} />
    </Routes>
    <ToastContainer />
    </BrowserRouter>
  )
}
export default App
