import './App.css';
import { lazy, Suspense } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route, useLocation, useParams, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const Home = lazy(() => import('./components/Pages/Home'));
const CartDataPage = lazy(() => import('./components/Pages/CartDataPage'));
const PagenotFound = lazy(() => import('./components/PagenotFound'));
const CartDetailPage = lazy(() => import('./components/Pages/CartDetailPage'));
const ShopPage = lazy(() => import('./components/Pages/ShopPage'));
const Signup = lazy(() => import('./components/Pages/Signup'));
const Login = lazy(() => import('./components/Pages/Login'));
const Logout = lazy(() => import('./components/Pages/Logout'));
const Furniture = lazy(() => import('./components/MegaMenuClicker.js/Furniture'));
const Laptop = lazy(() => import('./components/MegaMenuClicker.js/Laptop'));
const HandBag = lazy(() => import('./components/MegaMenuClicker.js/HandBag'));
const Headphone = lazy(() => import('./components/MegaMenuClicker.js/Headphone'));
const ContactForm = lazy(() => import('./components/Pages/ContactForm'));
const Checkout = lazy(() => import('./components/Pages/Checkout'));

const CartDetailRedirect = () => {
  const { id } = useParams();
  return <Navigate to={`/cart/${id}`} replace />;
};

function App() {
  const location = useLocation();

  // Function to determine whether to show Navbar and Footer
  const shouldShowNavAndFooter = () => {
    const { pathname } = location;
    return !['/login', '/logout', '/signup'].includes(pathname);
  };

  return (
    <div className='app'>
      {shouldShowNavAndFooter() && <Navbar />}
      <Suspense fallback={<div className="route-loader" aria-label="Loading page"><span /></div>}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<CartDataPage />} />
          <Route path='/cart/:id' element={<CartDetailPage />} />
          <Route path='/cartdatapage' element={<Navigate to="/cart" replace />} />
          <Route path='/cartdatapage/:id' element={<CartDetailRedirect />} />
          <Route path='/shop' element={<ShopPage />} />
          <Route path='/contact' element={<ContactForm />} />
          <Route path='/contact-form' element={<Navigate to="/contact" replace />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/logout' element={<Logout />} />
          <Route path='/category'>
            <Route path='furniture' element={<Furniture />} />
            <Route path='laptop' element={<Laptop />} />
            <Route path='hand-bag' element={<HandBag />} />
            <Route path='headphone' element={<Headphone />} />
          </Route>
          <Route path='/signup' element={<Signup />} />
          <Route path='/login' element={<Login />} />
          <Route path='*' element={<PagenotFound />} />
        </Routes>
      </Suspense>
      {shouldShowNavAndFooter() && <Footer />}
    </div>
  );
}

export default App;
