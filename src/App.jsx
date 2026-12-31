
import { Routes, Route } from 'react-router-dom'
import Header from './components/Headers.jsx'
import Home from './components/HomeSection/Home.jsx'
import Blog from './components/HomeSection/Blogs.jsx'
import Card from './components/HomeSection/CardSection/Card.jsx'
import CardDetails from './components/HomeSection/CardSection/Card_details.jsx'
import About from './components/AboutSection/About.jsx'
import Contact from './components/ContactSection/Contact.jsx'
import Products from "./components/ProductSection/Products.jsx";
import Cart from "./components/ProductSection/Cart.jsx";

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

            <Route
              path="/Contact"
              element={<Contact />} />

          </Routes>
          </div>
        </main>
    </>
  )
  
}

export default App;