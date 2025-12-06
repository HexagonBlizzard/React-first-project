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

export default function GradientButtonRot45({color1, color2, gradientSize, text, onClick} : GradientParams) {
  const buttonRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  color1 = color1 ?? '#0000ff';
  color2 = color2 ?? '#ff0000';
  gradientSize = gradientSize ?? 200;
  text = text ?? 'Default text';
  onClick = onClick ?? function(){};
  // При маленьких gradientSize фон ведет себя странно, информации по этому не нашел и маленькие значения некрасиво выглядят, но это есть
  const handleMouseMove = useCallback((e) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    let pos = new math.ComplexNumber(
      (e.clientX - rect.left - (rect.width / 2)),
      (e.clientY - rect.top - (rect.height / 2))
    );
    pos.mul(new math.ComplexNumber(math.OneDivSqrt2, -math.OneDivSqrt2));
    let x = pos.w;
    x /= math.OneDivSqrt2;
    x += rect.height / 2;
    x *= math.OneDivSqrt2;
    let y = pos.i;
    y /= math.OneDivSqrt2;
    y += rect.height / 2;
    y *= math.OneDivSqrt2;
    setCoords({ x, y });
  }, []); //Using that functiom remember the fact that this box has width already multiplied by sqrt2
  const [margin, setMargin] = useState('0px');
  function handleResize(){
    if (buttonRef.current) {
      const width = buttonRef.current.getBoundingClientRect().width;
      const newMargin = width / 2 / Math.SQRT2 / 2 + 'px';
      setMargin(newMargin);
    }
  }
  useEffect(() => {
    handleResize()
  }, []);
  window.addEventListener('resize', handleResize);
  return (
    <button
      ref={buttonRef}
      className="gradient-button"
      style={
        {
          '--x': `${coords.x}px`,
          '--y': `${coords.y}px`,
          '--color1': color1,
          '--color2': color2,
          '--gradientSize' : `${gradientSize}%`,
          'transform' : 'rotate(45deg)',
          'margin' : margin,
          'aspectRatio' : '1 / 1',
          'height' : 100 / Math.SQRT2 + '%'
        }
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