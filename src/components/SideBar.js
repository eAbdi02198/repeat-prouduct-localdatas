import React from 'react';
import './SideBar.css';

import HomeIcon from '@mui/icons-material/Home';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SellIcon from '@mui/icons-material/Sell';
import PersonIcon from '@mui/icons-material/Person';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import InventoryIcon from '@mui/icons-material/Inventory';
import ReceiptIcon from '@mui/icons-material/Receipt';
import MailIcon from '@mui/icons-material/Mail';
import FeedbackIcon from '@mui/icons-material/Feedback';
import MessageIcon from '@mui/icons-material/Message';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ReportIcon from '@mui/icons-material/Report';
import { Link } from 'react-router-dom';

export default function SideBar() {
  return (
    <div className='sidebar'>
      <div className="col">
        <h3>Dashboard</h3>
        <ul>
          <li><HomeIcon className="icon" /> <Link to="/" className="sidebar-link">Home</Link></li>
          <li><AnalyticsIcon className="icon" /> <Link to="#" className="sidebar-link">Analyze</Link></li>
          <li><SellIcon className="icon" /> <Link to="#" className="sidebar-link">Sale</Link></li>
        </ul>
      </div>

      <div className="col">
        <h3>Quick Menu</h3>
        <ul>
          <li><PersonIcon className="icon" /> <Link to='/user' className="sidebar-link">User</Link></li>
          <li><PersonAddIcon className="icon" /> <Link to='/newuser' className="sidebar-link">New User</Link></li>
          <li><InventoryIcon className="icon" /> <Link to="/prouduct" className="sidebar-link">Product</Link></li>
          <li><ReceiptIcon className="icon" /> <Link to="#" className="sidebar-link">Transaction</Link></li>
          <li><ReportIcon className="icon" /> <Link to="#" className="sidebar-link">Report</Link></li>
        </ul>
      </div>

      <div className="col">
        <h3>Notification</h3>
        <ul>
          <li><MailIcon className="icon" /> <Link to="#" className="sidebar-link">Mail</Link></li>
          <li><FeedbackIcon className="icon" /> <Link to="#" className="sidebar-link">Feedback</Link></li>
          <li><MessageIcon className="icon" /> <Link to="#" className="sidebar-link">Message</Link></li>
        </ul>
      </div>

      <div className="col">
        <h3>Staff</h3>
        <ul>
          <li><ManageAccountsIcon className="icon" /> <Link to="#" className="sidebar-link">Manage</Link></li>
          <li><AssessmentIcon className="icon" /> <Link to="#" className="sidebar-link">Analyze</Link></li>
          <li><ReportIcon className="icon" /> <Link to="#" className="sidebar-link">Report</Link></li>
        </ul>
      </div>
    </div>
  );
}
