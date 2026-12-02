/** Approximate Latin spelling in Kurdish script, not translation or pronunciation. */
const letters:Record<string,string>={a:'ا',b:'ب',c:'ک',d:'د',e:'ە',f:'ف',g:'گ',h:'ه',i:'ی',j:'ج',k:'ک',l:'ل',m:'م',n:'ن',o:'ۆ',p:'پ',q:'ق',r:'ر',s:'س',t:'ت',u:'و',v:'ڤ',w:'و',x:'کس',y:'ی',z:'ز'};
const pairs:Record<string,string>={sh:'ش',ch:'چ',th:'ث',kh:'خ',gh:'غ',ph:'ف',zh:'ژ',ee:'ی',oo:'وو',ou:'و',ie:'ی',ck:'ک',yi:'ی',ll:'ل'};
export function nameToKurdish(name:string):string {
 const word=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();let result='';
 for(let i=0;i<word.length;i++){
  const pair=word.slice(i,i+2);
  if(pairs[pair]){result+=pairs[pair];i++;}else result+=letters[word[i]]??word[i];
 }
 return result;
}
/** Change visible Latin output only; placeholders and markup must remain intact.
 * URLs and email addresses are left usable. This is not a translation. */
export function transliterateNames(output:string):string {
 const doc=new DOMParser().parseFromString(output,'text/html');
 const walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);const nodes:Text[]=[];
 while(walker.nextNode())nodes.push(walker.currentNode as Text);
 for(const node of nodes){
  if(node.parentElement?.closest('.notranslate'))continue;
  const value=node.nodeValue||'';
  node.nodeValue=value.replace(/\S+/g,token=>{
   if(/(?:https?:|www\.|@|\/|\\)/i.test(token))return token;
   return token.split(/(ZXQ\s*\d+\s*QXZ)/gi).map((part,i)=>i%2?part:part.replace(/[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]+/g,nameToKurdish)).join('');
  });
 }
 return doc.body.innerHTML;
}
