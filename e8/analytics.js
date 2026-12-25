(()=>{
const id='G-QTEYF8JGFK', q=new URLSearchParams(location.search), debug=q.get('debug')==='1';
const live=location.origin==='https://vipermo15-dotcom.github.io' && location.pathname.startsWith('/cgd-recruit-landing/') && /^G-[A-Z0-9]+$/.test(id) && !debug;
const campaign={}, key='cgd_stats_2027';
for(const k of ['source','medium','campaign','content']){
 const val=q.get('utm_'+k);
 if(val && /^[a-z0-9_-]{1,60}$/i.test(val)) campaign['campaign_'+k]=val;
}
let enabled=false;
function tag(){window.dataLayer.push(arguments)}
function send(event,data={}){
 const values={...campaign,...data};
 if(debug){console.info(event,values);window.cgdDebug.push({event,...values})}
 if(enabled)tag('event',event,values);
}
if(debug)window.cgdDebug=[];
function start(){
 if(live){
  enabled=true;window.dataLayer=window.dataLayer||[];
  tag('js',new Date());
  tag('config',id,{...campaign,send_page_view:false,page_location:location.origin+location.pathname,page_referrer:document.referrer?new URL(document.referrer).origin:'',allow_google_signals:false,allow_ad_personalization_signals:false});
  const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(script)
 }
 send('page_view')
}
if(live){
 let saved;try{saved=localStorage.getItem(key)}catch{}
 const box=document.createElement('div');
 box.style.cssText='position:relative;z-index:25;background:#fff;color:#23201c;padding:15px;text-align:center;font:15px/1.6 sans-serif';
 document.body.prepend(box);
 function show(){box.innerHTML='방문 경로와 영상 이용, 문의·접수 클릭 통계에 Google Analytics 쿠키를 사용해도 될까요? 거부해도 이용할 수 있습니다. <button type="button">허용</button> <button type="button">거부</button>';
 box.querySelectorAll('button').forEach((b,i)=>{b.style.cssText='background:#24211e;color:white;padding:10px 15px';b.onclick=()=>{try{localStorage.setItem(key,i?'no':'yes')}catch{}if(enabled&&i){window['ga-disable-'+id]=true;location.reload();return}if(!i&&!enabled)start();box.hidden=true}})}
 if(saved==='yes')start();if(saved)box.hidden=true;else show();
 const edit=document.createElement('button');edit.textContent='방문 통계 설정';edit.style.cssText='display:block;margin:12px auto;padding:10px';edit.onclick=()=>{show();box.hidden=false;box.scrollIntoView()};document.body.append(edit)
}else if(debug)start();else return;
document.querySelectorAll('details').forEach((d,i)=>d.addEventListener('toggle',()=>{if(d.open)send('faq_open',{faq_number:i+1})}));
function clicked(e){
 const a=e.target.closest('a,button');if(!a)return;
 const h=a.getAttribute('href')||'';
 if(h.includes('jb.seoultechedu.kr/apply.php'))send('apply_click');
 else if(h.startsWith('tel:'))send('phone_click');
 else if(a.dataset.channel)send('channel_click',{channel:a.dataset.channel});
 else if(a.dataset.t)send('chapter_select',{chapter_second:+a.dataset.t});
 else if(['#day','#night','#apply','#faq','#agent'].includes(h))send('section_select',{section_name:h.slice(1)});
}
document.addEventListener('click',clicked,true);document.addEventListener('auxclick',e=>{if(e.button===1)clicked(e)},true);
for(const v of document.querySelectorAll('video[controls]')){
let state;
function update(){
 if(!state||!v.duration||state.src!==v.src)return;
 let n=0;for(let i=0;i<v.played.length;i++)n+=v.played.end(i)-v.played.start(i);
 state.pct=Math.min(100,Math.floor(100*n/v.duration));
 for(const milestone of [25,50,75])if(state.pct>=milestone&&state.last<milestone){state.last=milestone;send('film_progress',{...state.data,percent:milestone})}
}
function exit(){if(state){send('film_exit',{...state.data,percent:state.pct});state=null}}
v.addEventListener('playing',()=>{if(state?.src===v.src)return;exit();state={src:v.src,data:{film_name:v.src.split('/').pop()},pct:0,last:0};send('film_start',state.data)});
v.addEventListener('timeupdate',update);
v.addEventListener('loadstart',()=>{if(state&&state.src!==v.src)exit()});
v.addEventListener('ended',()=>{update();if(state?.pct>=95){send('film_complete',state.data);state=null}else exit()});
window.addEventListener('pagehide',()=>{update();exit()})
}
})();
