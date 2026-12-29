// Single-topic reading. Existing links to projects, skills, films and minip
// share the same archive, but a visit only exposes the requested section.
(() => {
  function select() {
    const key=location.hash.slice(1);
    const shelf=key==='about'||key==='path'?'path':
      key==='skill-creative'?'industries':
      key==='skills'||key.startsWith('skill-')?'skills':
      key==='industries'||key.startsWith('field-')?'industries':
      key==='minip'?'minip':key.startsWith('channel')?'channel':
      key==='films'||key.startsWith('film-')?'films':'projects';
    const names={projects:'产品项目',skills:'能力地图',industries:'业务领域',path:'职业经历',channel:'个人账号',films:'短片放映室',minip:'minip'};
    const node=document.documentElement;
    const changed=node.dataset.shelf && node.dataset.shelf!==shelf;
    node.dataset.shelf=shelf;
    document.title=names[shelf]+' · Flynn';
    if(changed)window.scrollTo({top:0,behavior:'instant'});
  }
  select();
  addEventListener('hashchange',select);
})();
