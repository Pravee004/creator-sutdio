import { useEffect, useRef, useState } from 'react';
import { Mic } from 'lucide-react';
import type { Activity, ActivityRun } from '../../domain/models';
import type { ActivityInput } from '../../engines/interaction';

interface Recognition {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}

export function VoiceAnswerInput({activity,run,submit,paused}:{
  activity: Extract<Activity,{kind:'voiceAnswer'}>; run: Extract<ActivityRun,{kind:'voiceAnswer'}>;
  submit:(input:ActivityInput)=>void; paused:boolean;
}) {
  const recognition = useRef<Recognition | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [text,setText] = useState('');
  const stop=()=>{
    if(timeout.current)clearTimeout(timeout.current);
    const rec=recognition.current;
    if(!rec)return;
    recognition.current=null;
    rec.onresult=null;rec.onerror=null;rec.onend=null;
    rec.abort();
  };
  useEffect(()=>{if(paused)stop();return stop;},[paused,run.attemptId]);
  if(activity.config.grading==='pronunciation')return <div className="cs-activity-hud" role="status">This lesson requires a pronunciation assessment provider.</div>;
  const fail=(errorReason:string)=>{stop();submit({kind:'voicePhase',phase:'failed',errorReason});};
  const answer=(transcript:string)=>{
    if(!transcript.trim())return;
    stop();submit({kind:'voicePhase',phase:'finished',transcript});submit({kind:'submit'});
  };
  const listen=()=>{
    if(recognition.current){stop();submit({kind:'voicePhase',phase:'ready'});return;}
    const host=window as Window & {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};
    const Provider=host.SpeechRecognition??host.webkitSpeechRecognition;
    if(!Provider){fail('Speech recognition is unavailable in this browser.');return;}
    const rec=new Provider();recognition.current=rec;
    rec.lang=activity.config.language;rec.interimResults=false;
    rec.onresult=event=>{
      if(recognition.current!==rec)return;
      const result=Array.from(event.results).find(result=>result.isFinal);
      if(result?.[0].transcript.trim())answer(result[0].transcript);
    };
    rec.onerror=()=>fail('Could not recognize speech. Try again.');
    rec.onend=()=>fail('No final transcript received.');
    try {
      rec.start();submit({kind:'voicePhase',phase:'listening'});
      timeout.current=setTimeout(()=>fail('Listening timed out.'),Math.max(1,Math.min(activity.config.recordingLimitMs,activity.config.recognitionTimeoutMs)));
    } catch {fail('Microphone access is unavailable.');}
  };
  return <div className="cs-activity-hud">
    <button className="cs-btn cs-btn--primary" disabled={paused} onClick={listen}><Mic size={15}/>{recognition.current?'Stop listening':'Speak answer'}</button>
    {run.errorReason && <span role="status">{run.errorReason}</span>}
    {activity.config.textFallback && <form onSubmit={e=>{e.preventDefault();answer(text);}}>
      <input aria-label="Typed answer" className="cs-activity-hud__input" value={text} onChange={e=>setText(e.target.value)}/>
      <button className="cs-btn" disabled={paused||!text.trim()}>Submit</button></form>}
  </div>;
}
