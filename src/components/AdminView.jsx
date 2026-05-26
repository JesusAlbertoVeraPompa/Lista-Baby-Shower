import { useState, useEffect } from 'react';
import { giftService } from '../services/api';

const AdminView = () => {
  const [gifts, setGifts] = useState([]);
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchGifts();
  }, []);

  const fetchGifts = async () => {
    try {
      const data = await giftService.getAllGifts();
      setGifts(data);
    } catch (error) {
      console.error('Error fetching gifts:', error);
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

  return (
    <div>
      <h1>Panel de Administrador</h1>
      
      <form onSubmit={handleSubmit} className="admin-form">
        <h2>Agregar Nuevo Regalo</h2>
        <input 
          type="text" 
          placeholder="Nombre del regalo" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <input 
          type="file" 
          accept="image/*" 
          onChange={(e) => setImage(e.target.files[0])} 
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Agregando...' : 'Agregar Regalo'}
        </button>
      </form>

      <div className="gift-grid">
        {gifts.map(gift => (
          <div key={gift.id} className="gift-card">
            {gift.image_url && <img src={gift.image_url} alt={gift.name} className="gift-image" />}
            <h3>{gift.name}</h3>
            <p>{gift.reserved_by ? `Reservado por: ${gift.reserved_by}` : 'Disponible'}</p>
            <button onClick={() => handleDelete(gift.id)} style={{backgroundColor: '#ff5252', color: 'white'}}>
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminView;
