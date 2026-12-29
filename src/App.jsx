
import { Routes, Route } from 'react-router-dom'
import Header from './components/Headers.jsx'
import Home from './components/Home.jsx'
import Card from './components/Card.jsx'
import Blog from './components/Blogs.jsx'
import About from './components/Section/About.jsx'
import CardDetails from './components/Card_details'
import Products from "./components/Products.jsx";
import Cart from "./components/Cart.jsx";

const App = () => {

  return (
    <>
        <Header />
        <main>
          <div className="container mx-auto px-4 py-8">
          <Routes>

            <Route
              path="/"
              element={
                <>
                  <Home />
                  <Card />
                  <Blog />
                </>
              }
            />

            <Route
              path="/products"
              element={<Products />}
            />

            {/* <Route
              path="/card/:id"
              element={<CardDetails />}
            /> */}

            <Route 
              path="/card/:heading" 
              element={<CardDetails />} />

            <Route
              path="/cart"
              element={<Cart />} />

            <Route
              path="/About"
              element={<About />} />

          </Routes>
          </div>
        </main>
    </>
  )
  
}

export default App;