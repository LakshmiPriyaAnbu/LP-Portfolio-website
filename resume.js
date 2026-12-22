'use strict';
const groups={
mobile:{name:'Mobile / iOS',skills:'Swift, SwiftUI, UIKit, Combine, Core Data, SwiftData, MVVM, Bluetooth Low Energy (BLE), App Clips, NFC',summary:'native iOS and connected mobile apps',projects:[['ME App','Built Bluetooth pairing, live and stable measurements, drag-and-drop dashboard cards, and measurement trend visualizations.'],['Sage Kettle App','Built interactive SwiftUI screens and an NFC-triggered App Clip for lightweight access.'],['Sage','Developed ingredient search, filters, nutrition screens, Bluetooth-scale measurements, backend API routes and data handling.'],['Internal Test App','Implemented Bluetooth discovery, connection, authentication, measurement handling and Core Data storage.']]},
web:{name:'Full-stack / Backend',skills:'Angular, HTML, CSS, JavaScript, TypeScript, Node.js, Express.js, REST APIs, PostgreSQL, Firebase, Git, GitHub, Postman',summary:'responsive web apps, backend APIs and databases',projects:[['Angular Web Application','Built responsive workflow screens, reusable components and improved state handling.'],['MiniRedis Visualizer (personal project)','Built a Redis-inspired in-memory store, command parsing, expiry, type validation and live Angular visualization; added backend tests and CI.'],['SpendWise (personal project)','Built a finance web app with authentication, transaction import, categorization, duplicate checks, budgets, analytics and reports.'],['GitQuest (personal project)','Built a Git command simulator, commit graphs, branching and merge exercises, quizzes and achievements.']]},
embedded:{name:'Embedded / IoT',skills:'C, Embedded C, ESP32, LVGL, BLE, Alexa Skills Kit, Alexa Presentation Language (APL), TypeScript, REST APIs',summary:'embedded displays and connected devices',projects:[['Firmware & Display UI','Contributed to smart-kettle setup and designed LVGL blood-pressure monitor display screens; implemented reusable UI and invalid-measurement warning logic.'],['Sage Smart Kettle Alexa UI','Built an Echo Show companion with device carousel, drag temperature dial, presets, scheduling, settings, video and skill events.']]},
quality:{name:'Quality / Automation',skills:'TypeScript, Jest, end-to-end testing, real-device verification (iOS and Android), regression debugging, code review, GitHub',summary:'automated mobile testing and reliable delivery',projects:[['Cross-platform Test Automation','Implemented and migrated measurement-history tests, resolved platform-specific behavior, verified on iPhone and Android, and tracked intermittent failures.']]},
ai:{name:'AI / Agentic Systems',skills:'Continuous development: Python, Generative AI, LLMs, RAG, MCP, agent workflows, AI automation, evaluation and safeguards',summary:'continued development in intelligent systems and automation',projects:[]},
security:{name:'Security Engineering',skills:'Continuous development: secure architecture, authentication and authorization, network security, threat modeling, ethical hacking (authorized labs), remediation',summary:'continued development in cybersecurity and secure systems',projects:[]}
};
const profiles={
general:{role:'Software Developer | Mobile, Full-stack & Connected Systems',keys:['mobile','web','embedded','quality']},
mobile:{role:'Software Developer | Mobile & iOS Engineering',keys:['mobile','quality']},
web:{role:'Software Developer | Full-Stack & Backend Engineering',keys:['web','quality']},
embedded:{role:'Software Developer | Embedded & Connected Systems',keys:['embedded','mobile']},
quality:{role:'Software Developer | Quality Engineering & Test Automation',keys:['quality','mobile','web']},
ai:{role:'Software Developer | AI Engineering & Automation Focus',keys:['ai','web','quality']},
security:{role:'Software Developer | Secure Software Engineering Focus',keys:['security','web','quality']}
};
const experience=[
['Greater Goods India Private Limited - Software Developer | June 2026 - Present',[
{keys:['embedded'],text:'Developed firmware and display interfaces using C, ESP32 and LVGL for connected smart devices.'},
{keys:['embedded','web'],text:'Built Alexa Smart Kettle features using TypeScript, ASK and APL, including device monitoring, controls, presets, scheduling and settings.'},
{keys:['web','security','embedded'],text:'Integrated REST APIs and authentication; investigated API integration and device-state synchronization issues with connected devices.'},
{keys:['quality','mobile'],text:'Implemented automated end-to-end mobile tests, resolved platform-specific behavior and verified changes on iPhone and Android.'}
]],
['Greater Goods India Private Limited - Junior Software Developer | June 2024 - June 2026',[
{keys:['mobile','embedded'],text:'Built iOS application features and reusable SwiftUI/UIKit components, including Bluetooth pairing, measurement data and connected-device workflows.'},
{keys:['web'],text:'Built and enhanced responsive Angular components and workflow screens using HTML, CSS, JavaScript and TypeScript.'},
{keys:['web','quality','ai'],text:'Supported backend API integrations, application testing and debugging; developed knowledge of LLM, RAG and MCP technologies.'}
]],
['Greater Goods India Private Limited - Software Developer Intern | January 2024 - May 2024',[
{keys:['web','mobile','quality','embedded','ai','security'],text:'Developed backend APIs, managed PostgreSQL databases, used GitHub for version control, and supported API documentation, testing and code reviews.'}
]]
];
function makeResume(profile,keys){
 const selected=keys.map(k=>groups[k]).filter(Boolean), core=keys.filter(k=>k!=='ai'&&k!=='security'), growth=keys.filter(k=>k==='ai'||k==='security');
 const entries=[{type:'name',text:'Lakshmi Priya A'},{type:'role',text:profiles[profile].role},{type:'contact',text:'Chennai, Tamil Nadu, India | lakshmipriya.anbu07@gmail.com'},{type:'contact',text:'github.com/LakshmiPriyaAnbu | linkedin.com/in/lakshmi-priya-anbarasu-490463206'},
 {type:'section',text:'Professional Summary'},{type:'text',text:'Software developer experienced in mobile, web, backend and connected-device development. '+(profile!=='general'&&core.length?'Relevant focus: '+core.map(k=>groups[k].summary).join('; ')+'. ':'')+(growth.length?'Committed to continuous technical growth in '+growth.map(k=>k==='ai'?'AI engineering, agentic systems and intelligent automation':'cybersecurity and secure software design').join(' and ')+'.':'')},
 {type:'section',text:'Technical Skills'},...selected.map(g=>({type:'text',text:g.name+': '+g.skills})),{type:'section',text:'Professional Experience'}];
 for(const [title,bullets] of experience){entries.push({type:'sub',text:title});const ranked=bullets.map((b,i)=>({b,i,score:b.keys.reduce((n,k)=>n+(k===keys[0]?4:keys.includes(k)?1:0),0)})).sort((a,b)=>b.score-a.score||a.i-b.i);for(const {b} of ranked.slice(0,2))entries.push({type:'bullet',text:b.text})}
 const ordered=keys.filter(k=>k!=='ai'&&k!=='security'), pool=ordered.map(k=>[...groups[k].projects]), projects=[];while(projects.length<4&&pool.some(p=>p.length)){for(const p of pool){if(p.length&&projects.length<4)projects.push(p.shift())}}
 if(projects.length){entries.push({type:'section',text:'Selected Projects'});for(const [title,description] of projects)entries.push({type:'bullet',text:title+' - '+description})}
 entries.push({type:'section',text:'Education & Certification'},{type:'sub',text:'SSN College of Engineering | 2020 - 2024'},{type:'text',text:'B.E. in Electrical and Electronics Engineering'},{type:'text',text:'Career Essentials in Project Management'},{type:'text',text:'Languages: Tamil and English (fluent); Hindi (intermediate)'});
 return entries;
}
const clean=str=>str.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[–—]/g,'-').replace(/[^\x20-\x7e]/g,' ');
const escapePDF=str=>clean(str).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
function wrap(str,max){const words=clean(str).split(/\s+/),lines=[];let line='';for(const word of words){if(line&&line.length+word.length+1>max){lines.push(line);line=word}else line+=(line?' ':'')+word}if(line)lines.push(line);return lines}
function buildPdf(entries){
 const W=595,H=842,M=40;let pages=[],ops=[],y=H-M;
 const line=(t,x,yy,size,font)=>'BT /'+font+' '+size+' Tf 1 0 0 1 '+x+' '+yy+' Tm ('+escapePDF(t)+') Tj ET\n';
 function page(){if(ops.length)pages.push(ops.join(''));ops=[];y=H-M;}
 const styles={name:[22,26,'F2',35],role:[12,16,'F2',75],contact:[9.5,13,'F1',104],section:[12,16,'F2',88],sub:[10.5,13,'F2',86],text:[10,13,'F1',93],bullet:[10,13,'F1',88]};
 for(const e of entries){const [size,leading,font,max]=styles[e.type], text=e.type==='section'?e.text.toUpperCase():e.text;const lines=wrap(text,max),space=e.type==='section'?8:e.type==='sub'?5:1;const need=space+lines.length*leading+(e.type==='section'?30:0);if(y-need<M)page();y-=space;for(let i=0;i<lines.length;i++){ops.push(line((e.type==='bullet'&&i===0?'- ':'')+lines[i],M+(e.type==='bullet'?8:0),y,size,font));y-=leading;}if(e.type==='section'){ops.push(M+' '+(y+9)+' m '+(W-M)+' '+(y+9)+' l 0.55 w S\n');y-=2;}}
 page();const obj=[null,'<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];const refs=[];
 for(const stream of pages){const pid=obj.length,cid=pid+1;refs.push(pid+' 0 R');obj.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+cid+' 0 R >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream');}
 obj[2]='<< /Type /Pages /Count '+pages.length+' /Kids ['+refs.join(' ')+'] >>';let out='%PDF-1.4\n',offsets=[0];for(let i=1;i<obj.length;i++){offsets[i]=out.length;out+=i+' 0 obj\n'+obj[i]+'\nendobj\n';}const start=out.length;out+='xref\n0 '+obj.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+obj.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n';return out;
}
if(typeof document!=='undefined'){
 const focus=document.querySelector('#focus'),area=document.querySelector('#skill-options'),preview=document.querySelector('#resume'),button=document.querySelector('#download'),print=document.querySelector('#print');let entries=[];
 for(const [key,group] of Object.entries(groups)){const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.value=key;label.append(input,document.createTextNode(group.name));area.append(label)}
 const inputs=[...area.querySelectorAll('input')];function chosen(){return inputs.filter(i=>i.checked).map(i=>i.value).sort((a,b)=>{const main=profiles[focus.value].keys[0];return a===main?-1:b===main?1:0})}
 function render(){const keys=chosen();entries=makeResume(focus.value,keys);preview.replaceChildren();let ul=null;for(const e of entries){if(e.type==='bullet'){if(!ul){ul=document.createElement('ul');preview.append(ul)}const li=document.createElement('li');li.textContent=e.text;ul.append(li);continue}ul=null;const el=document.createElement(({name:'h1',section:'h2',sub:'h3'})[e.type]||'p');el.className=e.type;el.textContent=e.text;preview.append(el)}button.disabled=!keys.length;print.disabled=!keys.length;}
 function preset(){inputs.forEach(i=>i.checked=profiles[focus.value].keys.includes(i.value));render()}
 focus.addEventListener('change',preset);inputs.forEach(i=>i.addEventListener('change',render));preset();
 button.addEventListener('click',()=>{const blob=new Blob([buildPdf(entries)],{type:'application/pdf'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Lakshmi_Priya_A_'+focus.value+'_Resume.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)});print.addEventListener('click',()=>window.print());
}
if(typeof module!=='undefined')module.exports={makeResume,buildPdf,profiles,groups};
