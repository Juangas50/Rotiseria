import { useState } from 'react';
import { Header } from '../components/Header';
import { useCart, useCartTotal, useCartDispatch } from '../context/CartContext';
import './CheckoutScreen.css';

export function CheckoutScreen({ onNavigate, onOrderComplete }) {
  const cart = useCart();
  const { total } = useCartTotal();
  const dispatch = useCartDispatch();
  const [delivery, setDelivery] = useState('retiro');
  const [payment, setPayment] = useState('efectivo');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [time, setTime] = useState('12:30');

  function handleConfirm(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    if (delivery === 'delivery' && !address.trim()) return;

    const order = {
      number: Math.floor(1000 + Math.random() * 9000),
      items: [...cart],
      total,
      delivery,
      payment,
      name: name.trim(),
      phone: phone.trim(),
      address: delivery === 'delivery' ? address.trim() : null,
      time,
    };
    dispatch({ type: 'clear' });
    onOrderComplete(order);
  }

  return (
    <div className="screen">
      <Header title="Checkout" onBack={() => onNavigate('cart')} />

      <form className="screen-content" onSubmit={handleConfirm}>
        <div className="form-group">
          <label className="form-label">Nombre completo *</label>
          <input
            type="text"
            className="form-input"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Teléfono *</label>
          <input
            type="tel"
            className="form-input"
            placeholder="+54 9 3815 123456"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">¿Cómo recibís? *</label>
          <div className="radio-group">
            <label
              className={`radio-option ${delivery === 'retiro' ? 'radio-option--selected' : ''}`}
            >
              <input
                type="radio"
                name="delivery"
                value="retiro"
                checked={delivery === 'retiro'}
                onChange={() => setDelivery('retiro')}
              />
              Retiro
            </label>
            <label
              className={`radio-option ${delivery === 'delivery' ? 'radio-option--selected' : ''}`}
            >
              <input
                type="radio"
                name="delivery"
                value="delivery"
                checked={delivery === 'delivery'}
                onChange={() => setDelivery('delivery')}
              />
              Delivery
            </label>
          </div>
        </div>

        {delivery === 'retiro' ? (
          <div className="form-group">
            <label className="form-label">Horario de retiro *</label>
            <select
              className="form-input"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            >
              <option value="12:30">12:30</option>
              <option value="12:45">12:45</option>
              <option value="13:00">13:00</option>
              <option value="13:15">13:15</option>
              <option value="13:30">13:30</option>
            </select>
          </div>
        ) : (
          <div className="form-group">
            <label className="form-label">Dirección de entrega *</label>
            <input
              type="text"
              className="form-input"
              placeholder="Av. Principal 123, Luque"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required={delivery === 'delivery'}
            />
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Método de pago *</label>
          <div className="radio-group radio-group--vertical">
            <label
              className={`radio-option ${payment === 'mercadopago' ? 'radio-option--selected' : ''}`}
            >
              <input
                type="radio"
                name="payment"
                value="mercadopago"
                checked={payment === 'mercadopago'}
                onChange={() => setPayment('mercadopago')}
              />
              💳 Mercado Pago (online)
            </label>
            <label
              className={`radio-option ${payment === 'efectivo' ? 'radio-option--selected' : ''}`}
            >
              <input
                type="radio"
                name="payment"
                value="efectivo"
                checked={payment === 'efectivo'}
                onChange={() => setPayment('efectivo')}
              />
              💵 Efectivo (al {delivery === 'retiro' ? 'retirar' : 'recibir'})
            </label>
          </div>
        </div>

        <div className="checkout-footer">
          <button type="submit" className="btn-primary">
            Confirmar pedido
          </button>
        </div>
      </form>
    </div>
  );
}
