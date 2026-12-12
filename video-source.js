// Reassemble the original showcase without transcoding it.
const showcaseKey='assets/031.mp4'
let showcasePromise
function loadShowcase(){
 if(!showcasePromise){
  showcasePromise=Promise.all([1,2].map(async i=>{
   const response=await fetch('assets/031-'+i+'.bin')
   if(!response.ok)throw Error('Could not load video')
   return response.blob()
  })).then(parts=>{
   const file=new Blob(parts,{type:'video/mp4'})
   if(file.size!==13726813)throw Error('Incomplete video')
   return file
  }).catch(e=>{showcasePromise=null;throw e})
 }
 return showcasePromise
}
