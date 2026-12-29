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
 en: {heading:"Your verse of the day", explain:"Explain this verse", share:"Share", legal:"Impressum", privacy:"Privacy", close:"Close", download:"Save image", source:"Bible translation", shareError:"Sharing is unavailable. You can save the image instead.", loading:"Loading your verse…"},
 de: {heading:"Dein Vers des Tages", explain:"Vers erklärt", share:"Teilen", legal:"Impressum", privacy:"Datenschutz", close:"Schließen", download:"Bild speichern", source:"Bibelübersetzung", shareError:"Teilen ist nicht verfügbar. Du kannst das Bild stattdessen speichern.", loading:"Dein Vers wird geladen…"},
 hr: {heading:"Tvoj stih dana", explain:"Objašnjenje stiha", share:"Podijeli", legal:"Impressum", privacy:"Privatnost", close:"Zatvori", download:"Spremi sliku", source:"Prijevod Biblije", shareError:"Dijeljenje nije dostupno. Umjesto toga možeš spremiti sliku.", loading:"Učitavanje tvog stiha…"}
};
const bibleNotice = {
 en: "English Bible texts are taken from the public-domain World English Bible Updated (engwebp). German and Croatian texts are independent, AI-assisted translations of this edition, not official publisher translations. Verse numbering follows that edition. The brief explanations are AI-assisted editorial reflections for personal understanding and are not Bible text or authoritative theological interpretations.",
 de: "Die englischen Bibeltexte stammen aus der gemeinfreien World English Bible Updated (engwebp). Die deutschen und kroatischen Fassungen sind eigenständige, KI-unterstützte Übersetzungen dieser Ausgabe, keine offiziellen Verlagsübersetzungen. Die Verszählung folgt dieser Ausgabe. Die kurzen Erklärungen sind KI-unterstützte redaktionelle Einordnungen zur persönlichen Reflexion, kein Bibeltext und keine verbindliche theologische Auslegung.",
 hr: "Engleski biblijski tekstovi preuzeti su iz izdanja World English Bible Updated (engwebp), koje je u javnoj domeni. Njemački i hrvatski tekstovi samostalni su prijevodi toga izdanja uz pomoć umjetne inteligencije, a ne službeni prijevodi nakladnika. Brojevi stihova slijede to izdanje. Kratka objašnjenja urednički su osvrti izrađeni uz pomoć umjetne inteligencije, namijenjeni osobnom promišljanju; nisu biblijski tekst ni službena teološka tumačenja."
};
const privacyNotice = {
 en: [
 "Controller: Buna Bracelets, Carlo Gabriel Colak, Brahmsstraße 27, 63179 Obertshausen, Germany. Contact: bunabracelets@outlook.com.",
 "Hosting: Vercel Inc. (USA) delivers this site. Technical access information, including IP address, request time, browser and requested resource, may be processed to make the site available, secure it and diagnose errors. The purpose is reliable and secure operation; the intended legal basis is our legitimate interest under Article 6(1)(f) GDPR. Providing technical connection data is necessary to load the page. Access records are retained only as required for these purposes, subject to the hosting provider's applicable retention settings.",
 "Vercel and its service providers may process data outside the EEA. Vercel publishes information on its EU–US Data Privacy Framework certification and contractual safeguards, including standard contractual clauses, in its privacy notice and data processing addendum (links below).",
 "Local settings: To provide your personal daily verse and remember your language, the browser stores a random number, the first calendar day and the selected language on your device. These are not sent to Buna by this application. The settings remain until you clear them or your browser removes them. The intended basis for functional storage is section 25(2)(2) TDDDG insofar as necessary for the requested service; any related personal-data processing relies on Article 6(1)(f) GDPR. You can clear the settings using your browser's site-data controls. There are no user accounts or advertising or analytics trackers in this application code.",
 "External links and sharing: Instagram and the Bible source are external sites. When you open a link, the respective provider may receive connection data. Sharing or saving a verse image is initiated by you; the selected app handles any further processing under its own privacy rules. No Instagram widget is embedded.",
 "Email contact: If you contact us, we process the information you provide to respond to your request (Article 6(1)(b) or (f) GDPR, depending on the subject). We retain it as necessary to handle the request and meet applicable legal retention duties.",
 "Your rights: Subject to the GDPR, you may request access, correction, erasure, restriction or portability, and object to processing based on legitimate interests. Where consent is used, it may be withdrawn at any time. You may also complain to a supervisory authority, including the Hessian Commissioner for Data Protection and Freedom of Information. We do not use automated decisions with legal or similarly significant effects."
 ],
 de: [
 "Verantwortlicher: Buna Bracelets, Carlo Gabriel Colak, Brahmsstraße 27, 63179 Obertshausen, Deutschland. Kontakt: bunabracelets@outlook.com.",
 "Hosting: Die Website wird über Vercel Inc. (USA) bereitgestellt. Dabei können technische Zugriffsdaten wie IP-Adresse, Zeitpunkt, Browser und angeforderte Ressource verarbeitet werden, um die Seite auszuliefern, zu sichern und Fehler zu beheben. Zweck ist der zuverlässige und sichere Betrieb; als Rechtsgrundlage ist unser berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO vorgesehen. Technische Verbindungsdaten sind für den Aufruf der Seite erforderlich. Zugriffsprotokolle werden zweckgebunden nach Maßgabe der anwendbaren Speichereinstellungen des Hostinganbieters aufbewahrt.",
 "Drittlandübermittlung: Vercel und seine Dienstleister können Daten außerhalb des EWR verarbeiten. Vercel informiert in seinen Datenschutzhinweisen und seiner Vereinbarung zur Auftragsverarbeitung über die Zertifizierung nach dem EU-US Data Privacy Framework und vertragliche Garantien einschließlich Standardvertragsklauseln (Links unten).",
 "Lokale Einstellungen: Für deinen persönlichen Tagesvers und die gewählte Sprache werden eine Zufallsnummer, der erste Kalendertag und die Sprache im Browser auf deinem Gerät gespeichert. Diese Werte werden durch diese Anwendung nicht an Buna übermittelt. Sie bleiben gespeichert, bis du sie löschst oder der Browser sie entfernt. Als Grundlage der funktionalen Speicherung ist § 25 Abs. 2 Nr. 2 TDDDG vorgesehen, soweit sie für den gewünschten Dienst erforderlich ist; eine damit verbundene personenbezogene Verarbeitung stützt sich auf Art. 6 Abs. 1 lit. f DSGVO. Du kannst die Werte über die Website-Dateneinstellungen deines Browsers löschen. Der Anwendungscode enthält keine Nutzerkonten, Werbe- oder Analyse-Tracker.",
 "Externe Links und Teilen: Instagram und die Bibelquelle sind externe Webseiten. Beim Öffnen können Verbindungsdaten an den jeweiligen Anbieter gelangen. Das Teilen oder Speichern eines Versbildes erfolgt auf deine Veranlassung; für die weitere Verarbeitung in einer ausgewählten App gelten deren Datenschutzhinweise. Ein Instagram-Widget ist nicht eingebunden.",
 "E-Mail-Kontakt: Wenn du uns kontaktierst, verarbeiten wir deine Angaben zur Beantwortung deiner Anfrage (je nach Anliegen Art. 6 Abs. 1 lit. b oder f DSGVO). Wir speichern sie, solange dies zur Bearbeitung beziehungsweise zur Erfüllung gesetzlicher Aufbewahrungspflichten nötig ist.",
 "Deine Rechte: Nach Maßgabe der DSGVO hast du Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit sowie Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen. Soweit eine Einwilligung erteilt wurde, kannst du sie jederzeit widerrufen. Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere beim Hessischen Beauftragten für Datenschutz und Informationsfreiheit. Es finden keine automatisierten Entscheidungen mit rechtlicher oder vergleichbar erheblicher Wirkung statt."
 ],
 hr: [
 "Voditelj obrade: Buna Bracelets, Carlo Gabriel Colak, Brahmsstraße 27, 63179 Obertshausen, Njemačka. Kontakt: bunabracelets@outlook.com.",
 "Hosting: Stranicu pruža Vercel Inc. (SAD). Tehnički podaci o pristupu, poput IP adrese, vremena zahtjeva, preglednika i traženog resursa, mogu se obrađivati radi prikaza stranice, sigurnosti i otklanjanja pogrešaka. Svrha je pouzdan i siguran rad; predviđena pravna osnova naš je legitimni interes prema članku 6. stavku 1. točki (f) GDPR-a. Tehnički podaci o vezi potrebni su za učitavanje stranice. Zapisi o pristupu čuvaju se u skladu s tom svrhom i primjenjivim postavkama pružatelja hostinga.",
 "Prijenos u treće zemlje: Vercel i njegovi pružatelji usluga mogu obrađivati podatke izvan EGP-a. U obavijesti o privatnosti i dodatku o obradi podataka Vercel navodi svoje certificiranje prema okviru EU–SAD za zaštitu podataka i ugovorne zaštitne mjere, uključujući standardne ugovorne klauzule (poveznice u nastavku).",
 "Lokalne postavke: Radi osobnog dnevnog stiha i pamćenja jezika preglednik na vašem uređaju pohranjuje slučajni broj, prvi kalendarski dan i odabrani jezik. Ova aplikacija te vrijednosti ne šalje Buni. Ostaju pohranjene dok ih vi ili preglednik ne izbrišete. Predviđena osnova za funkcionalnu pohranu jest § 25. st. 2. t. 2. njemačkog TDDDG-a, u mjeri nužnoj za zatraženu uslugu; povezana obrada osobnih podataka temelji se na članku 6. stavku 1. točki (f) GDPR-a. Vrijednosti možete izbrisati u postavkama podataka web-mjesta u pregledniku. Kod aplikacije ne sadrži korisničke račune ni alate za oglašavanje ili analitiku.",
 "Vanjske poveznice i dijeljenje: Instagram i izvor Biblije vanjske su stranice. Otvaranjem poveznice podaci o vezi mogu se prenijeti pružatelju tih usluga. Dijeljenje ili spremanje slike stiha pokrećete sami; za daljnju obradu u odabranoj aplikaciji vrijede njezina pravila privatnosti. Instagramov dodatak nije ugrađen.",
 "Kontakt e-poštom: Ako nam se javite, obrađujemo podatke koje nam pružite radi odgovora na upit (ovisno o upitu, članak 6. stavak 1. točka (b) ili (f) GDPR-a). Čuvamo ih koliko je potrebno za obradu upita i ispunjenje zakonskih obveza čuvanja.",
 "Vaša prava: U skladu s GDPR-om imate pravo na pristup, ispravak, brisanje, ograničenje i prenosivost podataka te prigovor na obradu na temelju legitimnog interesa. Ako ste dali privolu, možete je povući u bilo kojem trenutku. Možete se žaliti nadzornom tijelu, uključujući povjerenika za zaštitu podataka i slobodu informiranja u Hessenu. Ne donosimo automatizirane odluke s pravnim ili slično značajnim učincima."
 ]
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
async function storyImage(value:string,reference:string,palette:{fg:string;bg:string}):Promise<Blob>{
 const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1920;
 const ctx=canvas.getContext("2d");if(!ctx)throw Error("Canvas unavailable");
 ctx.fillStyle=palette.bg;ctx.fillRect(0,0,1080,1920);
 ctx.fillStyle=palette.fg;ctx.textBaseline="top";
 let size=116, lines:string[]=[];
 do {ctx.font="bold "+size+"px Georgia, serif";lines=wrap(ctx,value,850);if(lines.length*size*1.1<=900&&lines.every(line=>ctx.measureText(line).width<=850))break;size-=4;}while(size>38);
 const leading=size*1.1, y=900-(lines.length*leading)/2;
 lines.forEach((line,i)=>ctx.fillText(line,115,y+i*leading));
 ctx.font="32px Arial, sans-serif";ctx.fillText(reference.toUpperCase(),115,y+lines.length*leading+65,850);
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
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error("Image failed")),"image/png"));
}
export default function Home(){
 const [preferences,setPreferences]=useState<Preferences|null>(null);
 const [date,setDate]=useState<Date|null>(null);
 const [expanded,setExpanded]=useState(false);
 const [dialog,setDialog]=useState<"legal"|"privacy"|"share"|null>(null);
 const [image,setImage]=useState<{key:string;file:File}|null>(null);
 const [shareError,setShareError]=useState(false);
 const modal=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
   let stop: (()=>void) | undefined;
   const timer=window.setTimeout(()=>{
     const initial=loadPreferences(storage());
     setPreferences(initial);
     stop=watchLocalDay(next=>{setDate(next);setExpanded(false);});
   },0);
   return ()=>{window.clearTimeout(timer);stop?.();};
 },[]);
 const lang=preferences?.language??"en";
 const labels=text[lang];
 const verse=preferences&&date?selectDailyVerse(catalog,preferences,date):null;
 const palette=themes[(verse?.theme as Theme)??"blue"];
 const translated=verse?.translations[lang];
 const imageKey=verse?verse.id+"-"+lang+"-"+palette.bg:"";
 useEffect(()=>{document.documentElement.lang=lang;},[lang]);
 useEffect(()=>{
   if(!translated)return;
   let cancelled=false;
   storyImage(translated.text,translated.reference,palette).then(blob=>{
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
     <a className="verse-ref" href={translated.source} target="_blank" rel="noreferrer">{translated.reference}</a>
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
   </footer>
  </div>
  <dialog ref={modal} onClose={()=>setDialog(null)} style={colors} className="buna-dialog">
    <button className="close" type="button" onClick={()=>setDialog(null)} aria-label={labels.close}>×</button>
    {dialog==="legal"&&<><h2>Impressum</h2><p>Buna Bracelets<br/>Carlo Gabriel Colak<br/>Brahmsstraße 27<br/>63179 Obertshausen, Deutschland</p><p><a href="mailto:bunabracelets@outlook.com">bunabracelets@outlook.com</a></p><p>{bibleNotice[lang]} <a href="https://ebible.org/engwebp/copyright.htm" target="_blank" rel="noreferrer">World English Bible</a>.</p></>}
    {dialog==="privacy"&&<><h2>{labels.privacy}</h2>{privacyNotice[lang].map((paragraph,index)=><p key={index}>{paragraph}</p>)}<p><a href="mailto:bunabracelets@outlook.com">bunabracelets@outlook.com</a></p><p><a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noreferrer">Vercel Privacy Notice</a> · <a href="https://vercel.com/legal/dpa" target="_blank" rel="noreferrer">Vercel DPA</a></p><p><a href="https://datenschutz.hessen.de/service/beschwerde-uebermitteln" target="_blank" rel="noreferrer">HBDI</a></p></>}
    {dialog==="share"&&<><h2>{labels.share}</h2>{shareError&&<p>{labels.shareError}</p>}<button onClick={download} type="button" className="pill" disabled={!image||image.key!==imageKey}>{labels.download}</button></>}
  </dialog>
 </main>;
}
