import './App.css'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import Navbar from './components/navbar/Navbar'
import BookList from './features/books/BookList'
import BookForm from './features/books/BookForm'
function App() {
  return (
    <>
      <div>
        <Router>
          <Routes>
            <Route path='' element={<Navbar/>}/>
            <Route path='/signup'element={<SignupPage/>}/>
            <Route path='/login'element={<LoginPage/>}/>
             <Route path='/books'element={<BookList/>}/>
             <Route path='/book'element={<BookForm/>}/>
          </Routes>
        </Router>
      </div>
    </>
  )
}

export default App
