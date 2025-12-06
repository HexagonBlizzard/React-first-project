'use client'
import CanvasBG from './canvasBG';
import GradientButtonRot45 from './GradientButtonRot45';
import SpaceAroundContainer from './SpaceAroundContainer';
import { useRouter } from 'next/navigation';
import './blackTheme.css';
export default function HomePage() {
  const router = useRouter();
  return (
    <div>
      <CanvasBG/>
      <SpaceAroundContainer>
        <GradientButtonRot45 gradientSize={170} text={'Kнonka1'}/>
        <GradientButtonRot45 gradientSize={170} text={'Kнonka228'}/>
        <GradientButtonRot45 gradientSize={170} text={'Kнonka3'}/>
        <GradientButtonRot45 gradientSize={170} text={'NAPointless\nButton'} onClick={() => router.push('/something')}/>
      </SpaceAroundContainer>
    </div>
  );
}