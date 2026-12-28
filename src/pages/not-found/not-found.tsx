import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {AppRoute} from '../../const.ts';
import Header from '../../components/header/header.tsx';
import './not-found.css';

type CardInteractionState = {
  mouseX: number;
  mouseY: number;
  rotateX: number;
  rotateY: number;
  isHovered: boolean;
};

const CardTiltConfig = {
  MaxDegree: 8,
  PerspectivePx: 1000,
} as const;

const INITIAL_INTERACTION_STATE: CardInteractionState = {
  mouseX: 0,
  mouseY: 0,
  rotateX: 0,
  rotateY: 0,
  isHovered: false,
};

function NotFound() {
  const cardRef = useRef<HTMLDivElement>(null);


  const cardRectRef = useRef<DOMRect | null>(null);
  const frameIdRef = useRef<number | null>(null);

  const [interaction, setInteraction] = useState<CardInteractionState>(INITIAL_INTERACTION_STATE);

  useEffect(() => () => {
    if (frameIdRef.current !== null) {
      cancelAnimationFrame(frameIdRef.current);
    }
  }, []);

  const handleCardMouseEnter = () => {
    if (cardRef.current) {
      cardRectRef.current = cardRef.current.getBoundingClientRect();
    }
  };

  const handleCardMouseMove = (evt: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRectRef.current && cardRef.current) {
      cardRectRef.current = cardRef.current.getBoundingClientRect();
    }

    const rect = cardRectRef.current;
    if (!rect) {
      return;
    }

    const clientX = evt.clientX;
    const clientY = evt.clientY;

    if (frameIdRef.current !== null) {
      cancelAnimationFrame(frameIdRef.current);
    }

    frameIdRef.current = requestAnimationFrame(() => {
      const relativeX = clientX - rect.left;
      const relativeY = clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const calculatedRotateY = ((relativeX - centerX) / centerX) * CardTiltConfig.MaxDegree;
      const calculatedRotateX = -((relativeY - centerY) / centerY) * CardTiltConfig.MaxDegree;

      setInteraction({
        mouseX: relativeX,
        mouseY: relativeY,
        rotateX: Number(calculatedRotateX.toFixed(2)),
        rotateY: Number(calculatedRotateY.toFixed(2)),
        isHovered: true,
      });
    });
  };

  const handleCardMouseLeave = () => {
    if (frameIdRef.current !== null) {
      cancelAnimationFrame(frameIdRef.current);
    }
    cardRectRef.current = null;
    setInteraction((previousState) => ({
      ...previousState,
      rotateX: 0,
      rotateY: 0,
      isHovered: false,
    }));
  };

  return (
    <div className="page page--gray page--main not-found-page">
      <Header />

      <main className="page__main not-found-main">
        <div className="container not-found-wrapper">
          <div
            ref={cardRef}
            className={`not-found-card ${interaction.isHovered ? 'not-found-card--active' : ''}`}
            onMouseEnter={handleCardMouseEnter}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{
              transform: `perspective(${CardTiltConfig.PerspectivePx}px) rotateX(${interaction.rotateX}deg) rotateY(${interaction.rotateY}deg) translateZ(0)`,
            }}
          >
            <div
              className={`not-found-card__spotlight ${
                interaction.isHovered ? 'not-found-card__spotlight--visible' : ''
              }`}
              style={{
                background: `radial-gradient(circle 240px at ${interaction.mouseX}px ${interaction.mouseY}px, rgba(68, 129, 195, 0.22), transparent 80%)`,
              }}
            />

            <h1 className="not-found-card__code">404</h1>
            <h2 className="not-found-card__title">Страница не найдена</h2>
            <p className="not-found-card__text">
              Мы проверили все уголки шести городов, но запрашиваемой страницы здесь нет.
            </p>

            <Link
              to={AppRoute.Main}
              className="button form__submit not-found-card__link"
            >
              Вернуться на главную
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default NotFound;
