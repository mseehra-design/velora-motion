import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { easeOutCubic, lerp, progress, smoothstep, staggerProgress } from './timing';

export interface RevealProps {
  children: ReactNode;
  start?: number;
  duration?: number;
  distance?: number;
  style?: CSSProperties;
}
/** Slide and fade any React subtree into the composition. */
export function Reveal({children, start=0, duration=24, distance=42, style}: RevealProps) {
  const p = easeOutCubic(progress(useCurrentFrame(), start, duration));
  return <div style={{...style, opacity:p, transform:`translateY(${lerp(distance,0,p)}px)`}}>{children}</div>;
}

export interface WordRevealProps {
  text: string;
  start?: number;
  duration?: number;
  stagger?: number;
  distance?: number;
  style?: CSSProperties;
}
/** Preserve accessible text while animating each word independently. */
export function WordReveal({text, start=0, duration=20, stagger=5, distance=36, style}: WordRevealProps) {
  const frame = useCurrentFrame();
  const words = text.trim().split(/\s+/);
  return <span aria-label={text} style={{display:'inline-flex',flexWrap:'wrap',gap:'0.24em',...style}}>
    {words.map((word,index)=>{
      const p=staggerProgress(frame,index,start,duration,stagger);
      return <span aria-hidden="true" key={index} style={{display:'inline-block',opacity:p,transform:`translateY(${lerp(distance,0,p)}px)`}}>{word}</span>;
    })}
  </span>;
}

export interface GradientFieldProps {
  colors?: readonly [string,string,string];
  period?: number;
  style?: CSSProperties;
}
/** Deterministic, seamless ambient gradient; period measured in seconds. */
export function GradientField({colors=['#182056','#6534a8','#0a0c20'],period=10,style}:GradientFieldProps) {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  if (!Number.isFinite(period) || period <= 0) throw new RangeError('Period must be positive.');
  const angle=2*Math.PI*frame/(fps*period);
  const x=50+30*Math.cos(angle), y=50+30*Math.sin(angle);
  return <AbsoluteFill aria-hidden="true" style={{background:`radial-gradient(ellipse at ${x}% ${y}%, ${colors[0]} 0%, transparent 58%), radial-gradient(ellipse at ${100-x}% ${100-y}%, ${colors[1]} 0%, transparent 65%), ${colors[2]}`,...style}} />;
}

export interface GlassPanelProps {
  children: ReactNode;
  style?: CSSProperties;
}
/** A translucent surface for layering over motion graphics. */
export function GlassPanel({children,style}:GlassPanelProps) {
  return <div style={{background:'linear-gradient(145deg,rgba(255,255,255,.16),rgba(255,255,255,.04))',border:'1px solid rgba(255,255,255,.24)',borderRadius:28,boxShadow:'0 18px 60px rgba(0,0,0,.24)',backdropFilter:'blur(14px)',padding:36,...style}}>{children}</div>;
}

export interface WipeProps {
  children: ReactNode;
  start?: number;
  duration?: number;
  direction?: 'left'|'right'|'up'|'down';
  style?: CSSProperties;
}
/** Reveal content with a directional clip path. */
export function Wipe({children,start=0,duration=30,direction='right',style}:WipeProps) {
  const amount=100*(1-smoothstep(progress(useCurrentFrame(),start,duration)));
  const insets={right:`0 ${amount}% 0 0`,left:`0 0 0 ${amount}%`,up:`${amount}% 0 0 0`,down:`0 0 ${amount}% 0`};
  return <div style={{...style,clipPath:`inset(${insets[direction]})`}}>{children}</div>;
}
