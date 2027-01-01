const $=s=>document.querySelector(s)
const rows=[...document.querySelectorAll('.row')]
const search=$('input')
function render(){
  const searching=location.hash==='#search'
  const old=location.hash.slice(1)
  if(old==='about'||rows.some(r=>r.getAttribute('href')===old+'.html')){
    location.replace(old+'.html')
    return
  }
  $('#searchbar').hidden=!searching
  $('.feature').hidden=searching
  $('section').hidden=!searching&&rows.length===1
  $('h2').textContent=searching?'Search results':'Recent essays'
  const term=search.value.trim().toLowerCase()
  const mode=$('select').selectedIndex
  let count=0
  for(const r of rows.slice().sort((a,b)=>b.dataset.pin-a.dataset.pin||
    (mode===2?a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent):
    (mode===1?1:-1)*a.querySelector('time').dateTime.localeCompare(b.querySelector('time').dateTime)))){
    r.hidden=searching?!(r.textContent+' '+r.dataset.search).toLowerCase().includes(term):r===rows[0]
    if(!r.hidden)count++
    $('#list').append(r)
  }
  $('#empty').hidden=!searching||count>0
  if(searching&&document.activeElement!==$('select'))search.focus()
}
addEventListener('hashchange',render)
search.oninput=render
$('select').onchange=render
render()
