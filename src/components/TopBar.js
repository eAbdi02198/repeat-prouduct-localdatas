import React from 'react';
import './TopBar.css';
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";
import LanguageIcon from "@mui/icons-material/Language";

export default function TopBar() {
  return (
    <div className='topbar'>
      <div className="logo-topbar">sabzlearn ❤</div>
      
      <div className="logo-topbar-icons">
        <div className="icon-badge">
          <LanguageIcon />
        </div>

        <div className="icon-badge">
          <SettingsIcon />
          <span>2</span>
        </div>

        <div className="icon-badge">
          <NotificationsIcon />
          <span>2</span>
        </div>

        <img src="./images/unnamed.jpg" alt="profile" />
      </div>
    </div>
  );
}
