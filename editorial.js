// Each spread uses the source image's proportions. Only long articles get a scroll window.
const byId=id=>WORKS.find(w=>w.id===id)
const sceneNotes=[
 [12,'At the GMI Cloud booth','GMI Cloud 展台'],
 [13,'On site at WAIC','世界人工智能大会现场'],
 [11,'Helping visitors at an AI event','在活动现场帮观众解答问题'],
 [14,'An office celebration at GMI Cloud','GMI Cloud 团队活动']
]
let currentScene=0
function workLink(key,en,cn){return `<button class="textlink" data-view="${key}">${tr(en,cn)}</button>`}
function allIn(key,en,cn){return `<button class="edge" data-open="works" data-group="${key}">${tr(en,cn)}</button>`}
function photoRail(){
 const [num,en,cn]=sceneNotes[currentScene]
 return `<button class="fullPhoto" data-view="field" aria-label="${tr('Open event photos','查看现场照片')}"><img src="${path(num)}" alt="${tr(en,cn)}" loading="lazy"></button>
 <div class="photosBar"><span aria-live="polite">${tr(en,cn)}</span><div>${sceneNotes.map(([n,a,b],i)=>`<button data-photo="${i}" aria-pressed="${currentScene===i}" aria-label="${tr(a,b)}"><img loading="lazy" src="${path(n)}" alt=""></button>`).join('')}</div></div>`
}
const books=[
 {id:'hangzhou',en:'The Hangzhou Model',cn:'杭州模式',sub:['DeepSeek and China’s Computing Valley','DeepSeek 与中国算谷'],credit:['CITIC Press','中信出版社'],figure:'w44',label:['Industry map and timeline','产业结构图与时间线']},
 {id:'token',en:'From Traffic to Tokens',cn:'从流量到Token',sub:['Twelve Lectures on the Token Economy','词元经济十二讲'],credit:['Liu Dian · China Renmin University Press','刘典 著 · 中国人民大学出版社'],figure:'w50',label:['Seven diagrams','词元经济图表 · 7 页']},
 {id:'openclaw',en:'OpenClaw in Practice',cn:'OpenClaw 实战指南',sub:['Deploying and using an AI assistant','从部署到上手，打造超级 AI 助手'],credit:['Liu Dian · Beijing United Publishing','刘典 著 · 北京联合出版公司']},
 {id:'storm',en:'AI Storm',cn:'AI 风暴',sub:['US–China Competition and the Global Order','中美博弈与全球新秩序'],credit:['Liu Dian · China Renmin University Press','刘典 著 · 中国人民大学出版社']}
]
const bookTitle=b=>tr(b.en,b.cn)
function bookshelf(){
 return '<div class="shelf">'+books.map(b=>`<div class="volume">
 <button data-view="${b.id}" aria-label="${tr('Book details · ','图书详情 · ')+bookTitle(b)}"><span class="jacket ${b.id}"><img loading="lazy" alt="" src="assets/books/${b.id}.webp"></span>
 <strong>${bookTitle(b)}</strong><span class="booksub">${tr(...b.sub)}</span></button>
 ${b.figure?workLink(b.figure,...b.label):b.id==='openclaw'?workLink(b.id,'Chapters 5 & 6','第 5、6 章与配图'):workLink(b.id,'31 figures · 10 tables','31 幅图 · 10 张表')}</div>`).join('')+'</div>'
}
const abstracts={
 w51:['AI and the US labor market','人工智能对美国就业市场的影响','An analysis of Anthropic’s data on the gap between tasks AI can perform and the tasks workers use it for.','结合 Anthropic 的职业数据，比较各类岗位中 AI 能够完成的任务与员工实际使用 AI 的情况。'],
 w52:['The UK’s AI infrastructure strategy','英国的算力与数据中心建设','How investment, electricity supply and access to land shape the UK’s plans for domestic computing capacity.','分析英国如何扩大本土算力供应，以及资金、用电和土地对数据中心选址的影响。'],
 w53:['AI governance at the United Nations','联合国人工智能治理机制','The respective roles of the UN’s scientific panel and global policy dialogue, and China’s participation in both.','梳理联合国人工智能科学小组和全球对话机制的职责，分析中国参与国际合作的途径。'],
 w05:['Peter Thiel and technology nationalism','彼得·蒂尔与技术民族主义','A study of Peter Thiel’s businesses, investments and political influence.','从 PayPal、Palantir 和创始人基金的案例分析彼得·蒂尔的投资布局及政治影响。'],
 w54:['China and international AI regulation','中国与全球人工智能治理','A review of a Nature editorial on international cooperation in AI governance.','评析《自然》社论对中国人工智能治理倡议及国际合作的讨论。'],
 w55:['The PayPal network and accelerationism','PayPal 创业群体与科技加速主义','How former PayPal executives influence public policy through investment and political networks.','分析 PayPal 早期创业者如何通过投资和政治活动影响美国公共政策。'],
 w56:['The political influence of US technology companies','美国科技企业的政治影响力','An analysis of the growing role of technology executives in US policy and its implications for China.','研究美国科技企业家参与政策制定的方式及其对中美科技关系的影响。']
}
function editorial(){
 const m=tr,poster=(id,eng,cn)=>`<button class="poster" data-view="${id}"><img src="${byId(id).full}" style="--native:${({w12:"1065/1476",w09:"1355/2000",w14:"1242/2000"})[id]}" loading="lazy" alt=""><strong>${title(byId(id))}</strong><span>${m(eng,cn)}</span></button>`
 const stories=['w51','w52','w53'].map(id=>[id,...abstracts[id]])
 return `
 <section class="featureIntro spreadGrid" id="field">
 <div id="rail">${photoRail()}</div>
 <div class="words"><div class="byline">GMI Cloud &nbsp; / &nbsp; 2026</div>
 <h3>${m('GMI Cloud at WAIC','世界人工智能大会')}</h3>
 <p>${m('As a social media intern on GMI Cloud’s China marketing team, I helped write a white paper on Chinese AI companies expanding into international markets. The team released it at the 2026 World Artificial Intelligence Conference.','在 GMI Cloud 中国市场部实习期间，我参与撰写了中国 AI 产业出海白皮书。团队在 2026 年世界人工智能大会上发布了这份报告。')}</p>
 <p>${m('I designed the booth map and panel poster, worked on the check-in page and welcomed visitors at the booth.','我设计了展位地图和圆桌论坛海报，参与制作活动签到页，并在展台接待观众、解答咨询。')}</p>
 <div class="inlineLinks">${workLink('w06','Booth map','展位地图')}${workLink('w21','Panel poster','圆桌论坛海报')}<a href="${WEB[2][2]}" target="_blank" rel="noopener noreferrer">${m('Check-in page','活动签到页')} ↗</a>${workLink('waic','Project details','项目详情')}</div>
 </div></section>
 <section id="posters" class="editorBlock">
 <div class="rowHead"><h3>${m('Campaign posters','品牌与活动海报')}</h3>${allIn('Posters','All posters','全部海报')}</div>
 <div class="printRow">
 ${poster('w12','Interactive quiz · Social media','社交媒体互动测试')}
 ${poster('w09','GMI Cloud × AGI Bar · Co-branding','GMI Cloud × AGI Bar 联名活动')}
 ${poster('w14','WAIC · Call for creative entries','世界人工智能大会创作挑战赛招募')}
 </div></section>
 <section class="editorBlock mint" id="publishing">
 <div class="rowHead"><h3>${m('Writing & illustration','图书撰写与配图')}</h3>${allIn('Publication Figures','Book projects','图书作品')}</div>
 <p class="pubIntro">${m('I contributed to eight books on AI with Liu Dian’s team. I wrote most of Chapters 5 and 6 of OpenClaw in Practice and prepared the illustrated walkthroughs. For AI Storm, I produced 31 figures and 10 tables in English.','我在刘典老师的团队里参与了 8 本人工智能图书的编写和编辑。其中，《OpenClaw 实战指南》第五、六章的正文和操作配图主要由我完成。《AI 风暴》中的 31 幅英文插图和 10 张英文表格也由我制作。')}</p>
 ${bookshelf()}
 </section>
 <section id="reading" class="editorBlock">
 <div class="rowHead"><h3>${m('Research & writing','科技政策研究与写作')}</h3>${allIn('Articles','All articles','全部文章')}</div>
 <div class="spreadGrid readingGrid">
 <div class="words"><p>${m('At Fudan University, I researched scientific organizations for a knowledge graph project funded by the China Association for Science and Technology. My work included data collection, the final report and the review presentation.','在复旦大学，我参与了中国科协资助的科技团体知识图谱项目，负责收集全球科技团体资料，参与撰写结项报告，并制作验收汇报材料。')}</p>
 <p>${m('At Tsinghua University’s Institute for AI International Governance, I edited policy briefings and managed the institute’s WeChat account. It gained over 1,200 followers during my internship.','在清华大学人工智能国际治理研究院，我编辑政策简报，负责公众号选题、排版与发布。实习期间，账号新增关注者 1,200 余人。')}</p>
 <div class="notes">${workLink('w08','Knowledge graph project slides','科技团体知识图谱项目汇报')}${workLink('w58','AI weekly briefing','人工智能周报')}${workLink('w60','China–US tech weekly','中美科技周报')}</div></div>
 <div class="articles">${stories.map(([key,en,cn,a,b])=>`<button data-view="${key}"><strong>${m(en,cn)}</strong><span>${m(a,b)}</span></button>`).join('')}</div>
 </div></section>
 <section class="editorBlock midnight" id="campus">
 <div class="spreadGrid">
 <button class="concert" data-view="w15" aria-label="${m('View full campus music poster','查看草坪音乐会海报')}"><img loading="lazy" src="${path(51)}" alt="夏夜晚风 · 校园草坪音乐会"></button>
 <div class="words"><div class="byline">${m('BTBU Student Union','北京工商大学学生会')}</div>
 <h3>${m('Campus media & events','校园新媒体运营')}</h3>
 <p>${m('I led the student union’s new media team and later joined its presidium. I planned coverage, wrote posts and designed visuals for three official accounts. Our team published over 300 posts, with more than 10,000 views on the most-read piece.','我先后担任学生会新媒体负责人和主席团成员，负责 3 个官方账号的选题策划、文案和视觉设计。团队累计发布 300 余篇推文，单篇最高阅读量超过 1 万。')}</p>
 <p>${m('I designed the Summer Breeze concert poster and worked on the campus cat photography campaign, graduation feature and annual review.','我为“夏夜晚风”草坪音乐会设计了宣传海报，还参与制作了校园猫咪摄影征集、毕业季特辑和学生会年度回顾等推文。')}</p>
 <div class="inlineLinks">${workLink('w02','Cat photo call','校园猫咪摄影征集')}${workLink('w39','Graduation issue','毕业季特辑')}${workLink('w40','Year in review','学生会年度回顾')}</div>
 </div></div></section>
 <section class="editorBlock" id="motion">
 <div class="rowHead"><h3>${m('Video & interactive work','视频剪辑与网页设计')}</h3></div>
 <div class="pair">${['w07','w57'].map(id=>{const w=byId(id);return `<button class="film" data-view="${id}"><span><img src="${w.thumb}" loading="lazy" alt=""><i aria-hidden="true"></i></span><b>${title(w)}</b><time>${w.duration}</time></button>`}).join('')}</div>
 <div class="webs"><b>${m('Web projects','网页作品')}</b><div class="inlineLinks">${WEB.map(([a,b,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${m(a,b)}</a>`).join('')}</div></div></section>
 <div class="workEnd"><a class="edge" href="#room"><img src="assets/000.png" alt="">${m('My room','回到房间')}</a>${allIn('','All work','全部作品')}</div>`
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 if(btn.hasAttribute('data-photo')){
 currentScene=Number(btn.dataset.photo)
 $('#rail').innerHTML=photoRail()
 $('#rail [aria-pressed=true]').focus({preventScroll:true})
 }
})
