'use client'
import React, { useRef, useState, useEffect, useCallback } from 'react';
import './GradientButton.css';
import math from './math';
interface GradientParams {
  color1?: string;
  color2?: string;
  gradientSize?: number;
  text?: string;
  onClick?: () => void;
}
interface CustomCurrentContextCSSProperties extends React.CSSProperties {
  '--x': string;
  '--y': string;
  '--color1': string;
  '--color2': string;
  '--gradientSize' : string;
  [key: `--${string}`]: string; // для любых CSS переменных
}
export default function GradientButtonRot45({color1, color2, gradientSize, text, onClick} : GradientParams) {
  const buttonRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  // Присваиваем значения по умолчанию
  color1 = color1 ?? '#0000ff';
  color2 = color2 ?? '#ff0000';
  gradientSize = gradientSize ?? 200;
  text = text ?? 'Default text';
  onClick = onClick ?? function(){};

  const handleMouseMove = useCallback((e) => {
    const button = buttonRef.current; // Инициализируем ссылку на текущий элемент
    if (!button) return;

    const rect = button.getBoundingClientRect();

    //Преобразовываем систему координат что бы она соответствовала повернутой кнопке
    let pos = new math.ComplexNumber(
      (e.clientX - rect.left - (rect.width / 2)),
      (e.clientY - rect.top - (rect.height / 2))
    ); // Устанавливаем систему координат слева сверху квадрата
    pos.mul(new math.ComplexNumber(math.OneDivSqrt2, -math.OneDivSqrt2)); // Поворачиваем ее на 45 градусов по часовой стрелке
    let x = pos.w; // Устанавливаем x
    let y = pos.i; // Устанавливаем y
    // Перемещаем систему координат вверх
    x += rect.height / Math.SQRT2 / 2;
    y += rect.height / Math.SQRT2 / 2;

    setCoords({ x, y }); // Устанавливаем вычисленные значения
  }, []); // Обработка движения мыши 
  const [margin, setMargin] = useState('0px'); // Используем хуки для динамического изменения границ объекта
  function handleResize(){
    if (buttonRef.current) {
      const width = buttonRef.current.getBoundingClientRect().width;
      const newMargin = width / 4 / Math.SQRT2 + 'px'; // Новые рамки должны пресекать возможные коллизии кнопки с другими объектами
      setMargin(newMargin); // С помощью хука присваиваем значение
    }
  } // Обрабатываем изменение размена
  useEffect(() => {
    handleResize()
  }, []); // Запускаем один раз обработчик изменения размера
  let elementStyle : CustomCurrentContextCSSProperties = {
          '--x': `${coords.x}px`,
          '--y': `${coords.y}px`,
          '--color1': color1,
          '--color2': color2,
          '--gradientSize' : `${gradientSize}%`,
          'transform' : 'rotate(45deg)',
          'margin' : margin,
          'aspectRatio' : '1 / 1',
          'height' : 100 / Math.SQRT2 + '%'
        };
  useEffect(() => {
    window.addEventListener('resize', handleResize); // Обрабатываем изменение размера
    return () => {
      window.removeEventListener('resize', handleResize); // Предотвращаем утечку процессов
    };
  }, []);
  return (
    <button
      ref={buttonRef}
      className="gradient-button"
      style={
        elementStyle
      }
      onMouseMove={handleMouseMove}
      onClick={onClick}
    >
      <div style={{
        'transform' : 'rotate(-45deg)'
      }}
      >
        {text}
      </div>
    </button>
  );
};