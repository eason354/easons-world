'use strict'
const ocChapters=[
 {
  "title": [
   "Preparing for OpenClaw",
   "使用 OpenClaw 前的准备"
  ],
  "sections": [
   [
    "5.1 确认电脑具备基本安装条件",
    "System requirements"
   ],
   [
    "5.2 提前备好所需平台与工具",
    "Tools and accounts"
   ],
   [
    "5.3 安装 Git，完成代码环境准备",
    "Installing Git"
   ],
   [
    "5.4 安装 Node.js，完成运行环境准备",
    "Installing Node.js"
   ],
   [
    "5.5 准备就绪，进入正式安装",
    "Final checks"
   ]
  ],
  "samples": [
   [
    2,
    "安装完成后需立即验证：打开 PowerShell、命令提示符或 Git Bash，输入命令 git --version，若系统正常返回版本号，即说明 Git 安装成功且被系统识别。此外，可在桌面或文件夹空白处右键，查看是否出现 Git 相关选项，版本号正常显示即代表代码环境准备完毕。若出现“git: command not found”错误，需检查系统环境变量 PATH 是否包含 Git 安装路径。"
   ],
   [
    3,
    "安装完成后需再次验证：重启 PowerShell，依次输入 node -v 和 npm -v，若两条命令均能正常返回版本号，说明 Node.js 及其自带的包管理工具 npm 已安装成功。"
   ],
   [
    4,
    "因此，进入 OpenClaw 正式安装前，建议快速完成最后核查：网络是否通畅、软件安装权限是否充足、飞书是否已安装、相关平台是否可正常访问、Git 能否正常返回版本号、Node.js 版本是否不小于22.0.0。"
   ]
  ],
  "pics": [
   [
    16,
    "System requirements",
    "系统与硬件要求"
   ],
   [
    17,
    "Git for Windows download",
    "Git 下载入口"
   ],
   [
    18,
    "Git installation options",
    "Git 安装路径、组件和默认编辑器"
   ],
   [
    21,
    "Node.js setup wizard",
    "Node.js 安装向导"
   ]
  ]
 },
 {
  "title": [
   "Installing OpenClaw",
   "OpenClaw 的安装"
  ],
  "sections": [
   [
    "6.1 Windows 安装",
    "Windows"
   ],
   [
    "6.2 Mac 安装",
    "macOS"
   ],
   [
    "6.3 Linux 安装",
    "Linux"
   ],
   [
    "6.4 云服务器安装",
    "Cloud servers"
   ],
   [
    "6.5 安装完成后的检查",
    "Verifying the installation"
   ],
   [
    "6.6 本地部署与云端部署的核心区别及选择建议",
    "Choosing between local and cloud deployment"
   ]
  ],
  "samples": [
   [
    4,
    "无论采用 Windows、Mac、Linux 还是云服务器部署，安装完成后需满足以下三个条件，方可确认安装成功并进入可用状态：一是 OpenClaw 程序安装完成，相关命令可正常识别；二是 Gateway 服务已成功启动；三是浏览器可正常打开控制界面，必要时可通过 Token 完成登录。"
   ],
   [
    1,
    "Mac 端 OpenClaw 有多种使用方式，为与后续 Linux 安装流程保持一致，本文统一采用命令行安装方式。需提前确保本机已安装 Node.js 22 及以上版本，否则需先完成 Node.js 升级。"
   ],
   [
    5,
    "本地部署依赖个人电脑的硬件配置和运行状态：电脑开机时 OpenClaw 服务可正常运行，电脑关机、休眠或重启后，服务会中断，需重新启动；且电脑运行其他软件时，会占用硬件资源，可能导致 OpenClaw 网关卡顿、响应延迟，甚至服务崩溃。"
   ]
  ],
  "pics": [
   [
    24,
    "Windows setup wizard",
    "Windows 安装向导"
   ],
   [
    33,
    "Feishu developer console",
    "飞书开放平台开发者后台入口"
   ],
   [
    34,
    "Adding a bot to a Feishu app",
    "为飞书应用添加机器人"
   ],
   [
    47,
    "Model selection on macOS",
    "Mac 安装向导中的模型选择"
   ]
  ]
 }
]
const stormLists=[
[
['1-1','AI publications by field in China and the US','中美各领域 AI 论文发表量'],
['1-2','AI publication trends at Chinese and US universities','中美高校 AI 论文发表趋势'],
['1-3','AI publications in China, the US and the UK','中美英 AI 论文发表量'],
['1-4','Annual AI publications in China and the US','中美 AI 论文发表量年度变化'],
['1-5','AI market size and global share in China and the US','中美 AI 市场规模与全球占比'],
['1-6','Top ten countries by AI publication volume','全球 AI 论文发表量前十国'],
['2-1','Three components of AI','人工智能三要素'],
['2-2','The evolution of AI technology','人工智能技术演进'],
['2-3','The DeepSeek web interface','DeepSeek 网页界面'],
['2-4','The black box model','黑箱原理'],
['2-5','Edge and cloud computing','边缘计算与云计算对比'],
['2-6','Traditional machine learning and deep learning','传统机器学习与深度学习流程'],
['3-1','How large models make decisions','大模型决策逻辑'],
['3-2','User profiles for large AI models','大模型用户画像'],
['3-3','Content preferences among young audiences','青年群体的内容偏好'],
['3-4','AI in content distribution','AI 优化的信息分发流程'],
['3-5','A framework for trustworthy AI in education','可信人工智能教育框架'],
['4-1','Google TPU','谷歌 TPU 芯片'],
['4-2','Huawei Ascend Atlas 200I A2 accelerator','华为昇腾 Atlas 200I A2 加速模块'],
['4-3','Global semiconductor market capitalization','全球半导体行业市值分布'],
['5-1','AI patent citations by country','各国 AI 专利引用占比'],
['5-2','Innovation in China and the US','中美创新模式对比'],
['5-3','Collaboration in US basic AI research','美国 AI 基础研究协作体系'],
['5-4','Industrial AI market share by country','各国工业智能市场份额'],
['5-5','Countries of origin of top AI researchers','全球顶尖 AI 人才来源国'],
['7-1','Patent transfers and licences registered in China','中国专利转让许可备案量与增速'],
['8-1','AI research spending in China and the US','中美 AI 研发投入构成'],
['8-2','AI and machine learning as a share of global venture capital','全球风险投资中 AI 与机器学习的占比'],
['8-3','Industry and academic partnerships in China','中国产学研合作模式'],
['8-4','China’s AI market forecast','中国 AI 市场规模预测'],
['9-2','Intelligence scores of large language models','大语言模型智能指数']
],[
['1-1','Product innovation at leading AI companies','主要 AI 企业的产品创新'],
['1-2','AI investment plans of global technology companies','全球科技企业 AI 投资计划'],
['1-3','International AI policy and competition','国际 AI 政策与竞争动态'],
['1-4','AI development in Shanghai','上海人工智能发展概况'],
['1-5','AI priorities by country','各国重点 AI 领域分类',2],
['2-1','Deep learning and traditional algorithms','深度学习与传统算法对比',2],
['3-1','The evolution of internet technology','互联网技术演进'],
['8-1','Open calls for research proposals in China','“揭榜挂帅”组织实施模式'],
['9-1','AI chip performance and compute density','主流 AI 芯片算力与性能密度',2],
['9-2','Chinese technology companies in the AI sector','参与人工智能竞争的中国科技企业']
]]
let editionPart=0
const artDir='assets/books/'
function bookArt(id,part){
 if(id==='openclaw')return ocChapters[part].pics.map(([n,en,cn],i)=>({
   label:tr('Ch. ','第 ')+(part+5)+tr(' · ',' 章 · ')+(i+1),title:tr(en,cn),
   thumb:artDir+'thumb/oc-'+n+'.webp',urls:[artDir+'openclaw/'+n+(n===47?'.jpeg':'.png')]
 }))
 return stormLists[part].map(([no,en,cn,count])=>{
  const key=(part?'tab-':'fig-')+no
  const names=count===2?[key+'-1',key+'-2']:[key]
  return {label:(part?tr('Table ','表 '):tr('Fig. ','图 '))+no,title:tr(en,cn),
   thumb:artDir+'thumb/'+names[0]+'.webp',urls:names.map(n=>artDir+'storm/'+n+'.webp')}
 })
}
function chapterText(ch){
 const sample=([index,text])=>{
   const [name,en]=ch.sections[index]
   return `<div class="passage"><strong>${tr(name.split(' ')[0]+' '+en,name)}</strong><p lang="zh-CN">${esc(text)}</p></div>`
 }
 return `<section class="chapter">
 <div><h3>${tr(...ch.title)}</h3><ol>${ch.sections.map(([cn,en])=>`<li><b>${cn.split(' ')[0]}</b>${tr(en,cn.slice(4))}</li>`).join('')}</ol></div>
 <div class="samples"><small>${tr('MANUSCRIPT EXCERPT · CHINESE ORIGINAL','书稿节选')}</small>${sample(ch.samples[0])}
 <details><summary>${tr('Two more excerpts','展开另外两段书稿')}</summary>${ch.samples.slice(1).map(sample).join('')}</details></div></section>`
}
function bookPages(id){
 const oc=id==='openclaw'
 return (oc?chapterText(ocChapters[editionPart])+`<h3>${tr('Selected illustrations','操作配图选页')}</h3>`:'')+
 `<div class="artGrid ${oc?'steps':''}">${bookArt(id,editionPart).map((a,i)=>`<button data-art="${i}">
 <span><img loading="lazy" decoding="async" alt="" src="${a.thumb}"></span>
 <small>${a.label}${a.urls.length===2?tr(' · 2 pages',' · 含续表'):''}</small><strong>${a.title}</strong></button>`).join('')}</div>`
}
function publication(b){
 const oc=b.id==='openclaw'
 const tabs=oc?[['Chapter 5','第五章'],['Chapter 6','第六章']]:[['Figures · 31','插图 · 31'],['Tables · 10','表格 · 10']]
 const role=oc?tr('I wrote most of Chapters 5 and 6 and prepared the accompanying screenshots. The chapters cover setup on Windows, macOS, Linux and cloud servers, from checking system requirements to verifying the installation.','我主要负责第五、六章的撰写与配图。第五章讲解安装前的环境检查和工具准备，第六章分别介绍 Windows、Mac、Linux 和云服务器上的安装流程，并比较本地部署和云端部署的使用场景。'):
 tr('I produced and laid out 31 figures and 10 tables in English for the book. They cover AI research, chip performance, industry investment and competition between China and the US.','我为本书制作了 31 幅英文插图和 10 张英文表格，涉及中美人工智能研究、芯片性能和产业投资等主题。图表沿用书中编号，点击可查看原图。')
 return `<section class="bookBody" data-book="${b.id}">
 <div class="creditRow"><button data-art="-1" aria-label="${tr('View cover','查看封面')}"><img src="${artDir+b.id}.webp" alt=""></button>
 <div><h3>${tr(...b.sub)}</h3><p class="byline">${tr(...b.credit)}</p><p>${role}</p></div></div>
 <div class="bookTabs">${tabs.map(([a,c],i)=>`<button class="edge" data-part="${i}" aria-pressed="${editionPart===i}">${tr(a,c)}</button>`).join('')}</div>
 <div class="bookPages">${bookPages(b.id)}</div></section>`
}
const plate=document.createElement('dialog')
plate.id='plate'
document.body.append(plate)
let plateItems=[],plateIndex=0
function drawPlate(next){
 plateIndex=(next+plateItems.length)%plateItems.length
 const art=plateItems[plateIndex],many=plateItems.length>1
 const label=art.label+' · '+art.title
 const keep=plate.querySelector(':focus')?.dataset.move
 plate.setAttribute('aria-label',label)
 plate.innerHTML=`<header><span>${art.label}</span>${many?`<button data-move="-1" aria-label="${tr('Previous','上一张')}">←</button><b>${plateIndex+1} / ${plateItems.length}</b><button data-move="1" aria-label="${tr('Next','下一张')}">→</button>`:''}<button class="close" data-close aria-label="${tr('Close','关闭')}">×</button></header>
 <div class="plateInner"><h3 aria-live="polite">${art.title}</h3>${art.urls.map((src,i)=>`<figure><button class="expandFig" aria-pressed="false">${tr('Enlarge','放大查看')} · ${i+1} / ${art.urls.length}</button><div class="panFig" tabindex="0"><img alt="${label} · ${i+1}" src="${src}"></div></figure>`).join('')}</div>`
 if(!plate.open)plate.showModal()
 plate.scrollTop=0
 plate.querySelector(keep?'[data-move="'+keep+'"]':'.close').focus({preventScroll:true})
}
plate.onclose=()=>{plate.replaceChildren();plateItems=[]}
plate.addEventListener('keydown',e=>{
 if(e.target.matches('.enlarged .panFig')||plateItems.length<2)return
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();drawPlate(plateIndex+(e.key==='ArrowRight'?1:-1))}
})
plate.addEventListener('click',e=>{
 if(e.target.dataset.move)drawPlate(plateIndex+Number(e.target.dataset.move))
 if(e.target===plate){const r=plate.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)plate.close()}
})
document.addEventListener('click',e=>{
 const button=e.target.closest('.bookBody button')
 if(!button)return
 const block=button.closest('.bookBody'),id=block.dataset.book
 if('part' in button.dataset){
  editionPart=Number(button.dataset.part)
  block.querySelectorAll('[data-part]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)))
  block.querySelector('.bookPages').innerHTML=bookPages(id)
  if(button.getBoundingClientRect().top<viewer.getBoundingClientRect().top+80)block.querySelector('.bookTabs').scrollIntoView({block:'start'})
 }
 if('art' in button.dataset){
  const num=Number(button.dataset.art)
  plateItems=num<0?[{title:bookTitle(books.find(b=>b.id===id)),label:tr('Cover','封面'),urls:[artDir+id+'.webp']}]:bookArt(id,editionPart)
  drawPlate(Math.max(num,0))
 }
})
