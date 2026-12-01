const config=JSON.parse(document.getElementById('project-config').textContent);
for(const [id,url,label] of [['paper-link',config.paperUrl,'Paper'],['code-link',config.codeUrl,'Code']]){if(url){const a=document.getElementById(id);a.href=url;a.textContent=label;a.classList.remove('disabled');a.removeAttribute('aria-disabled')}}
for(const [key,id] of [['demo','demo-video'],['method','method-video'],['reconstruction','reconstruction-video']]){if(config.videos[key]){const v=document.getElementById(id);v.querySelector('source').dataset.src=config.videos[key]}}
// Keep the full-quality room and Three.js off the initial loading path.
if(config.room?.modelUrl){
 const host=document.getElementById('room-viewer');
 const button=document.createElement('button');button.type='button';button.className='pill';button.textContent='Explore the 3D room';
 host.querySelector('.room-note').append(button);
 button.onclick=async()=>{
  button.disabled=true;button.textContent='Loading room…';
  try{const m=await import('./room-viewer.js?v=20261201-lazy');await m.mountRoom(host,config.room)}
  catch(error){console.error('Room initialization failed:',error);const note=document.createElement('p');note.setAttribute('role','status');note.textContent='The room could not load. Please reload and try again; Three.js requires access to cdn.jsdelivr.net.';host.append(note);if(button.isConnected){button.disabled=false;button.textContent='Retry loading room'}}
 };
}
const inventory=await fetch('./asset-inventory.json',{signal:AbortSignal.timeout(12000)}).then(r=>{if(!r.ok)throw Error('Cannot load video inventory');return r.json()}).catch(error=>{console.error(error);return []});
for(const domain of ['sim','real']){
 const panel=document.getElementById(`matrix-${domain}`),rows=inventory.filter(a=>a.path.startsWith(`assets/videos/${domain}-`));
 function figure(a){const fig=document.createElement('figure'),v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='none';v.dataset.src=a.path;v.poster=a.poster||a.path.replace('videos/','images/').replace('.mp4','-poster.jpg');v.setAttribute('aria-label',(a.task||domain)+' '+(a.label||'rollout'));const cap=document.createElement('figcaption');cap.textContent=a.label||a.role.split(': ').slice(1).join(': ').replace(/^\d+_/,'').replaceAll('_',' ');fig.append(v,cap);return fig}
 if(domain==='sim'){
  panel.classList.add('task-rollout-grid');for(const task of ['PickUpPen','PourWater','DumpTrash','ChargeEarphone']){const group=document.createElement('section');group.className='task-rollout-group';const heading=document.createElement('h3');heading.textContent=task;const examples=document.createElement('div');examples.className='task-examples';rows.filter(a=>a.task===task).forEach(a=>examples.append(figure(a)));group.append(heading,examples);panel.append(group)}
 }else rows.forEach(a=>panel.append(figure(a)));
}
const tabs=[...document.querySelectorAll('[role=tab]')];function select(tab){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;const panel=document.getElementById(t.getAttribute('aria-controls'));panel.hidden=!active;if(!active)panel.querySelectorAll('video').forEach(v=>v.pause())})}tabs.forEach((t,i)=>{t.onclick=()=>select(t);t.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;select(tabs[next]);tabs[next].focus()}}});
// Avoid multiple simultaneous narration tracks without autoplaying any media.
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO')document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})},true);
if(config.bibtex){document.getElementById('citation-status').hidden=true;const pre=document.getElementById('bibtex');pre.textContent=config.bibtex;pre.hidden=false;const button=document.getElementById('copy-citation');button.hidden=false;button.onclick=async()=>{try{await navigator.clipboard.writeText(config.bibtex);document.getElementById('copy-status').textContent='Citation copied.'}catch{document.getElementById('copy-status').textContent='Select and copy the citation above.'}}}

// Posters remain visible; no video bytes are requested until Play is pressed.
for(const video of document.querySelectorAll('video')){
 video.preload='none';
 const shell=document.createElement('div');shell.className='media-shell';
 video.before(shell);shell.append(video);
 const button=document.createElement('button');button.type='button';button.className='media-play';button.textContent='▶ Play video';button.setAttribute('aria-label',video.getAttribute('aria-label')||'Play video');shell.append(button);
 button.onclick=()=>{
  for(const source of video.querySelectorAll('source[data-src]')){source.src=source.dataset.src;delete source.dataset.src}
  if(video.dataset.src){video.src=video.dataset.src;delete video.dataset.src}
  button.remove();video.load();video.play().catch(error=>console.info('Use video controls to start playback:',error));
 };
}
