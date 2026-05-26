import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserView from './components/UserView';
import AdminView from './components/AdminView';
import './App.css';

function App() {
  return (
    <Router>
      <div className="container">
        <nav className="nav-links">
          <Link to="/">Ver Lista</Link>
          <Link to="/admin">Administrador</Link>
        </nav>

        <Routes>
          <Route path="/" element={<UserView />} />
          <Route path="/admin" element={<AdminView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
