import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const file=(...p)=>path.join(root,...p);
const read=p=>fs.readFileSync(p,'utf8');
export function check({advisory=false}={}){
  const issues=new Set(), warn=s=>issues.add(s);
  const window={};
  for(const name of ['index','projects-extra','certificates','recommendations','i18n-en'])
    vm.runInNewContext(read(file('src/app/data',name+'.js')),{window},{timeout:3000});
  const en=window.PORTFOLIO_I18N.en.data, data=window.PORTFOLIO_DATA;
  const projects=data.projects, certs=window.PORTFOLIO_CERTIFICATES;
  if(!fs.existsSync(file(data.owner.photo))) warn('Foto de perfil ausente');
  for(const p of projects) if(!en.projects[p.id]) warn('Projeto sem versão EN: '+p.id);
  const missing=(s)=>!s || !String(s).trim();
  function translate(id,pt,eng,keys){
    for(const key of keys) if(pt[key]?.length && (missing(eng?.[key]) || (Array.isArray(pt[key]) && eng[key].length!==pt[key].length))) warn(id+' sem tradução EN de '+key);
  }
  translate('Perfil',data.owner,en.owner,['role','bio','bioLong','location']);
  for(const group of ['timeline','education','stats']) data[group].forEach((p,i)=>translate(group+' '+i,p,en[group]?.[i],['desc','role','company','achievements','title','description','label']));
  for(const list of [projects,certs]){
    const ids=new Set();
    for(const p of list){
      if(ids.has(p.id)) warn('ID duplicado: '+p.id);
      ids.add(p.id);
      if(p.example) warn('Exemplo: '+p.id);
      if(list===projects){
        if(!p.tags?.some(t=>t.trim())) warn(p.id+' sem tags');
        if(p.kind==='repo' && !/^https:\/\/github\.com\/[^/]+\/[^/]+/.test(p.github||'')) warn(p.id+' sem URL confirmada do GitHub');
        const tr=en.projects[p.id];
        translate(p.id,p,tr,['desc','longDesc','status','categoryLabel','galleryLabels']);
        if(p.case) translate(p.id,p.case,tr?.case,['role','team','problem','solution','decisions','result']);
      }else{
        if(!fs.existsSync(file('assets/certificados',p.id))) warn(p.id+' sem pasta');
        translate(p.id,p,en.certs[p.id],['title','kind','summary','learned','statusLabel']);
        if(p.photos?.length && en.certs[p.id]?.photoCaptions?.length!==p.photos.length) warn(p.id+' sem legendas EN');
        for(const id of p.projects||[]) if(!projects.some(q=>q.id===id)) warn(p.id+' referencia projeto ausente '+id);
      }
      for(const img of [p.cover,...(p.gallery||[]),...(p.photos||[]).map(x=>x.src)]) if(img && !fs.existsSync(file(img))) warn('Imagem ausente: '+img);
    }
  }
  window.PORTFOLIO_RECS.forEach((r,i)=>{if(r.example) warn('Recomendação de exemplo '+(i+1));});
  if(fs.existsSync(file('INVENTARIO.md'))) for(const row of read(file('INVENTARIO.md')).split('\n')){
    const [,folder,,,doc]=row.split('|').map(s=>s.trim());
    if(!['sim','não'].includes(doc)) continue;
    const dir=file('projetos',folder);
    if(!fs.existsSync(dir)||!fs.readdirSync(dir).some(n=>/^readme\.md$/i.test(n))) warn('README ausente: '+folder);
  }
  const dist=file('dist');
  if(fs.existsSync(dist)) for(const name of fs.readdirSync(dist,{recursive:true})){
    if(!name.endsWith('.html')) continue;
    const html=read(path.join(dist,name));
    for(const [,link] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
      if(/^(?:[a-z]+:|\/\/)/i.test(link)) continue;
      const [url,hash]=link.split('#');
      const dest=url.split('?')[0];
      let target=dest?path.resolve(dist,path.dirname(name),decodeURIComponent(dest)):path.join(dist,name);
      if(target!==dist && !target.startsWith(dist+path.sep)){warn(name+' → '+link);continue;}
      if(fs.statSync(target,{throwIfNoEntry:false})?.isDirectory()) target=path.join(target,'index.html');
      if(!fs.existsSync(target)|| (hash && target.endsWith('.html') && !read(target).includes('id="'+hash+'"'))) warn(name+' → '+link);
    }
  }else warn('Gere dist com node tools/build.mjs');
  const pending=file('PENDENCIAS.md'), marker='## Verificação automática';
  const manual=fs.existsSync(pending)?read(pending).split(marker)[0].trimEnd():'# Pendências';
  fs.writeFileSync(pending,manual+'\n\n'+marker+'\n\n'+([...issues].map(x=>'- '+x).join('\n')||'Sem alertas.')+'\n');
  for(const issue of issues) console.warn('• '+issue);
  console.log(issues.size+' alerta(s), '+projects.length+' projetos e '+certs.length+' cartas.');
  if(issues.size && !advisory) process.exitCode=1;
}
if(path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) check();
