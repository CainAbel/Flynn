// An offline walkthrough. Every input is a fixed, fictional portfolio example.
(() => {
  const root=document.querySelector('#minip .mp');
  if(!root)return;
  const body=root.querySelector('.mp-stage');
  const matrix=body.innerHTML;
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const stages=['matrix','workflow','review','plan','scheduled'];
  const labels=['矩阵分工','选择工作流','素材与成品','代发布排期','等待回执'];
  const device=root.querySelector('.mp-device');
  const count=root.querySelector('.mp-step');
  const task=document.createElement('span');
  task.className='mp-task';
  task.setAttribute('role','status');
  count.before(task);
  const accounts={
    night:{
      name:'夜拍课堂',title:'夜景的路灯为什么总是白一片？',type:'图文',
      question:'「拍夜景时，怎么保住路灯的颜色？」',
      match:'新手想在现场照着调参数。我选了逐步图解，读者能停在任一步，对着自己的相机试。',
      steps:['挑选同机位样片','标注曝光差异','排成图文教程'],
      source:'桥边夜景原片、机内曝光记录',cut:'原片与降低曝光后的画面并排，标出路灯细节。',
      post:'先锁定机位，再逐档降低曝光。放大看灯罩，找到刚能看清边缘的那一张。'
    },
    trail:{
      name:'户外实测',title:'走同一段山路，防抖差多少？',type:'短片',
      question:'「边走边拍，开防抖真的有用吗？」',
      match:'徒步者想看走动时的画面有多稳。我选了分屏短片，同一段路、同样的步速才容易看出差别。',
      steps:['核对两组原片','对齐落脚时刻','合成分屏短片'],
      source:'山脊步道原片、防抖开关记录',cut:'用同一块路标对齐两段画面，左侧关闭防抖，右侧开启。',
      post:'先看远处的山脊线，再看近处的路标。脚落地的那一刻，哪一边的画面跳得更明显？'
    }
  };
  const slots=['周五 18:30','周六 10:00'];
  const params=new URLSearchParams(location.search);
  const arg=k=>params.getAll(k).length===1?params.get(k):null;
  const valid=location.hash==='#minip' && Object.hasOwn(accounts,arg('account')) && stages.includes(arg('stage'));
  let stage=valid?arg('stage'):'matrix',account=stage==='matrix'?null:arg('account');
  let slot=valid && ['plan','scheduled'].includes(stage) && arg('slot')==='sat'?1:0;
  window.decorateMini=dest=>{
    if(stage==='matrix')return;
    dest.searchParams.set('account',account);
    dest.searchParams.set('stage',stage);
    if(slot && ['plan','scheduled'].includes(stage))dest.searchParams.set('slot','sat');
  };
  function controls(label,next,back='matrix'){
    return '<div class="mp-actions"><button type="button" data-back="'+back+'">'+(back==='matrix'?'换个账号':'上一步')+'</button><button type="button" data-next="'+next+'">'+label+'</button></div>';
  }
  function view(s){
    if(s==='matrix')return matrix;
    const a=accounts[account];
    const cover=`<div class="mp-source"><img width="116" height="87" src="./media/minip-${account}.svg" alt="">
      <div><small>光屿相机　/　${a.name}</small><h3>${a.title}</h3></div></div>`;
    if(s==='workflow')return cover+`
      <div class="mp-panel"><small>观众提问</small><p>${a.question}</p>
      <h4>${a.type}工作流</h4><p>${a.match}</p>
      <ol>${a.steps.map(x=>'<li>'+x+'</li>').join('')}</ol></div>`+controls('确认账号并制作'+a.type,'review');
    if(s==='review')return cover+`
      <div class="mp-panel">
        <div class="mp-file"><small>账号素材</small><span>${a.source}<br><em>已核对本号使用授权</em></span></div>
        <div class="mp-file"><small>${a.type}版本</small><span>${a.cut}</span></div>
        <div class="mp-file"><small>发布文案</small><span>${a.post}</span></div>
        <p class="mp-state">模拟转入正式账号 · 待人工签审</p>
      </div>`+controls('签审这版内容','plan','workflow');
    if(s==='plan')return cover+`
      <div class="mp-panel">
        <small>正式账号 · ${a.type}已签审</small>
        <h4>安排代发布</h4>
        <p>把这版${a.type}和文案交给代发人。选一个时间，加入本地排期。</p>
        <div class="mp-times" data-slot="${slot}" role="group" aria-label="选择代发时间">${slots.map((t,i)=>'<button type="button" data-time="'+i+'" aria-pressed="'+(slot===i)+'">'+t+'</button>').join('')}</div>
        <p class="mp-state">演示不会连接平台或发送内容</p>
      </div>`+controls('模拟加入排期','scheduled','review');
    return cover+`
      <div class="mp-panel"><small>本地代发布日历</small>
      <h4>${slots[slot]} · 已排期</h4>
      <p>${a.name}的${a.type}已进入队列。代发人还需在平台手动发布，回填链接或发布记录后，才能核实上线。</p>
      <p class="mp-state">待发布 · 尚无回执</p></div>`+controls('重看账号矩阵','matrix','plan');
  }
  // Read the current frame before interrupting a transition so reversing a
  // choice starts with the same picture at exactly its visible position.
  const moves=new Set();
  const enter='cubic-bezier(.23,1,.32,1)';
  const travel='cubic-bezier(.32,.72,0,1)';
  const thumbnail=()=>body.querySelector(stage==='matrix'
    ? '.mp-choices [data-account="'+account+'"] img' : '.mp-source img');
  function animate(el,frames,duration,delay=0,easing=enter){
    const move=el.animate(frames,{duration,delay,easing,fill:'backwards'});
    moves.add(move);
    move.onfinish=()=>moves.delete(move);
    return move;
  }
  function stop(){
    moves.forEach(m=>m.cancel());
    moves.clear();
    root.querySelector('.mp-flight')?.remove();
    body.querySelector('[data-lifting]')?.removeAttribute('data-lifting');
  }
  calm.addEventListener('change',stop);
  function lift(from,frame){
    const target=thumbnail();
    const to=target.getBoundingClientRect();
    const pic=target.cloneNode();
    pic.alt='';
    pic.className='mp-flight';
    Object.assign(pic.style,{left:(to.left-frame.left-root.clientLeft)+'px',
      top:(to.top-frame.top-root.clientTop)+'px',width:to.width+'px',height:to.height+'px'});
    root.append(pic);
    target.dataset.lifting='';
    const dx=from.left-to.left,dy=from.top-to.top;
    const flight=animate(pic,[
      {transform:`translate(${dx}px,${dy}px) scale(${from.width/to.width},${from.height/to.height})`},
      {transform:'none'}
    ],345,0,travel);
    flight.onfinish=()=>{
      moves.delete(flight);
      pic.remove();
      target.removeAttribute('data-lifting');
    };
  }
  function reveal(el,delay=0,shift=7){
    animate(el,[{opacity:0,transform:'translateY('+shift+'px)'},{opacity:1,transform:'none'}],225,delay);
  }
  function render(s,event){
    const idx=stages.indexOf(s);
    const prior=stages.indexOf(stage);
    const motion=event && event.detail>0 && !calm.matches;
    const changeAccount=idx===0 || prior===0;
    const before=motion && root.getBoundingClientRect();
    const current=motion && thumbnail();
    const airborne=motion && root.querySelector('.mp-flight');
    const oldPic=motion && (airborne?.src===current.src ? airborne : current).getBoundingClientRect();
    const actions=motion && body.querySelector('.mp-actions')?.getBoundingClientRect();
    stop();
    stage=s;
    root.dataset.stage=s;
    root.dataset.account=idx>0?account:'';
    device.textContent=idx<2?'Plugin':'Web 看板';
    task.textContent=labels[idx];
    count.textContent='0'+(idx+1)+' / 05';
    root.querySelectorAll('.mp-foot i').forEach((el,i)=>el.classList.toggle('on',i<=idx));
    if(event || idx>0)body.innerHTML=view(s);
    if(!event)return;
    const heading=body.querySelector('h3');
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
    const frame=root.getBoundingClientRect();
    if(motion){
      const buttons=body.querySelector('.mp-actions');
      const shift=idx>prior?8:-8;
      if(changeAccount || Math.abs(oldPic.top-thumbnail().getBoundingClientRect().top)>1){
        lift(oldPic,frame);
      }
      if(changeAccount){
        reveal(body.querySelector(idx===0?'.mp-source':'.mp-source div'),55);
        if(idx===0){
          reveal(body.querySelector('.mp-prompt'),85);
          body.querySelectorAll('.mp-choices button').forEach(btn=>{
            if(btn.dataset.account!==account)reveal(btn,90);
            else btn.querySelectorAll('strong,span,b').forEach(node=>reveal(node,70));
          });
        }
      }
      if(buttons){
        body.querySelectorAll('.mp-panel > *').forEach((row,i)=>{
          // A time choice stays under the finger even on rapid taps.
          reveal(row,(changeAccount?72:0)+i*23,row.matches('.mp-times')?0:shift);
        });
        if(!actions)reveal(buttons,120);
        else{
          const delta=actions.top-buttons.getBoundingClientRect().top;
          animate(buttons,[{transform:'translateY('+delta+'px)'},{transform:'none'}],265,0,travel);
        }
      }
      if((idx<2)!==(prior<2))reveal(device,0,shift);
      reveal(task,0,shift);
      if(Math.abs(before.height-frame.height)>1){
        animate(root,[{height:before.height+'px'},{height:frame.height+'px'}],265,0,travel);
      }
    }
    if(frame.top<68 || (frame.bottom>innerHeight-8 && frame.height<innerHeight-84)){
      root.scrollIntoView({block:'start',behavior:motion?'smooth':'instant'});
    }
  }
  root.addEventListener('click',e=>{
    const el=e.target.closest('button');
    if(!el)return;
    const d=el.dataset;
    if(d.account){account=d.account;slot=0;render('workflow',e);}
    else if(d.time!==undefined){
      slot=Number(d.time);
      el.parentElement.dataset.slot=d.time;
      root.querySelectorAll('[data-time]').forEach(t=>t.setAttribute('aria-pressed',String(t===el)));
    }else if(d.next||d.back)render(d.next||d.back,e);
  });
  render(stage);
  if(!calm.matches && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      observer.disconnect();
      root.classList.add('mp-seen');
    },{threshold:.18});
    observer.observe(root);
  }
})();
