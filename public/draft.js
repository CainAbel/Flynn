// Hand-authored storyboard. Edits apply to one shot of one draft only.
(() => {
  const root=document.querySelector('.paperroom');
  const shots=root.querySelector('.story-panels');
  const change=root.querySelector('#draft-change');
  const approve=root.querySelector('#draft-ok');
  const notes=root.querySelector('.shot-direction');
  const status=root.querySelector('output');
  const calm=matchMedia('(prefers-reduced-motion:reduce)');
  const angles=[...root.querySelectorAll('.angle button')];
  const ink='#262229', paper='#f6e0b3', seal='#e46b38';
  const fill=(d,f=paper)=>'<path d="'+d+'" fill="'+f+'"/>';
  const lines=d=>fill(d,'none');
  const ring=(x,y,r,f=paper)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
  const glyph=(x,y,txt,size=13,c=ink)=>'<text x="'+x+'" y="'+y+'" stroke="none" fill="'+c+'" font-size="'+size+'" font-weight="650" text-anchor="middle">'+txt+'</text>';
  const letter=fill('M-42-24 42-25 42 25-43 25Z')+lines('M-40 24 0-7 41 23')+
    fill('M-42-24 0 6 42-25Z','#ebca96')+ring(0,4,7,seal)+ring(-1,4,4,seal);
  const stamp=ring(0,0,26)+ring(0,0,21)+fill('M-29 -8H29V9H-29Z',seal)+glyph(0,5,'明日',12);
  const idCard=fill('M-22-30H22V30H-22Z')+lines('M-8-25H8 M-14 16H14M-14 21H4')+
    ring(0,-10,6,ink)+fill('M-11 9Q0-11 11 9Z',ink);
  const group=(pos,art)=>'<g transform="'+pos+'">'+art+'</g>';
  const art={
    pile:group('translate(55 40) rotate(-16) scale(.86)',letter)+group('translate(60 47) rotate(6)',letter)+lines('M8 27V14L24 9M96 12L107 18 108 28'),
    drop:fill('M8 9H112V32H8Z','#62544c')+fill('M16 17H104V25H16Z',ink)+group('translate(62 46) rotate(3)',letter)+lines('M12 46 9 58M101 56 106 69'),
    date:group('translate(55 42) rotate(-12) scale(1.2)',stamp)+lines('M89 30Q98 26 108 29 M91 37Q101 34 110 37M92 44Q100 41 110 44'),
    turn:group('translate(58 44) rotate(12) scale(1.3)',letter)+lines('M9 8Q51 -6 98 16'),
    returned:group('translate(60 43) rotate(9)',letter)+group('translate(60 42) rotate(-16)',fill('M-33 -12H33V12H-33Z',seal)+glyph(0,5,'查无此人',14)),
    pen:group('translate(49 51) rotate(-9)',fill('M-41-22H42V22H-41Z')+glyph(-6,5,'查无此',15))+fill('M99 4 111 16 73 54 60 57 63 43Z',seal)+lines('M63 43 73 54M69 48 104 10'),
    lock:fill('M21-1H102V93H21Z','#b6a682')+fill('M32 7H90V93H32Z','#514e49')+ring(79,53,4)+fill('M40 15H80V29H40Z',seal)+glyph(60,25,'拒绝',10),
    badge:group('translate(60 42) rotate(9)',idCard)+lines('M22 12 98 71M100 12 23 71').replace('fill="none"','stroke-width="5" stroke="'+seal+'" fill="none"'),
    cities:group('translate(39 32) rotate(-13) scale(.86)',stamp)+group('translate(78 54) rotate(12) scale(.88)',stamp)+glyph(40,69,'杭州',10)+glyph(82,20,'上海',10),
    blank:ring(60,43,34)+ring(60,43,28)+glyph(60,36,'明日',15)+lines('M37 46H84M42 56H79').replace('fill="none"','stroke-dasharray="3 4" fill="none"'),
    zoom:group('translate(47 36) scale(1.15)',stamp)+ring(52,36,29,'none')+fill('M69 59 76 52 100 72 93 79Z',seal),
    open:fill('M15 33 60 5 105 33 104 73 15 73Z','#bc8d66')+fill('M26 18H94V58H26Z')+glyph(60,40,'明日')+fill('M15 33 60 56 105 33V73H15Z')+lines('M15 73 52 52 M105 73 68 52'),
    time:ring(60,42,34)+ring(60,42,30)+lines('M60 15V42L78 51 M60 66V70M34 42H38 M82 42H86')+ring(60,42,3,seal)+glyph(75,29,'?',14),
    choose:group('translate(32 42) rotate(-9) scale(.52)',letter)+ring(88,43,20)+lines('M88 28V43L98 49')+glyph(60,68,'?',16)
  };
  const scenes=[
    [['来信','pile','信堆里，露出一封写给邮差自己的信。','drop','只拍投信口。一封没有寄件人的信滑出来。'],
     ['退回','returned','退信章落下，盖住收件人的名字。','pen','停在笔尖，邮差迟迟没有写完最后一个字。'],
     ['次日','lock','第二天，邮局的门拒绝了他。','badge','切到工牌特写，读卡器亮起红灯。']],
    [['翻面','turn','先看信封背面，找邮戳在哪里。','pile','拉远，交代这封信和一叠普通信件的位置。'],
     ['对照','cities','并排比较两封普通信的寄件地。','zoom','放大普通信上的邮戳边缘。'],
     ['空白','blank','地名的位置空着，画面停一拍。','date','只留下写着明日的日期栏。']],
    [['收到','drop','让观众从邮差的视角收到这封信。','pile','让这封信先被埋在其他信里。'],
     ['日期','date','突出明日的邮戳。','time','切到墙上的钟，强调还没过零点。'],
     ['决定','choose','停在信和时钟之间，把选择留给观众。','open','停在开封的一刻，保留信里的秘密。']]
  ];
  const state=scenes.map(()=>({shot:1,edits:[0,0,0],ok:false}));
  let current=angles.findIndex(a=>a.getAttribute('aria-pressed')==='true');
  const saved=new URLSearchParams(location.search).get('cuts');
  if(location.hash==='#minip' && /^[01]{3}$/.test(saved))state[current].edits=saved.split('').map(Number);
  const frames=scenes[0].map((_,i)=>{
    const frame=document.createElement('button');
    frame.type='button';
    frame.onclick=()=>{state[current].shot=i;render()};
    shots.append(frame);return frame;
  });
  function render(){
    const {shot,edits,ok}=state[current];
    root.querySelector('.oh-status span').textContent='0'+(current+1)+' / 03';
    root.dataset.edits=edits.join('');
    root.dataset.approved=String(ok);
    frames.forEach((frame,i)=>{
      const scene=scenes[current][i];
      const name=scene[1+2*edits[i]];
      frame.setAttribute('aria-pressed',String(shot===i));
      if(frame.dataset.pic===name)return;
      frame.dataset.pic=name;
      frame.innerHTML='<svg viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#cfac79"/><g fill="none" stroke="'+ink+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.2">'+art[name]+'</g></svg><span>0'+(i+1)+'　'+scene[0]+'</span>';
      if(!calm.matches)frame.firstChild.animate([{opacity:.35,transform:'rotate(-3deg) translateY(8px)'},{opacity:1,transform:'none'}],{duration:265,easing:'ease-out'});
    });
    notes.textContent=scenes[current][shot][2+2*edits[shot]];
    change.disabled=ok;
    change.textContent=edits[shot]?'还原这一镜':'只改这一镜';
    approve.textContent=ok?'继续修改':'确认开场';
    approve.setAttribute('aria-pressed',String(ok));
    const n=edits.reduce((a,b)=>a+b);
    status.textContent=ok?'开场已确认 · 本页预览':n?'已改 '+n+' 镜 · 其余镜头保留':'待审核 · 选择镜头试改';
  }
  change.onclick=()=>{const row=state[current];row.edits[row.shot]^=1;render()};
  approve.onclick=()=>{state[current].ok=!state[current].ok;render()};
  angles.forEach((button,i)=>button.addEventListener('click',()=>{current=i;render()}));
  render();
  if(location.hash==='#minip')requestAnimationFrame(()=>root.closest('section').scrollIntoView({block:'start',behavior:'instant'}));
})();
