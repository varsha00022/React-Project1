
import './App.css'
import Navbar from './Navbar'
import {Route, Routes} from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import TodoApp from './TodoApp'



function App() {
  

  return (
    <>
      <Routes>
        <Route path='/TodoApp' element={<TodoApp/>}/>
        <Route path='/' element={<><h1> Hello React Application</h1><Navbar/><TodoApp/></>}/>
        <Route path='/home' element={<><h1> Hello React Application</h1><Navbar/><Home/></>}/>
        <Route path='/about' element={<><h1> Hello React Application</h1><Navbar/><About/></>}/>
        <Route path='/contact' element={<><h1> Hello React Application</h1><Navbar/><Contact/></>}/>
    </Routes>
        
    </>
  )
}

export default App

