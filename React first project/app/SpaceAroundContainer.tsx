'use client'
import './SpaceAroundContainer.css'
export default function SpaceAroundContainer({children, height}: {children: React.ReactNode, height?: number}){
    height = height ?? 20;
    return <div
    className={'SpaceAroundContainer'}
    style={
        {
          '--fontSize' : height / 10 + 'vmin',
          'height' : height + 'vmin'
        }
    }
    >
        {children}
    </div>
}