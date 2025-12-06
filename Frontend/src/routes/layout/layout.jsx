import "./layout.scss";
import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useContext, useEffect } from "react";

function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('globalLoading', { detail: { loading: true } }));

    const timer = setTimeout(() => {
      window.dispatchEvent(new CustomEvent('globalLoading', { detail: { loading: false } }));
    }, 1000);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="layout layout-grid">
      <Sidebar />
      <div className="mainArea">
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function RequireAuth() {
  const { currentUser } = useContext(AuthContext);
  const location = useLocation();

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('globalLoading', { detail: { loading: true } }));

    const timer = setTimeout(() => {
      window.dispatchEvent(new CustomEvent('globalLoading', { detail: { loading: false } }));
    }, 1000);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return !currentUser ? (
    <Navigate to="/login" />
  ) : (
    <div className="layout layout-grid">
      <Sidebar />
      <div className="mainArea">
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export { Layout, RequireAuth };