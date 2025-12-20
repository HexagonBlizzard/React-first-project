"use client"
import { useEffect, useRef } from 'react';
import './canvasstyleBG.css';
import setCanvasBGIterations from './canvasscriptBG.jsx'
interface IBGId {
  BGId? : string
}
export default function CanvasBG({BGId} : IBGId) {
  BGId = BGId ?? "canvasBG";
  const bgInstanceRef = useRef(null); //Задаем переменную
  useEffect(() => {
    bgInstanceRef.current = new setCanvasBGIterations(BGId); //Присваиваем экземпляру класса который рисует на конкретном канвасе
    bgInstanceRef.current.Init(); //Инициализируем
    return () => {
      if (bgInstanceRef.current) {
        bgInstanceRef.current.Destroy(); //Уничтожаем при выходе, что бы избежать утечки процессов
      }
    };
  }, []);

  return <>
    <canvas id={BGId}></canvas>
  </>;
}