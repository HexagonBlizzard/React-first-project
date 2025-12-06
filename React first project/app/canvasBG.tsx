"use client"
import { useEffect, useRef } from 'react';
import './canvasstyleBG.css';
export default function CanvasBG() {
  useEffect(() => {
    import('./canvasscriptBG.js');
  }, []);

  return <>
    <canvas id="canvasBG"></canvas>
    <link rel="stylesheet" href="canvasstyleBG.css"/>
  </>;
}