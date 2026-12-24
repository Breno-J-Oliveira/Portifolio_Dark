import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = path.join(root,'src/app/data');
export function create(type) {
  const [name, flag, rarity = 'epic', ...rest] = process.argv.slice(2);
  const project = type === 'project';
  const id = name?.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  if (!id || id.length > 90 || /^(con|prn|aux|nul|com\d|lpt\d|constructor|prototype)$/.test(id)
      || rest.length || (flag && (project || flag !== '--rarity' || !process.argv[4])) || !['epic','uncommon'].includes(rarity))
    throw Error('Use new-project.mjs "Nome" ou new-certificate.mjs "Título" --rarity epic|uncommon');
  const files = ['index','projects-extra','certificates','i18n-en'];
  const source = Object.fromEntries(files.map(f=>[f,fs.readFileSync(path.join(data,f+'.js'),'utf8')]));
  function read() {
    const window = {};
    for (const f of files) vm.runInNewContext(source[f],{window},{timeout:2000});
    return window;
  }
  const w = read();
  const folder = path.join(root,'assets',project?'projetos':'certificados',id);
  if ([...w.PORTFOLIO_DATA.projects,...w.PORTFOLIO_CERTIFICATES].some(p=>p.id===id) || fs.existsSync(folder))
    throw Error('ID ou pasta já existe: '+id);
  const original = {...source};
  // Insere no início para preservar comentários e exemplos do usuário.
  function add(file, pattern, value, keyed=false) {
    if (!pattern.test(source[file])) throw Error('Estrutura inesperada em '+file);
    const entry = (keyed ? JSON.stringify(id)+': ' : '')+JSON.stringify(value,null,2);
    source[file]=source[file].replace(pattern,m=>m+'\n    // Complete os campos e retire example antes de publicar.\n    '+entry.replaceAll('\n','\n    ')+',\n');
  }
  if(project){
    add('index',/"projects"\s*:\s*\[/,{id,title:name,example:true,desc:'',longDesc:'',categoryLabel:'',status:'',cover:'',gallery:[],tags:[],github:'',demo:'',live:false});
    add('projects-extra',/\bmeta\s*=\s*\{/,{kind:'repo',year:'',featured:false,badges:[]},true);
    add('i18n-en',/\bprojects\s*:\s*\{/,{title:'',desc:'',longDesc:'',status:'',categoryLabel:''},true);
  }else{
    add('certificates',/PORTFOLIO_CERTIFICATES\s*=\s*\[/,{id,title:name,example:true,rarity,kind:'Curso',emblem:name.slice(0,3),emblemRing:name,school:'',place:'',period:'',year:'',status:'live',statusLabel:'',summary:'',learned:[],photos:[],projects:[],link:''});
    add('i18n-en',/\bcerts\s*:\s*\{/,{title:'',kind:'Course',summary:'',period:'',statusLabel:'',learned:[],photoCaptions:[]},true);
  }
  read();
  fs.mkdirSync(folder);
  if(!project) fs.writeFileSync(path.join(folder,'LEIA-ME.txt'),'01.jpg = foto inicial. 02.jpg e seguintes = galeria. certificado.pdf = credencial pública revisada. Cadastre src e caption em photos, link para o PDF e photoCaptions em inglês.');
  for(const f of files) if(source[f]!==original[f]) fs.writeFileSync(path.join(data,f+'.js'),source[f]);
  console.log('Rascunho criado: '+id+'. Revise os dados e execute node tools/build.mjs.');
}
