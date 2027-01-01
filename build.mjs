import {readdirSync,readFileSync,writeFileSync,existsSync,cpSync,rmSync} from 'node:fs'
import {join} from 'node:path'

const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const plain = html => html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
const files = dir => readdirSync(dir,{recursive:true}).filter(f=>f.endsWith('.html')).sort()
const demo = !files('essays').length
const source = demo ? 'samples' : 'essays'
const slugs = new Set(['index','about'])
const posts = files(source).map(file=>{
  const slug=file.split(/[\\/]/).pop().slice(0,-5)
  const fail=why=>{throw Error(file+' — '+why)}
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)||slugs.has(slug))fail('Use a unique lowercase hyphenated filename')
  slugs.add(slug)
  const raw=readFileSync(join(source,file),'utf8').replace(/\r\n/g,'\n').trim()
  const parts=raw.match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/)
  if(!parts)fail('Expected JSON between --- lines followed by HTML')
  let meta
  try{meta=JSON.parse(parts[1])}catch(e){fail(e.message)}
  const {title,date,pinned=false,summary,cover='ship.jpg',alt=''}=meta
  if(![title,summary,cover].every(s=>typeof s==='string'&&s.trim()))fail('Check title, summary and cover')
  if(typeof pinned!=='boolean')fail('pinned must be true or false')
  if(!/^\d{4}-\d\d-\d\d$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)fail('Use a valid YYYY-MM-DD date')
  if(!/^[a-z0-9_./-]+$/i.test(cover)||cover.includes('..')||cover.startsWith('/')||!existsSync(join('public',cover)))fail('Missing cover in public/')
  const html=parts[2], text=plain(html)
  return {slug,title,date,pinned,summary,cover,alt,html,text}
}).sort((a,b)=>Number(b.pinned)-Number(a.pinned)||b.date.localeCompare(a.date)||a.slug.localeCompare(b.slug))
if(!posts.length)throw Error('Add at least one essay or example')
rmSync('dist',{recursive:true,force:true})
cpSync('public','dist',{recursive:true})
function page(name,title,desc,body){
  writeFileSync('dist/'+name+'.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · Isaac Paulo</title><meta name="description" content="${esc(desc)}">
<link rel="icon" href="sailor.png"><link rel="stylesheet" href="site.css"></head>
<body><div class="wrap">
<header><a class="brand" href="./"><img src="sailor.png" alt="">ISAAC PAULO</a>
<nav><a href="./" class="${name==='about'?'':'active'}">Essays</a><a href="about.html" class="${name==='about'?'active':''}">About</a>
<a href="./#search" aria-label="Search essays"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg></a></nav></header>
${body}
<footer>ISAAC PAULO <span>${demo?'Sample collection':'Essays'}</span></footer></div></body></html>`)
}
const meta=p=>`<small><time datetime="${p.date}">${new Date(p.date).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})}</time> <b>·</b> ${Math.max(1,Math.ceil(p.text.split(/\s+/).length/200))} min read</small>`
const image=p=>`<img src="${esc(p.cover)}" alt="${esc(p.alt)}">`
for(const p of posts)page(p.slug,p.title,p.summary,`<article><a class="back" href="./">All essays</a><h1>${esc(p.title)}</h1>${meta(p)}${image(p)}<div class="prose">${p.html}</div>${demo?'<small>Sample essay</small>':''}</article>`)
page('about','About','About Isaac Paulo',`<article><a class="back" href="./">All essays</a><h1>About Isaac Paulo</h1><img src="sails.jpg" alt="A sailing ship at sea"><p>I’m Isaac Paulo. This is my personal blog, where I write about Pelagus, artificial intelligence, and how technology changes the way we work.</p></article>`)
const lead=posts[0]
page('index','Essays','Personal essays by Isaac Paulo on Pelagus, technology, and work.',`
<main>
<div id="searchbar" hidden><input type="search" placeholder="Search essays…" aria-label="Search essays"><a href="./">Close</a></div>
<a class="feature" href="${lead.slug}.html">${image(lead)}<div><label>${lead.pinned?'Pinned essay':'Featured essay'}</label><h1>${esc(lead.title)}</h1><p>${esc(lead.summary)}</p>${meta(lead)}<span class="read">Read essay</span></div></a>
<section ${posts.length===1?'hidden':''}><h2>Recent essays</h2><div class="sort"><select aria-label="Sort essays"><option>Newest first</option><option>Oldest first</option><option>Title A–Z</option></select><span>⌄</span></div></section>
<div id="list">${posts.map((p,i)=>`<a class="row" data-pin="${+p.pinned}" data-search="${esc(p.text)}" href="${p.slug}.html" ${i?'':'hidden'}>${image(p)}<div>${p.pinned?'<small class="pin">Pinned</small>':''}<h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></div>${meta(p)}</a>`).join('\n')}</div>
<p id="empty" hidden>No essays match this search.</p>
</main><script src="index.js"></script>`)
console.log('Built',posts.map(p=>p.slug).join(', '))
