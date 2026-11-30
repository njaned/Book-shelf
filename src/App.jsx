/*
  ROUTE TABLE:
  -----------------------------------------
  Path         | Component
  -----------------------------------------
  /            | Layout (Parent wrapper)
  / (index)    | Home
  /books       | Books
  /books/:id   | BooksDetail
  *            | NotFound
*/
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from "./pages/Home"
import Books from "./pages/Books"
import BooksDetail  from './pages/BooksDetail';
import NotFound from './pages/NotFound';

function App() {
  return(
    <Routes>
      <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="books" element={<Books />} />
      <Route path="books/:id" element={<BooksDetail />} />
      <Route path="*" element={<NotFound />}/>
      </Route>
    </Routes>
  )
}

export default App;