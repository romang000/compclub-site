import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  Cpu,
  Gamepad2,
  Headphones,
  Keyboard,
  MessageCircle,
  Monitor,
  MousePointer2,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import './styles.css';

const services = [
  { icon: Monitor, title: 'Игровая станция', text: '240 Гц, RTX-видеокарты, механика и кресла с поддержкой спины.', price: 'от 180 ₽/час' },
  { icon: Headphones, title: 'Командная зона', text: 'Буткемп-комнаты для дуо, стак Игроков и турниров до поздней ночи.', price: 'от 1 400 ₽/час' },
  { icon: Gamepad2, title: 'Консольный лаунж', text: 'PS5, большие экраны, файтинги, гонки и вечеринки без лишнего шума.', price: 'от 650 ₽/час' },
];

const tariffs = [
  { name: 'Pulse', hours: '3 часа', price: '490 ₽', accent: 'cyan', perks: ['Будни до 18:00', 'Любое свободное место', 'Бонусный напиток -20%'] },
  { name: 'Overdrive', hours: '6 часов', price: '890 ₽', accent: 'pink', perks: ['Приоритетный ПК', 'Игровой профиль в облаке', 'Снэк-комбо -25%'] },
  { name: 'Night Run', hours: 'Ночь', price: '1 290 ₽', accent: 'gold', perks: ['22:00-08:00', 'Командный Discord-зал', 'Бесплатный чай/кофе'] },
];

const reviews = [
  { name: 'Артем', role: 'Valorant, Immortal', text: 'Мониторы реально быстрые, мышки не убитые, пинг стабильный. Зашел на час, остался до закрытия.', rating: 5 },
  { name: 'Лина', role: 'Стример', text: 'Брала отдельную комнату для трансляции. Свет, звук, интернет - все спокойно держит эфир.', rating: 5 },
  { name: 'Макс', role: 'Капитан CS2-стака', text: 'Удобно собираться командой: места рядом, админы помогают быстро, атмосфера заряжает.', rating: 5 },
];

function App() {
  return (
    <main className="site-shell">
      <section className="hero" id="top">
        <nav className="nav">
          <a className="brand" href="#top" aria-label="Neon Core">
            <Cpu size={24} />
            <span>Neon Core</span>
          </a>
          <div className="nav-links" aria-label="Основная навигация">
            <a href="#services">Услуги</a>
            <a href="#tariffs">Тарифы</a>
            <a href="#reviews">Отзывы</a>
            <a href="#contact">Контакты</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow"><Zap size={16} /> Киберарена нового поколения</p>
          <h1>Компьютерный клуб для тех, кто играет на максимум</h1>
          <p className="hero-text">
            Мощные ПК, приватные комнаты, турниры, консольный лаунж и ночные сессии в атмосфере неонового города.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#contact">Забронировать место</a>
            <a className="ghost-btn" href="#tariffs">Смотреть тарифы</a>
          </div>
        </div>

        <div className="hero-panel" aria-label="Параметры клуба">
          <div><strong>32</strong><span>игровых ПК</span></div>
          <div><strong>240</strong><span>Гц мониторы</span></div>
          <div><strong>24/7</strong><span>по выходным</span></div>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="section-heading">
          <p className="eyebrow"><Sparkles size={16} /> Описание и стоимость услуг</p>
          <h2>Все для игры, стрима и командных тренировок</h2>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, title, text, price }) => (
            <article className="service-card" key={title}>
              <Icon size={30} />
              <h3>{title}</h3>
              <p>{text}</p>
              <span>{price}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section tariffs" id="tariffs">
        <div className="section-heading">
          <p className="eyebrow"><ShieldCheck size={16} /> Тарифы</p>
          <h2>Выбирай темп своей сессии</h2>
        </div>
        <div className="tariff-grid">
          {tariffs.map((tariff) => (
            <article className={`tariff-card ${tariff.accent}`} key={tariff.name}>
              <div>
                <p>{tariff.name}</p>
                <h3>{tariff.hours}</h3>
              </div>
              <strong>{tariff.price}</strong>
              <ul>
                {tariff.perks.map((perk) => <li key={perk}>{perk}</li>)}
              </ul>
              <a href="#contact">Выбрать</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section reviews" id="reviews">
        <div className="section-heading">
          <p className="eyebrow"><MessageCircle size={16} /> Отзывы</p>
          <h2>Игроки возвращаются не просто так</h2>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="stars" aria-label={`${review.rating} из 5`}>
                {Array.from({ length: review.rating }).map((_, index) => <Star fill="currentColor" size={17} key={index} />)}
              </div>
              <p>{review.text}</p>
              <div>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="contact-copy">
          <p className="eyebrow"><Keyboard size={16} /> Обратная связь</p>
          <h2>Забронируй слот или задай вопрос администратору</h2>
          <p>Ответим, подберем тариф, закрепим места рядом и подготовим сетап до вашего прихода.</p>
          <div className="contact-icons" aria-label="Оснащение">
            <span><MousePointer2 size={18} /> Logitech Pro</span>
            <span><Headphones size={18} /> HyperX</span>
            <span><Monitor size={18} /> 240 Гц</span>
          </div>
        </div>
        <form className="contact-form">
          <label>
            Имя
            <input type="text" placeholder="Ваше имя" />
          </label>
          <label>
            Телефон
            <input type="tel" placeholder="+7 (___) ___-__-__" />
          </label>
          <label>
            Сообщение
            <textarea rows={4} placeholder="Например: хочу забронировать 5 ПК на вечер" />
          </label>
          <button type="button"><Send size={18} /> Отправить заявку</button>
        </form>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
