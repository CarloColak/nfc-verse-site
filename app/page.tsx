"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import catalog from "./preview-verses.json";
import { loadPreferences, saveLanguage, selectDailyVerse, watchLocalDay } from "./verse-engine.mjs";
import type { Language, Preferences } from "./verse-engine.mjs";

const themes = {
  blue: {bg: "#DCE6F1", fg: "#17477F"},
  yellow: {bg: "#F7EDB8", fg: "#715511"},
  red: {bg: "#F4D6D6", fg: "#913C42"},
  green: {bg: "#DCECD8", fg: "#32623D"},
  peach: {bg: "#F6DDD2", fg: "#97492D"},
  lavender: {bg: "#E6DDF3", fg: "#55418C"},
  cream: {bg: "#F4EFE7", fg: "#795627"},
};
type Theme = keyof typeof themes;
const text = {
 en: {heading:"Your verse of the day", explain:"Explain this verse", share:"Share", legal:"Impressum", privacy:"Privacy", close:"Close", download:"Save image", demo:"Preview · 2 sample verses", source:"Bible translation", shareError:"Sharing is unavailable. You can save the image instead.", loading:"Loading your verse…"},
 de: {heading:"Dein Vers des Tages", explain:"Vers erklärt", share:"Teilen", legal:"Impressum", privacy:"Datenschutz", close:"Schließen", download:"Bild speichern", demo:"Testversion · 2 Beispielverse", source:"Bibelübersetzung", shareError:"Teilen ist nicht verfügbar. Du kannst das Bild stattdessen speichern.", loading:"Dein Vers wird geladen…"},
 hr: {heading:"Tvoj stih dana", explain:"Objašnjenje stiha", share:"Podijeli", legal:"Impressum", privacy:"Privatnost", close:"Zatvori", download:"Spremi sliku", demo:"Testna verzija · 2 primjera", source:"Prijevod Biblije", shareError:"Dijeljenje nije dostupno. Umjesto toga možeš spremiti sliku.", loading:"Učitavanje tvog stiha…"}
};
const languages: Language[] = ["en","de","hr"];
const languageNames = {en:"English",de:"Deutsch",hr:"Hrvatski"};
const LOGO="/buna-logo.png";
function storage() { try { return window.localStorage; } catch { return undefined; } }
function InstagramIcon(){return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>}
function ShareIcon(){return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/></svg>}
function Logo() {
 return <svg className="buna-logo" viewBox="252 378 980 294" role="img" aria-label="Buna Bracelets">
   <defs>
     <filter id="invert-logo" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="-1 0 0 0 1  0 -1 0 0 1  0 0 -1 0 1  0 0 0 1 0"/></filter>
     <mask id="logo-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1536" height="1024" style={{maskType:"luminance"}}><image href={LOGO} width="1536" height="1024" filter="url(#invert-logo)" /></mask>
   </defs>
   <rect x="0" y="0" width="1536" height="1024" fill="currentColor" mask="url(#logo-mask)"/>
 </svg>;
}
function wrap(ctx:CanvasRenderingContext2D,value:string,max:number) {
 const result:string[]=[];let line="";
 for(const word of value.split(/\s+/)) {
   const candidate=line?line+" "+word:word;
   if(line && ctx.measureText(candidate).width>max){result.push(line);line=word;}else line=candidate;
 }
 if(line)result.push(line);
 return result;
}
async function storyImage(value:string,reference:string,edition:string,palette:{fg:string;bg:string}):Promise<Blob>{
 const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1920;
 const ctx=canvas.getContext("2d");if(!ctx)throw Error("Canvas unavailable");
 ctx.fillStyle=palette.bg;ctx.fillRect(0,0,1080,1920);
 ctx.fillStyle=palette.fg;ctx.textBaseline="top";
 let size=116, lines:string[]=[];
 do {ctx.font="bold "+size+"px Georgia, serif";lines=wrap(ctx,value,850);if(lines.length*size*1.1<=1050&&lines.every(line=>ctx.measureText(line).width<=850))break;size-=4;}while(size>38);
 const leading=size*1.1, y=900-(lines.length*leading)/2;
 lines.forEach((line,i)=>ctx.fillText(line,115,y+i*leading));
 ctx.font="32px Arial, sans-serif";ctx.fillText(reference.toUpperCase()+" · "+edition,115,y+lines.length*leading+65,850);
 const logo=new Image();logo.src=LOGO;
 try {
   await logo.decode();
   const mask=document.createElement("canvas");mask.width=980;mask.height=294;
   const m=mask.getContext("2d");if(!m)throw Error("Logo unavailable");
   m.drawImage(logo,252,378,980,294,0,0,980,294);
   const data=m.getImageData(0,0,980,294);
   for(let i=0;i<data.data.length;i+=4){const gray=(data.data[i]+data.data[i+1]+data.data[i+2])/3;data.data[i]=0;data.data[i+1]=0;data.data[i+2]=0;data.data[i+3]=255-gray;}
   m.putImageData(data,0,0);m.globalCompositeOperation="source-in";m.fillStyle=palette.fg;m.fillRect(0,0,980,294);
   ctx.drawImage(mask,385,1465,310,93);
 }catch{ctx.textAlign="center";ctx.font="bold 54px Arial, sans-serif";ctx.fillText("buna",540,1500);}
 ctx.textAlign="center";ctx.font="25px Arial, sans-serif";ctx.fillText("@bunabracelets",540,1610);
 ctx.font="20px Arial, sans-serif";ctx.fillText("PREVIEW",540,1720);
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error("Image failed")),"image/png"));
}
export default function Home(){
 const [preferences,setPreferences]=useState<Preferences|null>(null);
 const [date,setDate]=useState<Date|null>(null);
 const [demoDay,setDemoDay]=useState(0);
 const [demoTheme,setDemoTheme]=useState<Theme|null>(null);
 const [expanded,setExpanded]=useState(false);
 const [dialog,setDialog]=useState<"legal"|"privacy"|"share"|null>(null);
 const [image,setImage]=useState<{key:string;file:File}|null>(null);
 const [shareError,setShareError]=useState(false);
 const modal=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
   let stop: (()=>void) | undefined;
   const timer=window.setTimeout(()=>{
     const initial=loadPreferences(storage());
     const params=new URLSearchParams(location.search);
     const shift=Number(params.get("demoDay")||0);
     const theme=params.get("demoTheme");
     if(Number.isInteger(shift)&&Math.abs(shift)<=365)setDemoDay(shift);
     if(theme&&Object.hasOwn(themes,theme))setDemoTheme(theme as Theme);
     setPreferences(initial);
     stop=watchLocalDay(next=>{setDate(next);setExpanded(false);});
   },0);
   return ()=>{window.clearTimeout(timer);stop?.();};
 },[]);
 const lang=preferences?.language??"en";
 const labels=text[lang];
 const effectiveDate=date?new Date(date.getFullYear(),date.getMonth(),date.getDate()+demoDay):null;
 const verse=preferences&&effectiveDate?selectDailyVerse(catalog,preferences,effectiveDate):null;
 const palette=themes[demoTheme??(verse?.theme as Theme??"blue")];
 const translated=verse?.translations[lang];
 const imageKey=verse?verse.id+"-"+lang+"-"+palette.bg:"";
 useEffect(()=>{document.documentElement.lang=lang;},[lang]);
 useEffect(()=>{
   if(!translated)return;
   let cancelled=false;
   storyImage(translated.text,translated.reference,translated.edition,palette).then(blob=>{
     if(!cancelled)setImage({key:imageKey,file:new File([blob],"buna-verse.png",{type:"image/png"})});
   }).catch(()=>{});
   return()=>{cancelled=true;};
 },[translated,palette,imageKey]);
 useEffect(()=>{
   if(dialog&&!modal.current?.open)modal.current?.showModal();
   else if(!dialog&&modal.current?.open)modal.current?.close();
 },[dialog]);
 function selectLanguage(next:Language){
   if(!preferences)return;
   setPreferences(saveLanguage(storage(),preferences,next));
 }
 function download(){
   if(!image||image.key!==imageKey)return;
   const url=URL.createObjectURL(image.file),a=document.createElement("a");
   a.href=url;a.download=image.file.name;document.body.appendChild(a);a.click();a.remove();
   window.setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 async function share(){
   setShareError(false);
   if(!image||image.key!==imageKey){setDialog("share");return;}
   if(navigator.share&&navigator.canShare?.({files:[image.file]})){
     try{await navigator.share({files:[image.file]});return;}catch(e){if(e instanceof DOMException&&e.name==="AbortError")return;setShareError(true);}
   }
   setDialog("share");
 }
 const colors={"--buna-bg":palette.bg,"--buna-ink":palette.fg} as CSSProperties;
 return <main className="buna" style={colors}>
  <div className="buna-shell">
   <header className="buna-header"><Logo/><nav className="languages" aria-label="Language">
    {languages.map(code=><button type="button" key={code} onClick={()=>selectLanguage(code)} aria-label={languageNames[code]} aria-pressed={lang===code} className={lang===code?"active":""}>{code.toUpperCase()}</button>)}
   </nav></header>
   <section className="verse-area" aria-live="polite">
    <p className="eyebrow">{labels.heading}</p>
    {translated?<div className="verse-content" key={verse.id}>
     <h1 className={translated.text.length>135?"long":translated.text.length>90?"medium":""}>{translated.text}</h1>
     <a className="verse-ref" href={translated.source} target="_blank" rel="noreferrer">{translated.reference} <span className="edition">· {translated.edition}</span></a>
     <div className="explain"><button type="button" className="pill" aria-expanded={expanded} aria-controls="explanation" onClick={()=>setExpanded(v=>!v)}>{labels.explain}<span aria-hidden="true">{expanded?"−":"+"}</span></button>
     {expanded&&<p id="explanation">{translated.explanation}</p>}</div>
    </div>:<p className="loading">{labels.loading}</p>}
   </section>
   <footer className="buna-footer">
    <div className="social">
     <button type="button" className="share" onClick={share} disabled={!translated||image?.key!==imageKey}><ShareIcon/><span>{labels.share}</span></button>
     <a className="instagram" href="https://www.instagram.com/bunabracelets/" target="_blank" rel="noreferrer"><InstagramIcon/><span>@bunabracelets</span></a>
    </div>
    <div className="legal"><button type="button" onClick={()=>setDialog("legal")}>{labels.legal}</button><span>·</span><button type="button" onClick={()=>setDialog("privacy")}>{labels.privacy}</button></div>
    <p className="preview-notice">{labels.demo}</p>
   </footer>
  </div>
  <dialog ref={modal} onClose={()=>setDialog(null)} style={colors} className="buna-dialog">
    <button className="close" type="button" onClick={()=>setDialog(null)} aria-label={labels.close}>×</button>
    {dialog==="legal"&&<><h2>Impressum</h2><p>Buna Bracelets<br/>Carlo Gabriel Colak<br/>Brahmsstraße 27<br/>63179 Obertshausen, Deutschland</p><p><a href="mailto:bunabracelets@outlook.com">bunabracelets@outlook.com</a></p><p>Entwurf für die Testversion. Weitere Pflichtangaben werden vor der Veröffentlichung geprüft.</p></>}
    {dialog==="privacy"&&<><h2>{labels.privacy}</h2><p>Datenschutzhinweis für die Testversion. Verantwortlich: Buna Bracelets, Carlo Gabriel Colak, <a href="mailto:bunabracelets@outlook.com">bunabracelets@outlook.com</a>.</p><p>Diese Version speichert Sprache, eine zufällige Nummer und den Starttag lokal im Browser für die Auswahl der Tagesverse. Es gibt keine Benutzerkonten und kein zusätzliches Analyse-Tracking im Code. Beim Aufruf von Instagram verlassen Sie die Website.</p><p>Die abschließende Datenschutzerklärung einschließlich Hosting, Speicherdauer, Rechtsgrundlage und Betroffenenrechten wird vor dem öffentlichen Start geprüft.</p></>}
    {dialog==="share"&&<><h2>{labels.share}</h2>{shareError&&<p>{labels.shareError}</p>}<button onClick={download} type="button" className="pill" disabled={!image||image.key!==imageKey}>{labels.download}</button></>}
  </dialog>
 </main>;
}
