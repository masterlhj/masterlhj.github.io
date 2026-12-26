// 설치 버튼과 오프라인 저장
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
{const p=document.createElement('p'),alone=matchMedia('(display-mode:standalone)').matches||navigator.standalone;p.style.marginTop='8px';
if(!alone){document.querySelector('header .w').insertBefore(p,document.getElementById('nav'));
if(/iphone|ipad/i.test(navigator.userAgent))p.textContent='앱으로 설치: 공유 버튼 → 홈 화면에 추가';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();const b=document.createElement('button');b.className='btn';b.textContent='앱 설치';b.onclick=async()=>{b.disabled=true;await e.prompt();p.remove()};p.replaceChildren(b)});
addEventListener('appinstalled',()=>p.remove())}}
