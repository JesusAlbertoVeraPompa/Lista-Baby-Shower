import { useState, useEffect } from 'react';
import { giftService } from '../services/api';

const UserView = () => {
  const [gifts, setGifts] = useState([]);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    fetchGifts();
    // Opcional: Polling para actualizar en tiempo real si no usas WebSockets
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
      alert('¡Gracias! Regalo reservado.');
      fetchGifts();
    } catch (error) {
      alert('Error al reservar. Puede que ya haya sido seleccionado.');
    }
  };

  return (
    <div>
      <h1>Lista de Regalos</h1>
      
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <input 
          type="text" 
          placeholder="Ingresa tu nombre para reservar" 
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          style={{ width: '300px', padding: '12px' }}
        />
      </div>

      <div className="gift-grid">
        {gifts.map(gift => (
          <div key={gift.id} className={`gift-card ${gift.reservedBy ? 'reserved' : ''}`}>
            {gift.imageUrl && <img src={gift.imageUrl} alt={gift.name} className="gift-image" />}
            <h3>{gift.name}</h3>
            {gift.reservedBy ? (
              <p><strong>Reservado por {gift.reservedBy}</strong></p>
            ) : (
              <button 
                className="reserve-btn"
                onClick={() => handleReserve(gift.id)}
              >
                Reservar Regalo
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserView;
