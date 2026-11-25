import { Route, Routes } from "react-router-dom";
import "./App.css";
import Banner from "./components/banner";
import Footer from "./components/footer";
import Menu from "./components/menu";
import AboutPage from "./pages/about-page";
import AdminPage from "./pages/admin-page";
import BoardPage from "./pages/board-page";
import HistoryPage from "./pages/history-page";
import HomePage from "./pages/home-page";
import InstitutionalPage from "./pages/institutional-page";
import NewsPage from "./pages/news-page";
import NewsDetailPage from "./pages/individual-news-page";
import StorePage from "./pages/store-page";
import StudentGuidePage from "./pages/student-guide-page";
import ProductPage from "./pages/product-page";
import CartPage from "./pages/cart-page";
import CheckoutPage from "./pages/checkout-page";
import InterestPage from "./pages/interest-page";

function App() {
  return (
    <>
      <Banner />
      <Menu />
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/institutional" element={<InstitutionalPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/produto/:slug" element={<ProductPage />} />
        <Route path="/interesse/:slug" element={<InterestPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/board" element={<BoardPage />} />
        <Route path="/student-guide" element={<StudentGuidePage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/noticias/:slugOrId" element={<NewsDetailPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
