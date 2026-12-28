// An original synth track, the motor, wind and effects, all synthesised here.
let ac,out,muted=false,noise,motor,motorF,motorG,wind,windG,music;
const hz=n=>440*2**((n-69)/12);
function compose(sr){
 const step=60/148/4,bars=16,len=Math.round(sr*step*16*bars),d=new Float32Array(len);
 const add=(at,dur,g,f)=>{const i0=Math.round(at*sr),n=Math.round(dur*sr);for(let i=0;i<n;i++){const t=i/sr;d[(i0+i)%len]+=g*f(t)*Math.min(1,t/.004)*Math.min(1,(dur-t)/.015)}};
 const saw=(f,t)=>2*((f*t)%1)-1,sq=(f,t)=>(f*t)%1<.3?1:-1;let r=7;const rnd=()=>(r=(r*16807)%2147483647)/1073741824-1;
 const roots=[33,33,29,31],chord=[[57,60,64,69],[57,60,64,72],[53,57,60,65],[55,59,62,67]];
 for(let b=0;b<bars;b++){const t0=b*16*step,c=(b>>1)%4;
  for(let i=0;i<16;i++){const t=t0+i*step;
   if(i%4===0)add(t,.17,.55,x=>Math.sin(2*Math.PI*(48*x+5*(1-Math.exp(-x*28))))*Math.exp(-x*17));
   if(i%8===4){let p=0;add(t,.14,.22,x=>{const n=rnd(),y=n-p*.6;p=n;return y*Math.exp(-x*26)})}
   if(i%2===1){let p=0;add(t,.04,.09,x=>{const n=rnd(),y=n-p;p=n;return y*Math.exp(-x*80)})}
   if(i%4!==0)add(t,step*.9,.17,x=>saw(hz(roots[c]+(i%4===3?12:0)),x)*Math.exp(-x*12));
   if(b>=4)add(t,step*1.6,.045,x=>sq(hz(chord[c][[0,2,1,3,2,1,3,0][i%8]]+(b>=12?12:0)),x)*Math.exp(-x*14))}
  if(b>=8)for(const n of chord[c].slice(0,3))add(t0,step*16,.022,x=>(saw(hz(n)*1.004,x)+saw(hz(n)*.996,x))*Math.min(1,x*3))}
 let peak=0;for(const x of d)peak=Math.max(peak,Math.abs(x));for(let i=0;i<len;i++)d[i]*=.75/peak;return d}
export function start(){if(ac){if(ac.state!=='running')ac.resume();return}ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();const c=ac.createDynamicsCompressor();out.connect(c);c.connect(ac.destination);
 noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const n=noise.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
 const d=compose(ac.sampleRate),b=ac.createBuffer(1,d.length,ac.sampleRate);b.getChannelData(0).set(d);music=ac.createBufferSource();music.buffer=b;music.loop=true;const mg=ac.createGain();mg.gain.value=.36;music.connect(mg);mg.connect(out);music.start();
 motorG=ac.createGain();motorG.gain.value=0;motorF=ac.createBiquadFilter();motorF.type='lowpass';motorF.frequency.value=900;motorF.connect(motorG);motorG.connect(out);
 motor=[1,1.013,1.51].map(k=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=90*k;o.connect(motorF);o.start();return{o,k}});
 wind=ac.createBufferSource();wind.buffer=noise;wind.loop=true;const wf=ac.createBiquadFilter();wf.type='bandpass';wf.frequency.value=900;wf.Q.value=.5;windG=ac.createGain();windG.gain.value=0;wind.connect(wf);wf.connect(windG);windG.connect(out);wind.start()}
export function fly(speed,effort){if(!ac)return;const t=ac.currentTime,s=Math.min(1.2,speed/65);for(const m of motor)m.o.frequency.setTargetAtTime((80+190*s+45*effort)*m.k,t,.07);motorF.frequency.setTargetAtTime(600+1900*s,t,.1);motorG.gain.setTargetAtTime(speed>1?.035+.035*effort:0,t,.1);windG.gain.setTargetAtTime(Math.max(0,s-.3)*.3,t,.2)}
export function toggle(){muted=!muted;if(out)out.gain.setTargetAtTime(muted?0:1,ac.currentTime,.05);return muted}
function tone(n,d,g,type='sine',at=0){const t=ac.currentTime+.01+at,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(hz(n),t);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.008);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(out);o.start(t);o.stop(t+d+.05)}
export function whoosh(side=0,g=.55,dur=.55){if(!ac)return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain(),p=ac.createStereoPanner();s.buffer=noise;f.type='bandpass';f.Q.value=1.4;f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(2800,t+dur*.45);f.frequency.exponentialRampToValueAtTime(250,t+dur);a.gain.setValueAtTime(.001,t);a.gain.exponentialRampToValueAtTime(g,t+dur*.4);a.gain.exponentialRampToValueAtTime(.001,t+dur);p.pan.value=side*.8;s.connect(f);f.connect(a);a.connect(p);p.connect(out);s.start(t);s.stop(t+dur+.05)}
export function fx(k,n=0){if(!ac)return;
 if(k==='knife'){whoosh(-.6,.7,.4);tone(93,.14,.09,'triangle')}
 if(k==='gate'){tone(76+Math.min(n,12),.18,.14,'triangle');tone(88+Math.min(n,12),.22,.08,'sine',.05);whoosh(0,.35,.35)}
 if(k==='duck'){tone(88,.09,.2,'square');tone(88,.09,.2,'square',.13)}
 if(k==='under'){whoosh(0,.9,.45);tone(52,.3,.22)}
 if(k==='flip'){whoosh(-.8,.8,.45);whoosh(.8,.7,.8);[76,83,88].forEach((m,i)=>tone(m,.2,.1,'triangle',i*.1))}
 if(k==='miss'){tone(40,.35,.25,'square');tone(34,.35,.2,'sawtooth',.08)}
 if(k==='scrape')whoosh(0,.8,.3);
 if(k==='count')tone(69,.16,.22,'square');if(k==='go'){tone(81,.5,.22,'square');whoosh(0,.7,.9)}
 if(k==='final'){tone(84,.12,.16,'square');tone(84,.12,.16,'square',.16)}
 if(k==='win')[72,76,79,84,88].forEach((m,i)=>tone(m,.5,.16,'triangle',i*.11));if(k==='lose')[64,60,55].forEach((m,i)=>tone(m,.5,.16,'triangle',i*.18))}

let rainG;
export function weather(course){if(!ac)return;if(!rainG){const s=ac.createBufferSource(),f=ac.createBiquadFilter();rainG=ac.createGain();rainG.gain.value=0;s.buffer=noise;s.loop=true;f.type='highpass';f.frequency.value=1800;s.connect(f);f.connect(rainG);rainG.connect(out);s.start()}
 rainG.gain.setTargetAtTime([.07,0,.022][course],ac.currentTime,.4)}
export function thunder(){if(!ac)return;const t=ac.currentTime+.25,s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();s.buffer=noise;s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(1400,t);f.frequency.exponentialRampToValueAtTime(70,t+2.4);a.gain.setValueAtTime(.001,t);a.gain.exponentialRampToValueAtTime(1.1,t+.05);a.gain.exponentialRampToValueAtTime(.25,t+.5);a.gain.exponentialRampToValueAtTime(.45,t+.9);a.gain.exponentialRampToValueAtTime(.001,t+2.8);s.connect(f);f.connect(a);a.connect(out);s.start(t);s.stop(t+3)}
