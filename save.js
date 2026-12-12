'use strict'
const control=document.getElementById('save'),link=document.getElementById('download')
const bar=document.getElementById('bar'),note=document.getElementById('status')
const english=!navigator.language.toLowerCase().startsWith('zh')
const t=(cn,en)=>english?en:cn
if(english){
 document.documentElement.lang='en'
 document.title='Save offline · Eason’s World'
 document.querySelector('h1').textContent='Save an offline copy'
 document.querySelector('p').textContent='Save Sen Li’s portfolio as one HTML file. The photos, illustrations, music and videos work offline in your browser.'
 document.getElementById('info').textContent='About 114 MB. For best results, save it on a computer. External links require an internet connection.'
 control.textContent='Prepare offline copy'
 link.textContent='Download HTML file'
 document.getElementById('back').textContent='← View portfolio online'
}
async function pack(progress){
 const plan=await fetch('standalone.json',{cache:'no-cache'})
 if(!plan.ok)throw Error('plan')
 const {manifest,segments,size}=await plan.json()
 const keys=Object.keys(manifest),files=new Map()
 const bytes=Object.values(manifest).reduce((sum,n)=>sum+n,0)
 let next=0,total=0,failed=false
 async function load(key){
  for(let tries=0;tries<3;tries++){
   try{
    const res=key===showcaseKey?new Response(await loadShowcase()):await fetch(key,{cache:tries?'reload':'default'})
    if(!res.ok)throw Error('asset')
    const blob=await res.blob()
    if(blob.size!==manifest[key])throw Error('size')
    return await new Promise((ok,fail)=>{
     const reader=new FileReader()
     reader.onerror=()=>fail(reader.error)
     reader.onload=()=>ok(reader.result.slice(reader.result.indexOf(',')+1))
     reader.readAsDataURL(blob)
    })
   }catch(err){if(tries===2)throw err}
  }
 }
 async function worker(){
  while(!failed && next<keys.length){
   const key=keys[next++]
   try{files.set(key,await load(key))}catch(err){failed=true;throw err}
   if(!failed)progress(total+=manifest[key],bytes)
  }
 }
 await Promise.all(Array.from({length:6},worker))
 const file=new Blob(segments.map((seg,i)=>i%2?files.get(seg):seg),{type:'text/html;charset=utf-8'})
 if(file.size!==size)throw Error('incomplete')
 return file
}
control.onclick=async()=>{
 control.disabled=true
 bar.hidden=false
 bar.value=0
 control.textContent=t('正在生成…','Preparing…')
 note.textContent=t('请保持页面打开。','Keep this page open.')
 try{
  const file=await pack((n,max)=>{
   bar.max=max;bar.value=n
   control.textContent=t('正在生成 ','Preparing ')+Math.floor(100*n/max)+'%'
  })
  link.href=URL.createObjectURL(file)
  control.hidden=true;link.hidden=false;link.focus()
  note.textContent=t('文件已生成。点击下载，保存后用浏览器打开即可。','Your file is ready. Download it and open it in your browser.')
 }catch{
  control.disabled=false;control.textContent=t('重新生成','Try again')
  note.textContent=t('文件没有完整加载，请检查网络后重试。','The download was incomplete. Check your connection and try again.')
 }finally{bar.hidden=true}
}
