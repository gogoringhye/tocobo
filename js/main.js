/* 메인 페이지: 배너 모션, 재생 제어, 상품 캐러셀 및 스와이프 */
'use strict';
renderCards($('#sale-products'),GROUPS.sale);
renderCards($('#skincare-products'),GROUPS.skin);
const slides=[
 {title:'NEW! Glow Skin<br>Apple Cushion',desc:'생기 넘치는 사과처럼 빛나는 애플광 쿠션',button:'애플광 쿠션 보러가기',id:'apple',image:'hero-apple.webp',color:'#ebe9e3'},
 {title:'Juicy Berry<br>Plumping Lip Oil',desc:'쥬시 베리 플럼핑 립 오일',button:'립 오일 보러가기',id:'lip-oil',image:'lip-oil.webp',color:'#ffe6eb'},
 {title:'Cica Calming<br>Skincare',desc:'시카 카밍 스킨케어',button:'시카 카밍 세럼 보러가기',id:'cica-serum',image:'cica-serum.webp',color:'#e1f5ef'},
 {title:'Vegan<br>Sun Care Duo',desc:'비건 선케어 듀오',button:'선케어 보러가기',id:'vegan-sun',image:'vegan-sun.webp',color:'#e7f4f9'}
];
const hero=$('#hero'), heroPhoto=$('#hero-bg'), heroCopy=$('.hero-copy',hero);
const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
const slideDuration=6500;
let slideIndex=0,slideTimer=0,remaining=slideDuration,started=0,progressAnim=null,userPaused=motionQuery.matches,hovered=false,focused=false;
// 사용자가 제공한 로컬 이미지로만 다음 배너를 미리 읽어 전환 시 깜빡임을 줄입니다.
const preloads=slides.map(s=>{const img=new Image();img.src=imgPath(s.image);return img});
const controls=$('.hero-controls',hero);
controls.insertAdjacentHTML('beforeend','<button type="button" class="hero-play" id="hero-play" aria-label="자동 재생 일시정지" title="자동 재생 제어">Ⅱ</button><span class="sr-only" id="hero-status" aria-live="polite"></span>');
hero.insertAdjacentHTML('beforeend','<div class="hero-progress" aria-hidden="true"><i></i></div>');
const playButton=$('#hero-play'),progress=$('.hero-progress i',hero);
function syncPlay(){playButton.textContent=userPaused?'▷':'Ⅱ';playButton.setAttribute('aria-label',userPaused?'자동 재생 시작':'자동 재생 일시정지');playButton.setAttribute('aria-pressed',String(userPaused))}
function stopAuto(){if(slideTimer){remaining=Math.max(0,remaining-(performance.now()-started));clearTimeout(slideTimer);slideTimer=0;}if(progressAnim)progressAnim.pause()}
function startAuto(){if(userPaused||hovered||focused||document.hidden||slideTimer)return;if(remaining<=0)remaining=slideDuration;started=performance.now();slideTimer=setTimeout(()=>{slideTimer=0;changeSlide(slideIndex+1,false);},remaining);if(!motionQuery.matches&&progress.animate){if(progressAnim)progressAnim.cancel();progressAnim=progress.animate([{transform:`scaleX(${1-remaining/slideDuration})`},{transform:'scaleX(1)'}],{duration:remaining,easing:'linear',fill:'forwards'})}}
function changeSlide(n,manual=true){stopAuto();if(progressAnim){progressAnim.cancel();progressAnim=null;}remaining=slideDuration;
 const next=(n+slides.length)%slides.length;if(next===slideIndex){startAuto();return;}const s=slides[next];
 // 이전 배너를 독립 레이어로 복제해 새 이미지와 교차 전환합니다.
 $$('.hero-outgoing',hero).forEach(el=>el.remove());let old;
 if(!motionQuery.matches&&heroPhoto.animate){const r=heroPhoto.getBoundingClientRect(),hr=hero.getBoundingClientRect();old=heroPhoto.cloneNode();old.removeAttribute('id');old.removeAttribute('fetchpriority');old.className='hero-outgoing';old.alt='';old.setAttribute('aria-hidden','true');const cs=getComputedStyle(heroPhoto);Object.assign(old.style,{left:(r.left-hr.left)+'px',top:(r.top-hr.top)+'px',width:r.width+'px',height:r.height+'px',objectPosition:cs.objectPosition});hero.insertBefore(old,heroCopy)}
 slideIndex=next;hero.classList.toggle('apple-hero',slideIndex===0);hero.style.backgroundColor=s.color;heroPhoto.src=imgPath(s.image);heroPhoto.alt=s.title.replace(/<br>/g,' ');$('#hero-title').innerHTML=s.title;$('#hero-description').textContent=s.desc;$('#hero-link').textContent=s.button;$('#hero-link').href='product.html?id='+s.id;$('#hero-current').textContent=slideIndex+1;
 if(manual)$('#hero-status').textContent=`${slideIndex+1} / ${slides.length} ${heroPhoto.alt}`;
 if(old){const outgoing=old.animate([{opacity:1},{opacity:0}],{duration:560,easing:'ease-out'});outgoing.onfinish=()=>old.remove();heroPhoto.getAnimations().forEach(a=>a.cancel());heroPhoto.animate([{opacity:.4,transform:'scale(1.025)'},{opacity:1,transform:'scale(1)'}],{duration:650,easing:'cubic-bezier(.2,.65,.25,1)'});Array.from(heroCopy.children).forEach((el,i)=>{el.getAnimations().forEach(a=>a.cancel());el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:450,delay:i*65,easing:'ease-out',fill:'backwards'})})}startAuto();
}
$('#hero-prev').addEventListener('click',()=>changeSlide(slideIndex-1));$('#hero-next').addEventListener('click',()=>changeSlide(slideIndex+1));playButton.addEventListener('click',()=>{userPaused=!userPaused;syncPlay();if(userPaused)stopAuto();else{focused=false;startAuto()}});
hero.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;stopAuto()}});hero.addEventListener('pointerleave',()=>{hovered=false;startAuto()});hero.addEventListener('focusin',e=>{if(e.target!==playButton){focused=true;stopAuto()}});hero.addEventListener('focusout',e=>{if(!hero.contains(e.relatedTarget)){focused=false;startAuto()}});document.addEventListener('visibilitychange',()=>document.hidden?stopAuto():startAuto());motionQuery.addEventListener('change',e=>{if(e.matches){userPaused=true;stopAuto();syncPlay()}});syncPlay();startAuto();
// 첫 화면의 카피도 순서대로 나타나게 하되 모션 감소 설정을 존중합니다.
if(!motionQuery.matches&&heroPhoto.animate){Array.from(heroCopy.children).forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:550,delay:80+i*85,easing:'ease-out',fill:'backwards'}))}
// 화살표와 터치 스와이프로 상품을 순환하고 각 카드에 짧은 방향 모션을 적용합니다.
const carousels={suncare:{ids:GROUPS.sun,offset:0},lip:{ids:GROUPS.lip,offset:0}};
const mobile=matchMedia('(max-width:767px)');
function renderCarousel(key,direction=0){let c=carousels[key],n=mobile.matches?2:4,el=$('#'+key+'-products');renderCards(el,Array.from({length:Math.min(n,c.ids.length)},(_,i)=>c.ids[(i+c.offset)%c.ids.length]));if(direction&&!motionQuery.matches&&el.animate)el.animate([{opacity:.45,transform:`translateX(${direction*18}px)`},{opacity:1,transform:'translateX(0)'}],{duration:360,easing:'cubic-bezier(.22,.7,.25,1)'});}
function moveCarousel(key,step){let c=carousels[key];c.offset=(c.offset+step+c.ids.length)%c.ids.length;renderCarousel(key,step)}
Object.keys(carousels).forEach(key=>renderCarousel(key));mobile.addEventListener('change',()=>Object.keys(carousels).forEach(key=>renderCarousel(key)));
$$('[data-carousel]').forEach(b=>b.addEventListener('click',()=>moveCarousel(b.dataset.carousel,Number(b.dataset.step))));
function bindSwipe(el,move){let x=0,y=0;el.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{if(!e.changedTouches.length)return;let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)move(dx<0?1:-1)},{passive:true});}
bindSwipe(hero,step=>changeSlide(slideIndex+step));Object.keys(carousels).forEach(key=>bindSwipe($('#'+key+'-products'),step=>moveCarousel(key,step)));
