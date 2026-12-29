import React, {useEffect, useState, useRef} from "react"
import {createRoot} from "react-dom/client"
import Demo from "./demos/agent-graph"
import {GroupChat, type GroupChatMessage, type GroupChatParticipant} from "./group-chat"

const repository="https://github.com/imnatann/namurui"
const people:GroupChatParticipant[]=[
  {id:"guest",name:"Guest",kind:"human",role:"Visitor",glyph:"person"},
  {id:"iris",name:"Iris",kind:"agent",role:"Profile guide",glyph:"sweep"},
  {id:"rowan",name:"Rowan",kind:"agent",role:"Project guide",glyph:"blocks"}
]
const stamp=()=>new Date().toTimeString().slice(0,5)
const questions = [
 ["What else has he built?", "What’s his stack?", "Where does he study?"],
 ["Proyek Natan apa saja?", "Teknologi yang dipakai?", "Kuliah di mana?"]
]
const intro = [
 ["Who made this chat?", "Natan wrote the code. I keep the keyboard warm.", "He studies at UMN in Tangerang, Indonesia. This chat is one of 117 React components in his NamurUI library."],
 ["Siapa yang bikin chat ini?", "Natan yang ngoding. Aku yang jagain laptopnya.", "Dia kuliah di UMN, Tangerang. Chat ini salah satu dari 117 komponen React di NamurUI buatannya."]
]
const opening=(id:boolean)=>people.map(({id:author},i)=>({id:"intro"+i,author,text:intro[Number(id)][i],time:stamp()}))
const projects=[
 ["POS Satu","pos-satu"], ["Instagram Agent","instagram-agent"], ["Asisten Riset","research-assistant"],
 ["NamurUI","namurui"], ["Portfolio","natan-portfolio"]
]
const topics=[
 [/who (made|created|built) (the |this )?chat|siapa.*(buat|bikin).*chat/,"iris","Natan wrote the code. I keep the keyboard warm.","Natan yang ngoding. Aku yang jagain laptopnya."],
 [/offline|pos\b|satu|checkout|shop|toko|kasir|warung|internet/,"rowan","A shop shouldn’t have to stop selling when the internet drops. Natan’s POS Satu queues each sale locally and syncs it when the connection returns.","Saat internet putus, kasir tetap bisa berjualan. POS Satu menyimpan transaksi secara lokal lalu menyinkronkannya saat koneksi pulih."],
 [/instagram|\big\b|carousel|mcp|social media/,"rowan","Instagram Agent is a CLI and MCP server. Give it a public carousel and it saves the slides in order, together with the caption and engagement data.","Instagram Agent adalah CLI dan server MCP yang menyimpan slide karusel publik sesuai urutan, beserta keterangan dan data interaksi."],
 [/riset|research|paper|llama|citation|bilingual/,"rowan","Asisten Riset drafts in Indonesian and English. It runs locally with llama.cpp and shows the source passage behind each claim.","Asisten Riset berjalan lokal dengan llama.cpp dan menyusun draf dalam bahasa Indonesia dan Inggris. Setiap klaim bisa diperiksa lewat kutipan sumber."],
 [/stack|typescript|languages?|framework|coding|python|teknologi|bahasa pemrograman/,"iris","Natan uses TypeScript and React for interfaces, Fastify and PostgreSQL for POS Satu, and Python with llama.cpp for local research.","Natan memakai TypeScript dan React untuk antarmuka, Fastify dan PostgreSQL untuk POS Satu, serta Python dengan llama.cpp untuk riset lokal."],
 [/study|studies|education|student|university|where|based|tangerang|kuliah|kampus|tinggal|asal|\bumn\b|school|college/,"iris","Natan studies at Universitas Multimedia Nusantara (UMN) in Tangerang, Indonesia.","Natan kuliah di Universitas Multimedia Nusantara (UMN) di Tangerang, Indonesia."],
 [/portfolio|portofolio|3d|shader|webgl|design|figma|desain/,"iris","Natan’s portfolio combines React, TypeScript and Three.js. It has custom WebGL shaders and a desktop-style workspace with draggable windows.","Portofolio Natan menggunakan React, TypeScript, dan Three.js. Ada shader WebGL dan jendela yang bisa digeser seperti di desktop."],
 [/contact|hire|github|reach|email|kontak|hubungi/,"iris","Find Natan on GitHub at @imnatann. His profile links to all of his public projects.","Nama akun GitHub Natan adalah @imnatann. Buka profilnya untuk melihat proyek dan aktivitas publiknya."],
 [/graph|graf|orchestrat|researcher/,"rowan","Open Agent Graph and pick Researcher. You can inspect the tools it called, the duration of each call and its cost. The activity is simulated.","Buka Agent Graph dan pilih Researcher untuk melihat alat yang digunakan, durasi, serta biayanya. Aktivitasnya berupa simulasi."],
 [/namur|component|komponen|chat|library|react|demo/,"rowan","NamurUI has 117 React components for agent consoles. Type @ here to choose who answers, or reply to a message to quote it.","NamurUI punya 117 komponen React untuk konsol agen. Ketik @ untuk memilih siapa yang menjawab atau balas pesan untuk mengutipnya."],
 [/project|try|start|show|build|built|work|proyek|buat|karya|agent/,"rowan","He built POS Satu so Indonesian shops can keep selling offline. He also made Asisten Riset, a local research assistant that writes in Indonesian and English.","Ia membuat aplikasi kasir POS Satu untuk toko di Indonesia dan Asisten Riset yang menulis dalam bahasa Indonesia dan Inggris."],
 [/who|about|name|natan|siapa|nama|tentang/,"iris","Pangeran Natanael Napitupulu goes by Natan. He’s based in Tangerang, Indonesia, and builds AI tools, React interfaces and offline-first apps.","Pangeran Natanael Napitupulu biasa dipanggil Natan. Ia berbasis di Tangerang dan membuat alat AI, antarmuka React, serta aplikasi yang bisa bekerja luring."],
 [/^(hi|hey|hello|halo|hai|thanks|thank you|makasih)\b/,"iris","Hi! Ask about Natan’s projects, his tech stack or where he studies.","Halo! Coba tanya tentang proyek Natan, teknologi yang dipakai, atau tempat kuliahnya."]
] as const
function reply(text:string,indonesian:boolean){
 const directed=text.match(/@(iris|rowan)\b/i)?.[1]?.toLowerCase()
 const q=text.toLowerCase().replace(/@(iris|rowan)\b/g,"").trim()
 const id=indonesian||/\b(apa|apakah|siapa|mana|dimana|haloo|gimana|dari|aplikasi|di|dia|asal|buat|yang|gimana|bagaimana|kuliah|tinggal|nama|kenapa|toko|kasir|pakai|proyek|jelaskan|tentang|teknologi|bahasa|halo|hai|kerja|belajar|bisa|hubungi)\b/.test(q)
 if(/^(who is (he|natan)|who.s natan|siapa (dia|natan)|tell me about natan|introduce natan)\b/.test(q)){
  return {author:directed||"iris",text:id?"Nama lengkapnya Pangeran Natanael Napitupulu. Ia mahasiswa UMN di Tangerang yang membuat aplikasi AI dan antarmuka React.":"Natan is Pangeran Natanael Napitupulu, a student at UMN in Tangerang, Indonesia. He builds AI tools and React interfaces, including this chat."}
 }
 const topic=topics.find(([re])=>re.test(q))
 return {author:directed||topic?.[1]||"iris",text:topic?topic[id?3:2]:id?"Aku hanya punya jawaban tentang profil publik Natan. Coba tanya soal NamurUI, POS Satu, atau kampusnya.":"I only know a few things from Natan’s public projects. Try asking about his stack, NamurUI, Instagram Agent or where he studies."}
}
function Conversation(){
 const [id,lang]=useState(false)
 const [messages,setMessages]=useState<GroupChatMessage[]>(()=>opening(false))
 function language(next:boolean){
   lang(next)
   setMessages(prev=>[...opening(next),...prev.slice(3)])
 }
 const [active,setActive]=useState<string[]>([])
 const follow=useRef(true)
 useEffect(()=>{
   if(!follow.current || messages.length===3)return
   const scroller=document.querySelector<HTMLElement>(".chat .ui-grpc__scroll")
   if(!scroller)return
   let raf=requestAnimationFrame(()=>{raf=requestAnimationFrame(()=>{
     scroller.scrollTo({top:scroller.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})
   })})
   return ()=>cancelAnimationFrame(raf)
 },[messages])
 useEffect(()=>{
   const el=document.querySelector<HTMLElement>(".chat .ui-grpc__scroll")
   if(!el)return
   let last=el.scrollTop
   const check=()=>{
     if(el.scrollHeight-el.scrollTop-el.clientHeight<12)follow.current=true
     else if(el.scrollTop<last-3)follow.current=false
     last=el.scrollTop
   }
   el.addEventListener("scroll",check,{passive:true})
   return ()=>el.removeEventListener("scroll",check)
 },[])
 const timers=useRef(new Set<number>())
 const seq=useRef(0)
 useEffect(()=>()=>timers.current.forEach(id=>clearTimeout(id)),[])
 function submit(m:GroupChatMessage){
  follow.current=true
  const answer=reply(m.text,id)
  const answerId="answer-"+(++seq.current)
  setMessages(prev=>[...prev,m])
  setActive(p=>[...p,answer.author])
  const timer=window.setTimeout(()=>{
    timers.current.delete(timer)
    setMessages(prev=>[...prev,{...answer,id:answerId,time:m.time}])
    setActive(p=>p.filter((_,i)=>i!==p.indexOf(answer.author)))
  },740)
  timers.current.add(timer)
 }

 const last=messages[messages.length-1]
 const links=messages.length>3 && last.author!=="guest"?projects.filter(([name])=>last.text.toLowerCase().includes(name.toLowerCase())||(name==="Portfolio" && /portofolio/i.test(last.text))):[]
 const speaker=people.find(p=>p.id===active[0])?.name
 return <section className="chat" lang={id?"id":"en"}>
  <div className="chathead">
    <h1><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M4 2h16v2h2v13h-2v2h-9v2H9v2H5v-4H4v-2H2V4h2zm2 6v3h2V8zm5 0v3h2V8zm5 0v3h2V8z"/></svg>{id?"Tentang Natan":"Ask about Natan"}</h1>
    <div className="switch" aria-label="Language">{["EN","ID"].map((v,i)=><button key={v} lang={i?"id":"en"} aria-label={i?"Bahasa Indonesia":"English"} aria-pressed={!!i===id} onClick={()=>language(!!i)}>{v}</button>)}</div>
  </div>
  <GroupChat selfId="guest" participants={people.map(p=>({...p,composing:active.includes(p.id)}))} messages={messages} title="Group Chat" placeholder={id?"Tanya tentang Natan…":"Ask a question…"} onSend={submit}/>
  <div className="activity" role="status">{!speaker&&links.map(([text,slug])=><a key={slug} href={"https://github.com/imnatann/"+slug} target="_blank" rel="noreferrer">{text} ↗</a>)}{speaker&&<><b>{speaker}</b>{id?" sedang mengetik":" is typing"}<span className="dots"><i/><i/><i/></span></>}</div>
  <div className="choices">{questions[Number(id)].map(s=><button type="button" key={s} onClick={()=>submit({id:"prompt-"+(++seq.current),author:"guest",text:s,time:stamp()})}>{s}</button>)}</div>
  <small>{id?"Jawaban terprogram. Pesan tetap di tab ini.":"Scripted replies. Messages stay in this tab."}</small>
 </section>
}
function Studio({reset,seed}:{reset:()=>void,seed:number}){
 return <main className="studio">
   <div className="stage">
    <aside className="den">
      <div className="sky" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      <a className="wordmark" href={repository}>Namur<span>UI</span></a>
    </aside>
    <Conversation key={seed}/>
   </div>
   <footer className="links">
    <a href="https://github.com/imnatann">← @imnatann</a>
    <button onClick={reset}>Reset chat</button>
    <a href="#graph">Agent Graph</a>
    <a href={repository+"/blob/main/src/namurui/group-chat.tsx"}>React source ↗</a>
   </footer>
 </main>
}
function App(){
 const [chat,showChat]=useState(location.hash!=="#graph")
 const [seed,reset]=useState(0)
 useEffect(()=>{const go=()=>showChat(location.hash!=="#graph");window.addEventListener("hashchange",go);return()=>window.removeEventListener("hashchange",go)},[])
 useEffect(()=>{document.title=(chat?"Group Chat":"Agent Graph")+" · NamurUI"},[chat])
 if(chat)return <Studio reset={()=>reset(n=>n+1)} seed={seed}/>
 return <main>
 <header className="top"><a className="brand" href={repository}><svg width="29" height="30" viewBox="0 0 29 30" fill="#ff7945" aria-hidden="true"><path d="M1 5h6l9 12V5h6v20h-6L7 13v12H1z"/><circle cx="26" cy="22.5" r="2.5"/></svg>Namur<span>UI</span></a><a className="person" href="https://github.com/imnatann">@imnatann ↗</a></header>
 <nav aria-label="Components">{["Agent Graph","Group Chat"].map((title,i)=><a key={title} aria-current={chat===!!i?"page":undefined} href={i?"#chat":"#graph"}>{title}</a>)}</nav>
 <section className="intro"><h1>Follow an agent run</h1><p>{chat?"Pick a question or type in English or Indonesian. Replies are scripted from Natan’s public work. Messages stay in this tab.":"Select any agent or tool to inspect its calls, timing and cost. Pause the simulation to explore a single moment."}</p></section>
 <section aria-label={chat?"Group Chat demo":"Agent Graph demo"} className={chat?"chat box":"graph box"} key={seed}><Demo/></section>
 <footer className="bottom"><button onClick={()=>reset(n=>n+1)}><span aria-hidden="true">↻</span> Reset demo</button><a href={repository+"/blob/main/src/namurui/"+(chat?"group-chat":"agent-graph")+".tsx"}>View React source ↗</a></footer>
 </main>
}
createRoot(document.getElementById("root")!).render(<App/>)
