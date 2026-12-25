"""Analyze the two repository WAVs; no audio is modified."""
from pathlib import Path
import hashlib,json
import numpy as np
from scipy.io import wavfile
from scipy.signal import stft, find_peaks
root=Path(__file__).resolve().parents[1]
maps=[]
for i,bpm in enumerate((116,120)):
    path=root/'web'/f'{i}.wav'
    rate,x=wavfile.read(path)
    x=x.astype(float)
    if x.ndim>1:x=x.mean(axis=1)
    duration=len(x)/rate
    f,t,z=stft(x,rate,nperseg=1024,noverlap=914)
    mag=np.log1p(abs(z))
    flux=np.maximum(0,np.diff(mag,axis=1,prepend=mag[:,:1]))
    bands=[flux[(f>=a)&(f<b)].mean(axis=0) for a,b in [(30,180),(180,2000),(2000,10000)]]
    norm=lambda a:a/max(np.percentile(a,97),1e-9)
    score=.55*norm(bands[0])+.3*norm(bands[1])+.15*norm(bands[2])
    peaks=find_peaks(score,distance=12,prominence=.10)[0]
    period=60/bpm
    # Estimate phase from the strongest observed attacks, not from file start.
    phase_candidates=np.arange(0,period,.005)
    weights=score[peaks]
    phase=float(max(phase_candidates,key=lambda p:np.sum(weights*np.exp(-(( (t[peaks]-p+period/2)%period-period/2)/.045)**2))))
    beats=[]
    for k in range(round(duration/period)):
        expected=phase+k*period
        if expected>=duration:break
        ix=peaks[abs(t[peaks]-expected)<.105]
        if len(ix):
            j=max(ix,key=lambda j:score[j]*np.exp(-((t[j]-expected)/.075)**2))
            at=float(t[j]); strength=float(min(1,score[j]/2))
            observed=True
        else:
            at=expected;strength=0.;observed=False
        beats.append([round(at,4),round(strength,3),int(observed)])
    onsets=[[round(float(t[j]),4),round(float(min(1,score[j]/2)),3)] for j in peaks if t[j]<duration]
    maps.append(dict(bpm=bpm,duration=round(duration,6),phase=round(phase,4),beats=beats,onsets=onsets,sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
    print(i,'duration',duration,'phase',phase,'observed',sum(b[2] for b in beats),'/',len(beats),'attacks',len(onsets))
(root/'web'/'beatmaps.js').write_text('export const beatmaps='+json.dumps(maps,separators=(',',':'))+';\n')
