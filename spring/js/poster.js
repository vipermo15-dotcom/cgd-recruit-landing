/* 봄에는 ○○ 포스터를 1080×1350으로 그린다. 글꼴과 사진은 쓸 때만 불러온다 */
const Poster=(()=>{const B='#0A5CF5',im={};
const script=()=>new Promise((r,x)=>{const s=document.createElement('script');s.src='js/photos.js';s.onload=r;s.onerror=x;document.head.append(s)});
async function load(){const f=[new FontFace('Pw','url(fonts/all-500.woff2)',{weight:500})];await Promise.all([script(),...f.map(x=>x.load().then(y=>document.fonts.add(y)))])}
const pic=n=>im[n]||(im[n]=new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=PHOTOS[n]}));
const AT={a1:[.62,1],a3:[.5,.62],a4:[.5,.7],a6:[.5,.62],a7:[.04,1],a2:[.02,.6],a8:[.7,.5]};
async function draw(c,o){const i=await pic(o.photo),g=c.getContext('2d'),W=1080,H=1350,M=64,ink=o.blue?'#fff':B;
g.fillStyle=o.blue?B:'#fff';g.fillRect(0,0,W,H);g.fillStyle=ink;g.textBaseline='alphabetic';
const t=(s,x,y,z,a='left',k=-.03)=>{g.font=`500 ${z}px Pw,P,sans-serif`;g.letterSpacing=k*z+'px';g.textAlign=a;g.fillText(s,x,y)};
t('2027.03.02 개강 예정',M,78,25);t('컴퓨터그래픽디자인과',W/2-36,78,25);
const w=W-2*M,h=440,y=108,[ax,ay]=AT[o.photo],r=Math.max(w/i.width,h/i.height),sw=w/r,sh=h/r;
g.save();g.beginPath();g.roundRect(M,y,w,h,24);g.clip();g.drawImage(i,(i.width-sw)*ax,(i.height-sh)*ay,sw,sh,M,y,w,h);g.restore();g.fillStyle=ink;
let x=M;for(const s of['주간 5개월','야간 6개월','각 30명','교육비 무료']){t(s,x,588,20);x+=170}
t('서울시 기술교육원',W-M-168,584,20);t('중부캠퍼스',W-M-168,608,20);
const L=o.lines||['봄에는',o.word],z0=316;const wd=(s,z)=>{g.font=`500 ${z}px Pw,P,sans-serif`;g.letterSpacing=-.085*z+'px';return g.measureText(s).width},all=o.lines?Math.min(z0,...L.map(s=>z0*w/wd(s,z0))):z0;L.forEach((s,k)=>{let z=all;g.font=`500 ${z}px Pw,P,sans-serif`;g.letterSpacing=-.085*z+'px';const m=g.measureText(s).width;if(m>w+1)z=z*w/m;t(s,M-z*.045,k?1160:868,z,'left',-.085)});
t(o.a||'교육비와 재료비를 받지 않습니다.',M,1254,25);t(o.b||'원서 1월 4일 ~ 2월 19일 예정',M,1290,25);t('한강진역 2번 출구',W/2,1254,25);t('걸어서 10분',W/2,1290,25);
g.strokeStyle=ink;g.lineWidth=5;g.lineCap=g.lineJoin='round';g.beginPath();g.roundRect(W-M-138,1224,136,68,34);g.stroke();g.lineWidth=8;g.beginPath();g.moveTo(W-M-112,1258);g.lineTo(W-M-28,1258);g.moveTo(W-M-44,1242);g.lineTo(W-M-28,1258);g.lineTo(W-M-44,1274);g.stroke()}
return{load,draw}})();
