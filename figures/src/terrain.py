"""에베레스트산의 모양(ev.json)을 공개 표고 자료에서 계산한다. 산 모양을 바꿀 때만 실행한다.
필요: pip install numpy scipy scikit-image pillow. 자료: AWS Terrain Tiles(terrarium)."""
import json, math, os, tempfile, urllib.request, concurrent.futures as c
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter
from skimage.measure import find_contours, approximate_polygon
HERE=os.path.dirname(os.path.abspath(__file__)); TMP=tempfile.mkdtemp()

# 1. 표고 타일 내려받기
Z=12;lat,lon=27.9881,86.9250;n=2**Z
X=(lon+180)/360*n;r=math.radians(lat);Y=(1-math.asinh(math.tan(r))/math.pi)/2*n
x0,y0=int(X)-3,int(Y)-2
def get(t):
    u=f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{t[0]}/{t[1]}.png";f=f"{TMP}/{t[0]}_{t[1]}.png"
    open(f,'wb').write(urllib.request.urlopen(u,timeout=40).read());return f
T=[(x0+i,y0+j) for j in range(6) for i in range(6)]
with c.ThreadPoolExecutor(18) as P:list(P.map(get,T))
A=np.zeros((1536,1536))
for i in range(6):
    for j in range(6):
        a=np.asarray(Image.open(f"{TMP}/{x0+i}_{y0+j}.png").convert('RGB')).astype(float);A[j*256:j*256+256,i*256:i*256+256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
m=40075016.7*math.cos(r)/n/256

M=33.75; P=np.unravel_index(A.argmax(),A.shape)

# 2. 한 방향에서 본 화면으로 바꾸기
def view(az, half=6500, near=9000, far=5000, W=900, H=560, tilt=7, sm=1.2, light=(-.75,.35,.55)):
    """az: 카메라가 서 있는 방위(0=북,90=동). 정사영 + 내려다보는 각 tilt."""
    Z=gaussian_filter(A,sm); a=np.radians(az); f=np.array([np.sin(a),-np.cos(a)]); r=np.array([f[1],-f[0]])                     # r: 화면 오른쪽
    u=np.linspace(-half,half,W); d=np.arange(near,-far,-20.); t=np.radians(tilt); s=2*half/W
    U,D=np.meshgrid(u,d); col=P[1]+(U*r[0]+D*f[0])/M; row=P[0]+(U*r[1]+D*f[1])/M
    z=map_coordinates(Z,[row,col],order=1,mode='nearest'); 
    gy,gx=np.gradient(Z,M); nx=map_coordinates(-gx,[row,col],order=1,mode='nearest'); ny=map_coordinates(-gy,[row,col],order=1,mode='nearest')
    nr=nx*r[0]+ny*r[1]; nf=nx*f[0]+ny*f[1]; L=np.array(light)/np.linalg.norm(light); q=np.sqrt(nr**2+nf**2+1)
    sh=(nr*L[0]+nf*L[1]+L[2])/q; sl=np.hypot(nr,nf)
    y=z*np.cos(t)-D*np.sin(t); top=8849*np.cos(t)
    S=np.full((H,W),np.nan); Dp=S.copy(); Al=S.copy(); Sl=S.copy(); yi=((top-y)/s+20)
    cur=np.full(W,H); 
    for k in range(len(d)):
        t0=np.clip(np.ceil(yi[k]).astype(int),0,H)
        for x in np.nonzero(t0<cur)[0]:
            S[t0[x]:cur[x],x]=sh[k,x];Dp[t0[x]:cur[x],x]=d[k];Al[t0[x]:cur[x],x]=z[k,x];Sl[t0[x]:cur[x],x]=sl[k,x];cur[x]=t0[x]
    return S,Dp,Al,Sl

# 3. 눈, 그늘, 능선을 도형으로 바꾸기
W,H=640,0
AZ,FAR,T=12,1300,18   # 북북동쪽에서 18도 내려다본다. FAR는 봉우리 뒤쪽을 어디까지 그릴지(m)
half=8800; H=int(8849*np.cos(np.radians(T))/(2*half/W))+20
S,D,Al,Sl=view(AZ,half=half,near=15500,far=FAR,W=W,H=H,tilt=T,sm=1.9,light=(-.8,.42,.5))
top=int(np.min(np.where(np.isfinite(S[:, W//2-6:W//2+6]))[0])); k=100/(H-top)
ok=np.isfinite(S); print('H',H,'top',top,'bottom alt',np.nanmin(Al[-1]),np.nanmax(Al[-1]))
def tr(F,lv,tol=.7,mn=14,neg=False):
    F=np.pad(F,1,constant_values=(1e6 if neg else -1e6)); o=[]
    if neg: F=-F; lv=-lv
    for c in find_contours(F,lv):
        a=.5*abs(np.dot(c[:-1,0],c[1:,1])-np.dot(c[:-1,1],c[1:,0]))
        if a<mn: continue
        q=approximate_polygon(c,tol)
        if len(q)>3: o.append("M"+"L".join(f"{(x-1-W/2)*k:.1f} {(y-1-H)*k:.1f}" for y,x in q[:-1])+"z")
    return "".join(o)
m=ok.astype(float)
s1=gaussian_filter(np.nan_to_num(S,nan=.7),1.0); al=np.nan_to_num(Al,nan=9e3); sl=gaussian_filter(np.nan_to_num(Sl),1.2)
rng=np.random.default_rng(3); nz=gaussian_filter(rng.normal(size=S.shape),2.2); nz/=nz.std()
# 눈: 높고 가파르지 않은 곳
snow=(al-5500)/1100-(sl-.84)*2.2+nz*.15; snow=gaussian_filter(snow,1.1); snow[~ok]=-9
green=(3900-al)/500+nz*.35; green[~ok]=-9
sh=s1.copy(); sh[~ok]=9
out=dict(base=tr(m,.5,.5),rockhi=tr(np.where(ok,(al-4700)/400+nz*.3,-9),0,.8,30),green=tr(green,0,.8,40),green2=tr(np.where(ok,green-2.6,-9),0,.8,40),snow=tr(snow,0,.6,26),
 sh1=tr(np.where(ok,.60-sh,-9),0,.6,30),sh2=tr(np.where(ok,.33-sh,-9),0,.6,30),hl=tr(np.where(ok&(snow>0),sh-.93,-9),0,.6,12))
# 능선 윤곽선(깊이 불연속)
def lines(T,mnlen):
    act=[];done=[]
    for x in range(W):
        ys=[y for y in range(1,H) if ok[y-1,x] and ok[y,x] and D[y,x]-D[y-1,x]>T] ; use=set();na=[]
        for L in act:
            c=[y for y in ys if y not in use and abs(y-L[-1][1])<=4]
            if c: y=min(c,key=lambda v:abs(v-L[-1][1]));use.add(y);L.append((x,y));na.append(L)
            else: done.append(L)
        na+=[[(x,y)] for y in ys if y not in use]; act=na
    o=""
    for L in done+act:
        if len(L)<mnlen: continue
        q=approximate_polygon(np.array(L,float),.6); o+="M"+"L".join(f"{(x-W/2)*k:.1f} {(y-H)*k:.1f}" for x,y in q)
    return o
out['ridge']=lines(900,22); out['ridge2']=lines(420,16)
sky=[(x,int(np.argmax(ok[:,x]))) for x in range(W)]; q=approximate_polygon(np.array(sky,float),.5); out['sky']="M"+"L".join(f"{(x-W/2)*k:.1f} {(y-H)*k:.1f}" for x,y in q)
print({a:len(b) for a,b in out.items()},sum(map(len,out.values())),'half width',W/2*k)
out['hw']=W/2*k; json.dump(out,open(os.path.join(HERE,'ev.json'),'w'))
