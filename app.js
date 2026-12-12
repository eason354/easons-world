'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
let zh=false,step=0,wantsSound=true,filter='',showing=null
const tr=(en,cn)=>zh?cn:en, title=w=>tr(w.title,w.zh), esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const entries=[
 ['experience','Experience','经历',10.2,36,4,26,10,46],
 ['awards','Awards','荣誉',23.6,26,18,31,11,15],
 ['skills','Skills','技能',18.8,49,15,54,14,9],
 ['profile','About me','关于我',45,39.5,35,45,20,34],
 ['works','Portfolio','作品集',71,20,65,25,16,21],
 ['contact','Contact','联系我',89.7,57,88,64,6,11]]
const catLines=[
 ["Welcome to Eason’s room!|Select a label to explore.","欢迎来到李森的房间！|点击标签，查看作品和经历。"],
 ["The portfolio is on the wall.|Start with the posters.","墙上的「作品集」里|有海报、文章和图书插图。"],
 ["Looking for a project?|Scroll down for highlights.","往下滑，可以直接看精选项目。"],
 ["Need to reach Eason?|Select Contact for details.","想联系李森？|点击「联系我」查看联系方式。"]]
const bg=$('#bg'),panel=$('#panel'),viewer=$('#viewer')
bg.volume=.18
function music(){
 let playing=!bg.paused,b=$('#music')
 b.setAttribute('aria-pressed',playing)
 b.title=playing?tr('Pause music','暂停音乐'):tr('Play music','播放音乐')
 b.setAttribute('aria-label',b.title)
}
function play(){if(wantsSound&&!document.hidden&&!$('video')&&bg.paused)bg.play().catch(music)}
bg.onplay=bg.onpause=music
$('#music').onclick=()=>{wantsSound=bg.paused;bg.autoplay=wantsSound;if(wantsSound)play();else bg.pause()}
// Audible autoplay can be declined. Retry only while the listener wants music.
function startOnGesture(e){
 if(e.target.closest?.('#music,video,[data-view="w07"],[data-view="w57"]'))return
 if(e.type==='pointerdown'&&e.pointerType!=='mouse')return
 play()
}
for(const type of ['pointerdown','pointerup','touchend','click','keydown']){
 document.addEventListener(type,startOnGesture,{capture:true,passive:true})
}
document.addEventListener('visibilitychange',()=>document.hidden?bg.pause():play())
addEventListener('pageshow',play)
function speech(){$('#speech').innerHTML=tr(...catLines[step]).replace('|','<br>')}
function icon(id){
 if(id==='profile')return '<img alt="" src="assets/000.png">'
 let paths=roomIconPaths[id]
 if(id==='experience')paths=paths.replace('#9b765b','#523344').replace('#e5c18a','#ed8062')
 if(id==='contact')paths=paths.replaceAll('#a78b6e','#c34c34').replace('#e9cda3','#fff5de')
 if(id==='works')paths=paths.replace('#77708f','#7bcaff').replace('#8e9b82','#4c994e')
 if(id==='skills')paths='<path fill="#27214e" d="M4 2H12V5H16V14H0V5H4Z"/><path fill="#86a8fa" d="M5 3H11V5H10V4H6V5H5ZM1 6H15V8H1Z"/><path fill="#4964bb" d="M1 9H15V13H1Z"/><path fill="#ffcf40" d="M6 8H10V10H6Z"/>'
 return '<svg class="room-icon" viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges">'+paths+'</svg>'
}
function room(){
 $('#tags').innerHTML=entries.map(([id,en,cn,x,y,l,t,w,h],i)=>`<button aria-hidden="true" tabindex="-1" class="zone" style="--l:${l}%;--t:${t}%;--w:${w}%;--h:${h}%" data-open="${id}"></button><button class="hit" style="--delay:-${i*.59}s;--x:${x}%;--y:${y}%" data-open="${id}"><span class="edge">${icon(id)}${tr(en,cn)}<b></b></span></button>`).join('')
 speech();music()
}
$$('.stars').forEach(el=>el.after(el.cloneNode()))
$('#motes').innerHTML=Array.from({length:24},(_,i)=>`<i style="left:${36+i*13%24}%;top:${28+(i*31)%39}%;animation-delay:-${i*.713}s"></i>`).join('')
room();play()
document.addEventListener('click',e=>{if(e.target.closest('[data-cat]')){step=(step+1)%catLines.length;speech()}})
const features=[
 {id:'waic',name:['GMI Cloud · WAIC 2026','GMI Cloud · 2026 世界人工智能大会'],gallery:[12,13],related:['w06','w16','w21','w57'],
 intro:['As a social media intern, I helped write the team’s white paper on Chinese AI companies entering international markets. I also prepared promotional copy, maps and posters for the conference.','作为中国市场部社交媒体实习生，我参与撰写了中国 AI 产业出海白皮书和大会宣传稿，设计了展位地图、打卡活动海报和圆桌论坛海报。'],
 note:['My other work at GMI Cloud included more than 10 press releases and 20 brand case studies. I secured partnerships with over 20 creators for campaigns that received more than 120,000 views.','在 GMI Cloud 实习的半年里，我还独立撰写并发布了 10 余篇公关稿、20 余篇品牌案例，与 20 余位创作者达成合作，相关话题活动累计浏览量超过 12 万。']}
]
const groups=[['Posters','Posters','海报'],['Editorial Layouts','Editorial layouts','公众号推文'],['Publication Figures','Books & diagrams','图书与插图'],['PPT','Presentations','演示文稿'],['Project Reports','Reports','研究报告'],['Articles','Articles','文章'],['Web','Web projects','网页'],['Videos','Videos','视频']]
const path=n=>'assets/'+String(n).padStart(3,'0')+'.webp'
const exp=j=>{
 const i=JOBS.indexOf(j)
 const examples=[
 [['waic','WAIC project','世界人工智能大会项目'],['w03','Singapore event poster','新加坡 AI 沙龙海报'],['w20','Event banner','活动横幅']],
 [['w58','AI weekly','人工智能周报'],['w60','China–US technology weekly','中美科技周报']],
 [['w05','Peter Thiel','彼得·蒂尔与技术民族主义'],['w55','The PayPal network','PayPal 创业群体与科技加速主义']],
 [['w08','Project slides','项目汇报'],['w44','Hangzhou industry map','《杭州模式》产业结构图'],['w50','Token economy diagrams','《从流量到Token》图表'],['openclaw','OpenClaw chapters','《OpenClaw 实战指南》书稿与配图'],['storm','AI Storm figures and tables','《AI 风暴》图表']],
 [['w15','Concert poster','草坪音乐会海报'],['w39','Graduation feature','毕业季特辑'],['w40','Annual review','年度回顾']]
 ][i]||[]
 return `<details><summary><time>${j.date}</time><span>${tr(j.org,j.cn)}<small>${tr(j.role,j.rolecn)}</small></span></summary><div class="role"><p>${tr(j.type,j.typecn)}</p><ul>${j.points.map(p=>'<li>'+tr(...p)+'</li>').join('')}</ul><div class="inlineLinks">${examples.map(a=>workLink(...a)).join('')}</div></div></details>`
}
const skills=()=>SKILLS.map(([en,cn,a,b])=>`<div class="record"><b>${tr(en,cn)}</b><span>${tr(a,b)}</span></div>`).join('')
const awards=()=>[...AWARDS].sort((a,b)=>parseInt(b[0])-parseInt(a[0])).map(([year,en,cn,a,b])=>`<div class="record"><b>${year}</b><span>${tr(en,cn)}<small>${tr(a,b)}</small></span></div>`).join('')
const cv=()=>`<h3>${tr('Sen Li · Eason','李森 · Eason')}</h3>
<p><strong>${tr('Beijing Technology and Business University · Business School','北京工商大学商学院')}</strong><br>${tr('Bachelor of Management in Marketing · Expected June 2027','市场营销专业本科生 · 预计 2027 年 6 月毕业')}</p>
<p>${tr('I studied consumer behavior and brand management at BTBU. In the national finals of the China University Business Elite Challenge, I worked on market research, brand identity design and team pitches. Our brand plans won second prize in 2024 and third prize in 2025.','在校期间，我学习了消费者行为学、品牌管理等课程，连续两年参加全国高校商业精英挑战赛品牌策划竞赛。我参与市场调研和品牌标识设计，并代表团队进行路演。团队在 2024 年和 2025 年分别获得全国二等奖和三等奖。')}</p>
<p>${tr('I led the Student Union’s new media team and later joined its presidium to oversee campus communications. Our team ran three official accounts and published over 300 posts. I also led publicity for the Business School’s Shangmeng Huakai tutoring studio, where I photographed events and designed WeChat posts and merchandise.','我先后担任校学生会新媒体部长和主席团成员，分管宣传工作，和团队一起运营 3 个官方账号，累计发布 300 余篇推文。我还担任过商学院“商梦花开”学业辅导工作室的宣传负责人，负责活动摄影、公众号排版和文创设计。')}</p>
<p>${tr('My work focuses on brand communications in the technology sector. At GMI Cloud, I researched AI companies in Southeast Asia, coordinated creator partnerships and designed materials for international events.','我关注科技企业的品牌传播。在 GMI Cloud 中国市场部实习期间，我调研了东南亚 20 余家 AI 企业，负责创作者合作，参与策划新加坡闭门圆桌会和世界人工智能大会的宣传活动。')}</p>
<p>${tr('At Fudan and Tsinghua, I worked on AI policy research, writing and publishing. My articles on technology and politics were republished by Dongfang Journal. I contributed to eight AI books, including two chapters of OpenClaw in Practice and the English figures and tables in AI Storm.','在复旦大学和清华大学实习期间，我主要从事科技政策研究、文章写作和公众号运营。我撰写的科技评论获《东方学刊》转载。我还参与了 8 本人工智能图书的编写和编辑，主要负责《OpenClaw 实战指南》第五、六章的撰写与配图，以及《AI 风暴》的英文图表制作。')}</p>`
const storyJobs=()=>JOBS.slice(0,4).map(exp).join('')+`<details><summary>${tr('Campus leadership & fieldwork','学生会、志愿服务和社会实践')}</summary>${JOBS.slice(4).map(exp).join('')}</details>`
const more=()=>`<details><summary>${tr('Skills','技能')}</summary>${skills()}</details><details><summary>${tr('Awards','荣誉')}</summary>${awards()}</details>`
const highlight=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.remove('before');highlight.unobserve(e.target)}},{threshold:.07})
function refresh(){
 const opened=['#timeline','#intro'].map(id=>$$(id+' details').map(d=>d.open))
 document.documentElement.lang=tr('en','zh-CN')
 $$('[data-zh]').forEach(el=>{el.dataset.en??=el.innerHTML;el.innerHTML=zh?el.dataset.zh.replace('|','<br>'):el.dataset.en})
 $$('.lang').forEach(el=>el.textContent=tr('EN / 中','中 / EN'))
 $('#picks').innerHTML=editorial()
 $('#timeline').innerHTML=storyJobs()
 $('#intro').innerHTML=cv()+more()
 ;['#timeline','#intro'].forEach((id,i)=>$$(id+' details').forEach((d,k)=>d.open=!!opened[i][k]))
 room()
 $$('.featureIntro,.printRow,.editorBlock .spreadGrid,.pair,.bio,#timeline').forEach(el=>{el.classList.add('reveal');if(el.getBoundingClientRect().top>innerHeight)el.classList.add('before');highlight.observe(el)})
}
refresh()
const home=()=>{
 document.body.classList.toggle('away',scrollY>$('#story').offsetTop+$('#story').offsetHeight*.85)
 document.body.classList.toggle('end',$('footer').getBoundingClientRect().top<innerHeight-32)
}
addEventListener('resize',home);addEventListener('scroll',home,{passive:true});home()
function bar(name){return `<header><span>${name}</span><button class="lang">${tr('EN / 中','中 / EN')}</button><button class="close" data-close aria-label="${tr('Close','关闭')}">×</button></header>`}
function mount(d,name,body,small=false){
 const was=d.open,pos=d.scrollTop
 d.classList.toggle('narrow',small);d.setAttribute('aria-label',name)
 d.innerHTML=bar(name)+'<div class="inside">'+body+'</div>'
 if(!was)d.showModal()
 d.scrollTop=was?pos:0
 d.querySelector('.close').focus({preventScroll:true})
}
function openPanel(id,keep=false){
 if(!keep)filter=''
 panel.dataset.id=id
 const item=entries.find(e=>e[0]===id)
 let heading=item?tr(item[1],item[2]):tr('Index','目录'),body=''
 if(id==='index')body='<div class="menu">'+entries.map(([key,en,cn])=>`<button class="edge" data-open="${key}">${icon(key)}${tr(en,cn)}</button>`).join('')+`<a class="edge yellow" style="grid-column:1/-1" href="#work">${tr('Selected projects','查看精选项目')}</a></div>`
 if(id==='skills')body=skills()
 if(id==='awards')body=awards()
 if(id==='profile')body=`<div class="profile"><figure><img alt="李森 · Sen Li" src="assets/006.webp"></figure><div>${cv()}<a class="edge yellow" href="#work">${tr('Selected projects','查看精选项目')}</a></div></div>`
 if(id==='experience')body=JOBS.map(exp).join('')
 if(id==='contact')body='<div class="contacts">'+[['Email','邮箱','easonlee0117@163.com'],['WeChat','微信','melody0119723'],['Phone','电话','17611061721']].map(([a,b,c])=>`<button data-copy="${c}"><span><small>${tr(a,b)}</small><strong>${c}</strong></span><b class="edge yellow">${tr('Copy','复制')}</b></button>`).join('')+'</div>'
 if(id==='works')body=`<div class="filters">${[['','All','全部'],...groups].map(([key,en,cn])=>`<button data-filter="${key}" aria-pressed="${key===filter}">${tr(en,cn)}</button>`).join('')}</div><div class="collection"></div>`
 mount(panel,tr("Eason's room","Eason 的房间"),'<h2>'+heading+'</h2>'+body,['index','contact'].includes(id))
 if(id==='works')gallery()
 if(id==='experience')panel.querySelector('details').open=true
 if(!keep)panel.scrollTop=0
}
function card(w){
 if(w.type==='article'){
 const [en,cn,a,b]=abstracts[w.id]
 return `<button class="essay" data-view="${w.id}"><strong>${tr(en,cn)}</strong><span>${tr(a,b)}</span></button>`
 }
 if(w.longImage)return `<button class="item longform" data-view="${w.id}"><span class="readStrip"><img loading="lazy" src="${w.full}" alt=""><em>${tr('Read in full','看完整长图')}</em></span>${title(w)}</button>`
 const tall=['w03','w09','w10','w12','w14','w15','w16','w17','w19'].includes(w.id)
 return `<button class="item ${tall?'tall':''}" data-view="${w.id}"><span><img loading="lazy" src="${w.thumb}" alt=""></span>${title(w)}${w.type==='video'?' · '+w.duration:''}</button>`
}
function gallery(){
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',filter===b.dataset.filter))
 const web='<div class="webList">'+WEB.map(([a,b,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${tr(a,b)}<small>${new URL(url).host}</small></a>`).join('')+'</div>'
 const selection=filter?'':'<h3>'+tr('Selected work','精选作品')+'</h3><div class="grid">'+['w12','w15','w09','w13','w20','w00'].map(key=>card(WORKS.find(w=>w.id===key))).join('')+'</div>'
 $('.collection').innerHTML=selection+groups.filter(g=>!filter||g[0]===filter).map(([key,en,cn])=>{
 let items=WORKS.filter(w=>w.category===key&&(filter||!['w12','w15','w09','w13','w20','w00'].includes(w.id)))
 if(key==='Posters'){
 const order=w=>w.longImage?2:card(w).includes(' tall')?1:0
 items.sort((a,b)=>order(a)-order(b))
 }
 return '<h3>'+tr(en,cn)+'</h3>'+(key==='Publication Figures'?bookshelf():'')+(key==='Web'?web:'<div class="grid">'+items.map(card).join('')+'</div>')
 }).join('')
}
let showcaseUrl
async function displayShowcase(video){
 const caption=document.createElement('p')
 caption.className='sub'
 caption.setAttribute('role','status')
 caption.textContent=tr('Loading video…','正在加载视频…')
 video.before(caption)
 try{
  const file=await loadShowcase()
  if(!video.isConnected)return
  if(!showcaseUrl)showcaseUrl=URL.createObjectURL(file)
  video.src=showcaseUrl
  caption.remove()
  video.play().catch(()=>{})
 }catch{
  if(!video.isConnected)return
  const retry=document.createElement('button')
  retry.className='edge'
  retry.textContent=tr('Retry video','重新加载视频')
  retry.onclick=()=>{caption.remove();displayShowcase(video)}
  caption.replaceChildren(retry)
 }
}
function view(id){
 showing=id
 const f=features.find(v=>v.id===id),w=WORKS.find(v=>v.id===id)
 let name='',body=''
 const book=books.find(b=>b.id===id)
 if(book){
 name=bookTitle(book)
 body=!book.figure?publication(book):`<div class="edition"><img class="coverOriginal" src="assets/books/${book.id}.webp" alt="${name}"><div><h3>${tr(...book.sub)}</h3><p>${tr(...book.credit)}</p><p>${tr('My role · Manuscript editing and diagrams','我的工作 · 书稿编辑与图表绘制')}</p>${book.figure?workLink(book.figure,...book.label):''}</div></div>`
 }else if(id==='field'){
 name=tr('On site with GMI','GMI 活动照片')
 const frames=sceneNotes.slice(currentScene).concat(sceneNotes.slice(0,currentScene))
 body='<div class="doc">'+frames.map(([n,a,b])=>`<figure><img src="${path(n)}" alt="${tr(a,b)}" tabindex="0"><figcaption>${tr(a,b)}</figcaption></figure>`).join('')+'</div>'
 }else if(w){
 name=w.type==='article'?tr(...abstracts[w.id]):title(w)
 if(w.type==='article')body='<article lang="zh-CN">'+esc(w.text)+'</article>'
 else if(w.type==='video'){bg.pause();body=`<div class="doc"><video ${w.full===showcaseKey?'':'src="'+w.full+'"'} controls playsinline autoplay poster="${w.thumb}"></video></div>`}
 else{
 const files=w.pages||[w.full]
 if(w.longImage)body='<p class="sub">'+tr('Scroll to read the entire image. Tap for an overview.','往下滑可以接着看。点一下图片，就能看到全图。')+'</p>'
 if(w.pages)body=`<p class="sub">${tr('Preview · '+files.length+' of '+w.total+' pages',files.length===w.total?'共 '+w.total+' 页':'原稿共 '+w.total+' 页，这里选了 '+files.length+' 页。')}</p>`
 if(id==='w44'||id==='w50'){
 body=`<p class="sub">${id==='w44'?tr('Hangzhou’s technology sector · Industrial structure and development timeline','杭州科技产业结构与发展时间线'):tr('Seven diagrams · From traffic metrics to token pricing and AI services','共 7 页，涵盖词元计价、知识工作分工与智能服务市场结构。')}</p>`
 body+='<div class="figures">'+files.map((src,i)=>`<figure><button class="expandFig" aria-pressed="false">${tr('Enlarge','放大查看')} · ${i+1} / ${files.length}</button><div class="panFig" tabindex="0"><img loading="lazy" alt="${name} · ${i+1}" src="${src}"></div></figure>`).join('')+'</div>'
 }else
 body+='<div class="doc">'+files.map((src,i)=>`<img class="${w.longImage?'long':''}" loading="lazy" src="${src}" alt="${name} · ${i+1}" tabindex="0">`).join('')+'</div>'
 }
 }else if(f){
 name=tr(...f.name)
 body=`<div class="case"><p>${tr(...f.intro)}</p><p>${tr(...f.note)}</p><h3>${tr('Project work','相关作品')}</h3><div class="grid">${f.related.map(key=>card(WORKS.find(z=>z.id===key))).join('')}</div><div class="spread">${f.gallery.map(n=>`<img src="${path(n)}" loading="lazy" alt="${tr('GMI Cloud · field notes','GMI Cloud 活动照片')}">`).join('')}</div></div>`
 }
 mount(viewer,tr('Portfolio','作品集'),'<h2>'+name+'</h2>'+body)
 if(w?.full===showcaseKey)displayShowcase(viewer.querySelector('video'))
 if(backTo)viewer.querySelector('.inside').insertAdjacentHTML('afterbegin',`<button class="edge" data-back style="margin-bottom:24px">${tr('Back','返回上一级')}</button>`)
}
let backTo=null
viewer.onclose=()=>{editionPart=0;viewer.replaceChildren();showing=null;backTo=null;play()}
panel.onclose=()=>panel.replaceChildren()
for(const d of [panel,viewer]){
 d.addEventListener('click',e=>{if(e.target!==d)return;let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})
}
async function copy(b){
 const str=b.dataset.copy,mark=b.querySelector('b'),origin=tr('Copy','复制')
 try{await navigator.clipboard.writeText(str)}catch{
 const input=document.createElement('textarea');input.value=str;(b.closest('dialog')||document.body).append(input);input.select()
 if(!document.execCommand('copy')){input.focus();input.select();return}input.remove()
 }
 mark.textContent=tr('Copied!','已复制');setTimeout(()=>mark.textContent=origin,1800)
}
document.addEventListener('click',e=>{
 const chart=e.target.closest('.panFig img,.expandFig')
 if(chart){
 const fig=chart.closest('figure'),holder=fig.querySelector('.panFig'),control=fig.querySelector('button'),rect=holder.getBoundingClientRect()
 const active=fig.classList.toggle('enlarged')
 control.textContent=(active?tr('Fit to window','适应窗口'):tr('Enlarge','放大查看'))+' · '+control.textContent.split(' · ').pop()
 control.setAttribute('aria-pressed',String(active))
 const fromImage=chart.tagName==='IMG'
 holder.scrollTo(active&&fromImage?(e.clientX-rect.left)*holder.scrollWidth/rect.width-rect.width/2:0,active&&fromImage?(e.clientY-rect.top)*holder.scrollHeight/rect.height-holder.clientHeight/2:0)
 return
 }
 const b=e.target.closest('button,a,.doc img')
 if(!b)return
 const a=b.dataset
 if(b.matches('.lang')){
 const anchor=b.closest('nav')?$('#story'):null,offset=anchor?.getBoundingClientRect().top
 zh=!zh;refresh()
 if(panel.open){
 const previouslyOpen=[...panel.querySelectorAll('details')].map(d=>d.open)
 openPanel(panel.dataset.id,true)
 panel.querySelectorAll('details').forEach((d,i)=>d.open=previouslyOpen[i])
 }
 if(viewer.open)view(showing)
 if(anchor)window.scrollTo({top:anchor.offsetTop-offset,behavior:'instant'})
 }
 if(a.open){
 openPanel(a.open)
 if(a.group){filter=a.group;gallery()}
 }
 if(a.view){if(viewer.open)backTo=showing;view(a.view);viewer.scrollTop=0}
 if('back' in a){const id=backTo;backTo=null;view(id);viewer.scrollTop=0;play()}
 if('close' in a)b.closest('dialog').close()
 if('filter' in a){filter=a.filter;gallery()}
 if('copy' in a)copy(b)
 if(b.matches('.doc img')){
 b.classList.toggle('zoom')
 if(b.classList.contains('long'))viewer.scrollTop=0
 }
 if(b.matches('a[href^="#"]')&&panel.open)panel.close()
})
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.doc img'))e.target.click()})
