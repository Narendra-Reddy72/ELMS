import { useState } from 'react'
import './App.css'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import Navbar from './components/navbar/navbar'
function App() {
  return (
    <>
      <div>
        <Router>
          <Routes>
            <Route path='' element={<Navbar/>}/>
            <Route path='/signup'element={<SignupPage/>}/>
            <Route path='/login'element={<LoginPage/>}/>
          </Routes>
        </Router>
      </div>
    </>
  )
}

export default App
