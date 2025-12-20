'use client'
import './SpaceAroundContainer.css'
interface CustomCurrentContextCSSProperties extends React.CSSProperties {
  '--fontSize': string;
  [key: `--${string}`]: string; // для любых CSS переменных
}
export default function SpaceAroundContainer({children, height}: {children: React.ReactNode, height?: number}){
    height = height ?? 20;
    let elementStyle : CustomCurrentContextCSSProperties = {
        '--fontSize' : height / 10 + 'vmin',
        'height' : height + 'vmin'
    }
    return <div
            className={'SpaceAroundContainer'}
            style={elementStyle}
        >
        {children}
    </div>
}