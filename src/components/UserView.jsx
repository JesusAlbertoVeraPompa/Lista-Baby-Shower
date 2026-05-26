import { useState, useEffect } from 'react';
import { giftService } from '../services/api';

const UserView = () => {
  const [gifts, setGifts] = useState([]);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    fetchGifts();
    const interval = setInterval(fetchGifts, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchGifts = async () => {
    try {
      const data = await giftService.getAllGifts();
      setGifts(data);
    } catch (error) {
      console.error('Error fetching gifts:', error);
    }
  };

  const handleReserve = async (giftId) => {
    if (!userName.trim()) {
      alert('Por favor, ingresa tu nombre antes de reservar.');
      return;
    }

    try {
      await giftService.reserveGift(giftId, userName);
      alert('¡Gracias! Regalo reservado con éxito.');
      fetchGifts();
    } catch (error) {
      alert('Error al reservar. Es posible que alguien más lo haya seleccionado justo ahora.');
    }
  };

  return (
    <div>
      <header>
        <h1>🎁 Lista de Regalos</h1>
        <p className="subtitle">¡Ayúdanos a prepararnos para la llegada de nuestro bebé!</p>
      </header>
      
      <div className="name-input-container">
        <label>Tu Nombre para Reservar:</label>
        <input 
          type="text" 
          placeholder="Escribe tu nombre aquí..." 
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
      </div>

      <div className="gift-grid">
        {gifts.map(gift => (
          <div key={gift.id} className="gift-card">
            <div className="gift-image-wrapper">
              {gift.imageUrl ? (
                <img src={gift.imageUrl} alt={gift.name} className="gift-image" />
              ) : (
                <div style={{ padding: '20px', textAlign: 'center' }}>Sin foto</div>
              )}
            </div>
            
            <div className="gift-content">
              <div>
                <span className={`status-badge ${gift.reservedBy ? 'status-reserved' : 'status-available'}`}>
                  {gift.reservedBy ? 'Reservado' : 'Disponible'}
                </span>
                <h3 className="gift-name">{gift.name}</h3>
                {gift.reservedBy && (
                  <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Por: {gift.reservedBy}</p>
                )}
              </div>
              
              {!gift.reservedBy && (
                <button 
                  className="reserve-btn"
                  onClick={() => handleReserve(gift.id)}
                >
                  Reservar Regalo
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserView;
