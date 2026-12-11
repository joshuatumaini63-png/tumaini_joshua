const starterPosts = [
 {id:"welcome-1",title:"The value of paying attention",category:"Reflections",reading:"4 min read",date:"2026-12-11",excerpt:"Some of the most important lessons arrive quietly. Learning to notice them can change the way we move through the world.",body:"Some of the most important lessons arrive quietly. They are found in conversations, in ordinary routines, and in the moments when we pause long enough to notice what is happening around us.\n\nPaying attention is a practice. It asks us to be present, to listen before responding, and to remain curious even when we think we already understand.\n\nI want this journal to be a place where I practise that kind of attention — to people, to ideas, and to the small details that make life meaningful."},
 {id:"welcome-2",title:"Becoming, one day at a time",category:"Reflections",reading:"3 min read",date:"2026-12-10",excerpt:"Growth is rarely a straight line. It is built through curiosity, patience, small choices and the courage to begin again.",body:"We often imagine change as one dramatic moment. In reality, becoming is usually quieter. It is the decision to try again, to learn from a mistake, and to make a small improvement when nobody is watching.\n\nThere is no need to have every answer today. We only need the willingness to keep moving with intention."},
 {id:"welcome-3",title:"On words and the stories we tell",category:"Creative writing",reading:"5 min read",date:"2026-12-08",excerpt:"Writing gives shape to thoughts that might otherwise remain hidden. It helps us make sense of experience and share it with others.",body:"Words can preserve a moment, carry a memory, or make an unfamiliar experience easier to understand. Writing is one way of giving shape to what we think and feel.\n\nI hope to use this space to experiment with language, tell stories, and explore ideas worth sharing."},
 {id:"welcome-4",title:"Stay curious",category:"Learning",reading:"4 min read",date:"2026-12-05",excerpt:"Every question opens a door. The willingness to keep learning may be one of the most useful habits we can cultivate.",body:"Curiosity keeps the mind open. It reminds us that knowledge is not a destination but a process. Every subject has another layer, every person has a story, and every day offers an opportunity to learn something new.\n\nThe goal is not to know everything. It is to stay willing to ask better questions."},
 {id:"welcome-5",title:"A note on starting",category:"Personal",reading:"3 min read",date:"2026-12-01",excerpt:"A new beginning does not need to be perfect. Sometimes it only needs a first step and a reason to keep going.",body:"Starting can feel uncomfortable because the first version of anything rarely matches the picture in our minds. But a beginning creates something to improve.\n\nThis website is one such beginning: a home for ideas in progress, lessons learned, and stories still taking shape."}
];
const STORAGE_KEY = "jt-journal-posts-v1";
let posts = loadPosts();
let activeFilter = "All";
const grid = document.getElementById("post-grid");
const searchInput = document.getElementById("search-input");
const editor = document.getElementById("editor-dialog");
const reader = document.getElementById("read-dialog");
function loadPosts(){try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));return Array.isArray(saved)?saved:starterPosts}catch{return starterPosts}}
function savePosts(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(posts));return true}catch{return false}}
function safeDate(value){const date=new Date(value+"T00:00:00");return Number.isNaN(date.getTime())?"Recently":new Intl.DateTimeFormat("en",{day:"numeric",month:"short",year:"numeric"}).format(date)}
function renderPosts(){
 const term=searchInput.value.trim().toLowerCase();
 const visible=posts.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&[p.title,p.excerpt,p.category,p.body].join(" ").toLowerCase().includes(term));
 grid.replaceChildren();
 visible.forEach(post=>{
  const article=document.createElement("article");article.className="post-card";
  const meta=document.createElement("div");meta.className="post-meta";
  const category=document.createElement("span");category.textContent=post.category;
  const reading=document.createElement("span");reading.textContent=post.reading;
  meta.append(category,reading);
  const title=document.createElement("h3");title.textContent=post.title;
  const excerpt=document.createElement("p");excerpt.textContent=post.excerpt;
  const link=document.createElement("button");link.type="button";link.innerHTML="READ ARTICLE <span>↗</span>";link.addEventListener("click",()=>openArticle(post.id));
  article.append(meta,title,excerpt,link);grid.append(article);
 });
 document.getElementById("empty-state").hidden=visible.length!==0;
 document.getElementById("post-count").textContent=visible.length+" "+(visible.length===1?"ARTICLE":"ARTICLES")+" IN THIS VIEW";
}
function openArticle(id){
 const post=posts.find(p=>p.id===id);if(!post)return;
 document.getElementById("read-meta").textContent=post.category+" · "+post.reading+" · "+safeDate(post.date);
 document.getElementById("read-title").textContent=post.title;
 document.getElementById("read-excerpt").textContent=post.excerpt;
 document.getElementById("read-body").textContent=post.body;
 reader.showModal();
}
document.getElementById("open-editor").addEventListener("click",()=>editor.showModal());
document.getElementById("close-editor").addEventListener("click",()=>editor.close());
document.getElementById("close-read").addEventListener("click",()=>reader.close());
document.getElementById("post-form").addEventListener("submit",event=>{
 event.preventDefault();const form=event.currentTarget;const data=new FormData(form);
 const post={id:"post-"+Date.now(),title:data.get("title").trim(),category:data.get("category"),reading:data.get("reading"),date:new Date().toISOString().slice(0,10),excerpt:data.get("excerpt").trim(),body:data.get("body").trim()};
 posts.unshift(post);const saved=savePosts();form.reset();editor.close();activeFilter="All";searchInput.value="";
 document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));renderPosts();
 document.getElementById("form-message").textContent=saved?"Your post has been saved in this browser.":"Your post was added for this session, but browser storage is unavailable.";
 document.getElementById("journal").scrollIntoView();
});
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
 activeFilter=button.dataset.filter;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===button));renderPosts();
}));
searchInput.addEventListener("input",renderPosts);
document.getElementById("show-all").addEventListener("click",()=>{
 activeFilter="All";searchInput.value="";document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));renderPosts();
});
const menuToggle=document.getElementById("menu-toggle"),navLinks=document.getElementById("nav-links");
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
navLinks.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("current-year").textContent=new Date().getFullYear();
renderPosts();