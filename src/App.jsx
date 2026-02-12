import { useRef, useState } from 'react';
import Hero from './components/Hero';
import Story from './components/Story';
import Emotion from './components/Emotion';
import Letter from './components/Letter';
import Celebration from './components/Celebration';
import Final from './components/Final';
import './index.css';

function App() {
  const storyRef = useRef(null);

  const startJourney = () => {
    storyRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <Hero onClickStart={startJourney} />

      <div ref={storyRef}>
        <Story />
      </div>

      <Emotion />
      <Letter />
      <Celebration />
      <Final />
    </main>
  );
}

export default App;
