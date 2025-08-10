import { useRoutes } from 'react-router-dom';
import './App.css';
import { routes } from './data';
import TopBar from './components/TopBar';
import SideBar from './components/SideBar';

export default function App() {
  let routi = useRoutes(routes);

  return (
    <div className="App">
      <TopBar />
      <div className="app-container">
        <SideBar />
        <main className="main-content">
          {routi}  {/* اینجا محتوای صفحه‌های مختلف لود میشن */}
        </main>
      </div>
    </div>
  );
}
