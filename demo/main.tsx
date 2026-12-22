import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {AbsoluteFill} from 'remotion';
import {GradientField, GlassPanel, Reveal, WordReveal, Wipe} from '../src';
import './styles.css';
const palettes = {
  dusk:['#192b78','#8841bc','#090c21'],
  ember:['#a24320','#dd8b36','#230c15'],
  arctic:['#176c92','#54d3b7','#091c32']
} as const;
type Palette=keyof typeof palettes;
type Mode='words'|'wipe'|'reveal';
type SceneProps={text:string; palette:Palette; mode:Mode};
function Scene({text,palette,mode}:SceneProps){
  const heading=<div style={{fontSize:76,lineHeight:1.05,fontWeight:700,letterSpacing:'-.055em'}}>{text}</div>;
  return <AbsoluteFill style={{fontFamily:'system-ui, sans-serif',color:'white',justifyContent:'center',alignItems:'center'}}>
    <GradientField colors={palettes[palette]} />
    <GlassPanel style={{position:'relative',width:850,minHeight:240,padding:54}}>
      <div style={{fontSize:21,letterSpacing:4,marginBottom:24,opacity:.7}}>VELORA / MOTION</div>
      {mode==='words'?<WordReveal text={text} style={{fontSize:76,lineHeight:1.05,fontWeight:700,letterSpacing:'-.055em'}}/>:
      mode==='wipe'?<Wipe>{heading}</Wipe>:<Reveal>{heading}</Reveal>}
    </GlassPanel>
  </AbsoluteFill>;
}
function App(){
  const [text,setText]=useState('Make every frame count.');
  const [palette,setPalette]=useState<Palette>('dusk');
  const [mode,setMode]=useState<Mode>('words');
  const props={text,palette,mode};
  const snippet=mode==='words'?'<WordReveal text={'+JSON.stringify(text)+'} />':mode==='wipe'?'<Wipe>'+text+'</Wipe>':'<Reveal>'+text+'</Reveal>';
  return <main><header><span className="logo">VELORA<span className="accent">.</span> MOTION</span><a href="https://github.com/mseehra-design/velora-motion">Source on GitHub ↗</a></header>
  <section className="intro"><h1>Motion, frame by frame.</h1><p>Compose reusable cinematic animation in React and Remotion.</p></section>
  <section className="workspace"><div className="stage"><Player component={Scene} inputProps={props} durationInFrames={210} fps={30} compositionWidth={1280} compositionHeight={720} style={{width:'100%'}} controls loop /></div>
  <aside><h2>Customize</h2><label>Animation<select value={mode} onChange={e=>setMode(e.target.value as Mode)}><option value="words">Word reveal</option><option value="wipe">Directional wipe</option><option value="reveal">Slide and fade</option></select></label><label>Palette<select value={palette} onChange={e=>setPalette(e.target.value as Palette)}><option value="dusk">Dusk</option><option value="ember">Ember</option><option value="arctic">Arctic</option></select></label><label>Headline<input value={text} maxLength={64} onChange={e=>setText(e.target.value)} /></label><h2>Component</h2><pre>{snippet}</pre></aside></section>
  <footer>Open-source motion primitives · v0.1.0</footer></main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
