import GradientButtonRot45 from '../GradientButtonRot45';
import SpaceAroundContainer from '../SpaceAroundContainer';
import '../blackTheme.css';
export default function HomePage() {
  return (
    <div>
      <SpaceAroundContainer>
        <GradientButtonRot45 gradientSize={170} text={'5'}/>
      </SpaceAroundContainer>
    </div>
  );
}