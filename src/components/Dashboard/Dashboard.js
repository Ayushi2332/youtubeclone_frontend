import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="side-nav">
        <div className="profile-container">
          <img alt="logo" src={localStorage.getItem('logoUrl')} />
          <h2>{localStorage.getItem('channelname')}</h2>
        </div>

        <div className="menu-container">
          <Link
            to="/dashboard/home"
            className={location.pathname === '/dashboard/home' ? 'active-menu-link' : 'menu-link'}
          ><i class="fa-solid fa-house"></i>
            Home
          </Link>

          <Link
            to="/dashboard/my-videos"
            className={location.pathname === '/dashboard/my-videos' ? 'active-menu-link' : 'menu-link'}
          ><i className="fa-solid fa-video"></i>
            My Videos
          </Link>

          <Link
            to="/dashboard/upload"
            className={location.pathname === '/dashboard/upload' ? 'active-menu-link' : 'menu-link'}
          ><i className="fa-solid fa-upload"></i>
            Upload Video
          </Link>

          <Link to="#" onClick={handleLogout} className="menu-link"><i className="fa-solid fa-right-from-bracket"></i>
            Logout
          </Link>
        </div>
      </div>

      {/* Main content */}
      <div className="content-container">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
