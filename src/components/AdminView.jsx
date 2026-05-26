import { useState, useEffect } from 'react';
import { giftService } from '../services/api';

const AdminView = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [gifts, setGifts] = useState([]);
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchGifts();
    }
  }, [isAuthenticated]);

  const fetchGifts = async () => {
    try {
      const data = await giftService.getAllGifts();
      setGifts(data);
    } catch (error) {
      console.error('Error fetching gifts:', error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await giftService.login(username, password);
      setIsAuthenticated(true);
    } catch (error) {
      alert('Usuario o contraseña incorrectos');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData();
    formData.append('name', name);
    if (image) formData.append('image', image);

    try {
      await giftService.addGift(formData);
      setName('');
      setImage(null);
      fetchGifts();
      alert('Regalo agregado con éxito');
    } catch (error) {
      alert('Error al agregar regalo');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este regalo?')) {
      try {
        await giftService.deleteGift(id);
        fetchGifts();
      } catch (error) {
        alert('Error al eliminar');
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '100px' }}>
        <form onSubmit={handleLogin} className="admin-form">
          <h2>Acceso Administrativo</h2>
          <div className="form-group">
            <input 
              type="text" 
              placeholder="Usuario" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <input 
              type="password" 
              placeholder="Contraseña" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="reserve-btn">Entrar</button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <header>
        <h1>Panel de Administración</h1>
        <button onClick={() => setIsAuthenticated(false)} style={{ background: '#64748b', color: 'white', border: 'none', padding: '5px 15px', borderRadius: '5px', cursor: 'pointer' }}>Cerrar Sesión</button>
      </header>
      
      <form onSubmit={handleSubmit} className="admin-form">
        <h3>Agregar Nuevo Regalo</h3>
        <div className="form-group">
          <label>Nombre del Regalo:</label>
          <input 
            type="text" 
            placeholder="Ej: Cochecito, Pañales..." 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Imagen del Regalo:</label>
          <input 
            type="file" 
            accept="image/*" 
            onChange={(e) => setImage(e.target.files[0])} 
          />
        </div>
        <button type="submit" className="reserve-btn" disabled={loading}>
          {loading ? 'Subiendo...' : 'Agregar a la Lista'}
        </button>
      </form>

      <div className="gift-grid">
        {gifts.map(gift => (
          <div key={gift.id} className="gift-card">
            <div className="gift-image-wrapper">
              {gift.imageUrl && <img src={gift.imageUrl} alt={gift.name} className="gift-image" />}
            </div>
            <div className="gift-content">
              <h3 className="gift-name">{gift.name}</h3>
              <p style={{ color: '#64748b' }}>{gift.reservedBy ? `Reservado por: ${gift.reservedBy}` : 'Disponible'}</p>
              <button 
                onClick={() => handleDelete(gift.id)} 
                style={{backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700'}}
              >
                Eliminar Regalo
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminView;
