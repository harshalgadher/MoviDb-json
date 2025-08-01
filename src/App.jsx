import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LogIn from './pages/LogIn'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import AddMovie from './pages/AddMovie'
import MovieList from './components/MovieList'
import 'ckeditor5/ckeditor5.css';
import AllMovies from './components/AllMovies'
import Quill from 'quill'
import { ToastContainer } from 'react-toastify'


const App = () => {

  return (
    <>
      <BrowserRouter>
          <Routes>
            <Route element={<Header />} />
            <Route path='/home' element={<Home />} />
            <Route path='/' element={<LogIn />} />
            <Route path='/movies' element={<About />} />
            <Route path='/addmovie' element={<AddMovie />} />
            <Route path='/movielist' element={<MovieList />} />
            <Route path='/allmovies' element={<AllMovies />} />
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App