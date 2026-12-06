import React from 'react';
import {AbsoluteFill,Audio,Composition,OffthreadVideo,Sequence,registerRoot,staticFile,useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/PlusJakartaSans';
import {layers,videoGeometry,cues,DURATION,FPS} from './design.mjs';
loadFont('normal',{weights:['300','400','500','600','700'],subsets:['latin']});
const Overlay=({markup})=><AbsoluteFill style={{pointerEvents:'none'}} dangerouslySetInnerHTML={{__html:markup}}/>;
function Film(){const frame=useCurrentFrame();const t=frame/FPS;const d=layers(t);const v=d.video;const g=v?videoGeometry(v):null;return <AbsoluteFill style={{background:'#111114',overflow:'hidden'}}><Overlay markup={d.background}/>{v&&<div style={{position:'absolute',left:v.x*2,top:v.y*2,width:v.w*2,height:v.h*2,borderRadius:v.r*2,overflow:'hidden'}}><OffthreadVideo muted src={staticFile('presenter.mp4')} style={{position:'absolute',left:(g.x-v.x)*2,top:(g.y-v.y)*2,width:g.w*2,height:g.h*2,objectFit:'fill'}}/></div>}<Overlay markup={d.foreground}/><Audio src={staticFile('presenter.mp4')} volume={1}/><Audio src={staticFile('bgm.wav')} volume={.15}/>{cues.map(([s,name],i)=><Sequence key={i} from={Math.round(s*FPS)} durationInFrames={Math.min(30,DURATION-Math.round(s*FPS))}><Audio src={staticFile(`sfx/${name}.wav`)} volume={.35}/></Sequence>)}</AbsoluteFill>}
const Root=()=> <Composition id="AppleRedEditorial" component={Film} durationInFrames={DURATION} fps={FPS} width={1080} height={1920}/>;
registerRoot(Root);
