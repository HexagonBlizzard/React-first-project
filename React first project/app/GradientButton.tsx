'use client'
import React, { useRef, useState, useCallback } from 'react';
import './GradientButton.css';

interface GradientParams {
  color1?: string;
  color2?: string;
  gradientSize?: number;
}
interface CustomCurrentContextCSSProperties extends React.CSSProperties {
  '--x': string;
  '--y': string;
  '--color1': string;
  '--color2': string;
  '--gradientSize' : string;
  [key: `--${string}`]: string; // для любых CSS переменных
}

export default function GradientButton({color1, color2, gradientSize} : GradientParams) {
  const buttonRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  color1 = color1 ?? '#0000ff';
  color2 = color2 ?? '#ff0000';
  gradientSize = gradientSize ?? 200;
  const handleMouseMove = useCallback((e) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = (e.clientX - rect.left);
    const y = (e.clientY - rect.top);
    setCoords({ x, y });
  }, []);
  let elementStyle : CustomCurrentContextCSSProperties = {
          '--x': `${coords.x}px`,
          '--y': `${coords.y}px`,
          '--color1': color1,
          '--color2': color2,
          '--gradientSize' : `${gradientSize}%`,
        };

  return (
    <button
      ref={buttonRef}
      className="gradient-button"
      style={elementStyle}
      onMouseMove={handleMouseMove}
    >
      Наведи на меня
    </button>
  );
};