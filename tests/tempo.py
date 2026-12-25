import numpy as n,scipy.signal as s,scipy.io.wavfile as w
for i in range(2):
 r,x=w.read('web/%s.wav'%i)
 f,t,m=s.stft(x.astype(float),r,nperseg=1024,noverlap=914)
 a=n.maximum(0,n.diff(abs(m))).sum(axis=0)
 v=s.correlate(a,a)[len(a)-1:]; p=s.find_peaks(v)[0];print(len(x)/r,[(round(t[j],3),round(60/t[j],2)) for j in sorted(p[p>45],key=lambda j:-v[j])[:12]],t[s.find_peaks(a,distance=25,prominence=a.max()*.18)[0][:24]])
