import "./assets/css/main.css"; 
import anhlogo from "./assets/images/Ten-truong-do-1000x159.png";
import { Outlet, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaHome, FaFileAlt, FaSignInAlt, FaUser, FaSearch, FaSignOutAlt, FaBars, FaShoppingCart, FaBell, FaComments } from "react-icons/fa";

const Layout = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="layout-wrapper">
      <header className="header">
        {/* Top bar */}
        <div className="header-top">
          <div className="container">
            <div className="header-top-left">
              <span>Kênh Người Bán</span>
              <span>Tải Ứng Dụng</span>
              <span>Kết Nối</span>
            </div>
            <div className="header-top-right">
              <span><FaBell /> Thông Báo</span>
              <span><FaComments /> Hỗ Trợ</span>
              {user ? (
                <>
                  <span className="username"><FaUser /> {user.username}</span>
                  <button onClick={handleLogout} className="logout-btn">Đăng Xuất</button>
                </>
              ) : (
                <Link to="/login" className="login-link"><FaSignInAlt /> Đăng Nhập</Link>
              )}
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="header-main">
          <div className="container">
            {/* Logo */}
            <Link to="/" className="logo">
              <img src={anhlogo} alt="Logo Trường" className="logo-img" />
            </Link>

            <div className="search-section">
              <form className="search-form">
                <div className="search-box">
                  <input 
                    type="text" 
                    placeholder="Tìm sản phẩm, thương hiệu và tên shop..." 
                    className="search-input"
                  />
                  <button type="submit" className="search-button">
                    <FaSearch />
                  </button>
                </div>
              </form>
              <div className="search-suggestions">
                <span>Áo thun</span>
                <span>Quần jean</span>
                <span>Giày sneaker</span>
                <span>Balo</span>
                <span>Đồng hồ</span>
              </div>
            </div>

            {/* Cart & Actions */}
            <div className="header-actions">
              <Link to="/cart" className="cart-btn">
                <FaShoppingCart />
                <span>Giỏ Hàng</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation menu */}
        <nav className="header-nav">
          <div className="container">
            <div className="nav-categories">
              <button className="categories-btn">
                <FaBars />
                <span>DANH MỤC</span>
              </button>
            </div>
            <div className="nav-links">
              <Link to="/">Trang Chủ</Link>
              <Link to="/trang1">EGOV</Link>
              <Link to="/flash-sale">Flash Sale</Link>
              <Link to="/vouchers">Mã Giảm Giá</Link>
              <Link to="/brands">Thương Hiệu</Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Main content - ĐÃ SỬA KÍCH THƯỚC */}
      <main className="main-content">
        <div className="container">
          <div className="content-wrapper">
            {/* Sidebar categories */}
            <aside className="sidebar">
              <h3 className="sidebar-title">DANH MỤC SẢN PHẨM</h3>
              <ul className="sidebar-list">
                <li><Link to="/quan-ao" className="sidebar-link">Quần Áo</Link></li>
                <li><Link to="/giay-dep" className="sidebar-link">Giày Dép</Link></li>
                <li><Link to="/tui-xach" className="sidebar-link">Túi Xách</Link></li>
                <li><Link to="/phu-kien" className="sidebar-link">Phụ Kiện</Link></li>
                <li><Link to="/my-pham" className="sidebar-link">Mỹ Phẩm</Link></li>
                <li><Link to="/do-dien-tu" className="sidebar-link">Điện Tử</Link></li>
                <li><Link to="/admin/dashboard" className="sidebar-link admin-link">Doanh Thu</Link></li>
              </ul>
            </aside>

            {/* Main content area - ĐÃ SỬA LỚN HƠN */}
            <div className="content">
              <Outlet />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>CHĂM SÓC KHÁCH HÀNG</h4>
              <Link to="/help">Trung Tâm Trợ Giúp</Link>
              <Link to="/guide">Hướng Dẫn Mua Hàng</Link>
              <Link to="/payment">Hướng Dẫn Thanh Toán</Link>
            </div>
            <div className="footer-section">
              <h4>VỀ CHÚNG TÔI</h4>
              <Link to="/about">Giới Thiệu</Link>
              <Link to="/contact">Liên Hệ</Link>
              <Link to="/careers">Tuyển Dụng</Link>
            </div>
            <div className="footer-section">
              <h4>THANH TOÁN</h4>
              <div className="payment-methods">
                <span>Ví Điện Tử</span>
                <span>Thẻ Tín Dụng</span>
                <span>COD</span>
              </div>
            </div>
            <div className="footer-section">
              <h4>THEO DÕI CHÚNG TÔI</h4>
              <div className="social-links">
                <span>Facebook</span>
                <span>Instagram</span>
                <span>TikTok</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 HOCHI MINH CITY COLLEGE OF ECONOMICS. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;