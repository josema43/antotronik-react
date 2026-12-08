import { Nav } from '../Nav/Nav';
import './Header.css';

export const Header = () => {
  return (
    <header className="main-header">
      <div className="header-container">
        <div className="logo">
          <h1>Antotronik</h1>
        </div>
        <Nav />
      </div>
    </header>
  );
};