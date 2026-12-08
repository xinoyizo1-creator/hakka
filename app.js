(() => {
  const words = [
    {han:"山", pinyin:"sanˊ", zhuyin:"ㄙㄢˊ", mandarin:"shān", english:"mountain", sound:"sahn (rising)", category:"自然", dialect:"四縣腔"},
    {han:"水", pinyin:"suiˋ", zhuyin:"ㄙㄨㄟˋ", mandarin:"shuǐ", english:"water", sound:"sway (falling)", category:"自然", dialect:"四縣腔"},
    {han:"風", pinyin:"fungˊ", zhuyin:"ㄈㄥˊ", mandarin:"fēng", english:"wind", sound:"foong (rising)", category:"自然", dialect:"四縣腔"},
    {han:"月", pinyin:"ngiedˋ", zhuyin:"ㄩㄝˋ", mandarin:"yuè", english:"moon", sound:"nyet (short, falling)", category:"自然", dialect:"四縣腔"},
    {han:"心", pinyin:"simˊ", zhuyin:"ㄒㄧㄣ", mandarin:"xīn", english:"heart", sound:"seem (rising)", category:"情感", dialect:"四縣腔"},
    {han:"愛", pinyin:"oiˋ", zhuyin:"ㄞˋ", mandarin:"ài", english:"love", sound:"oy (falling)", category:"情感", dialect:"四縣腔"},
    {han:"屋", pinyin:"vugˋ", zhuyin:"ㄨ", mandarin:"wū", english:"home / house", sound:"ook (short, checked tone)", category:"生活", dialect:"四縣腔"},
    {han:"食", pinyin:"siidˋ", zhuyin:"ㄕˊ", mandarin:"shí", english:"eat / food", sound:"sheet (short, checked tone)", category:"生活", dialect:"四縣腔"},
    {han:"𠊎", pinyin:"ngaiˇ", zhuyin:"ㄞˊ（近似）", mandarin:"我 wǒ", english:"I / me", sound:"nye (rising)", category:"生活", dialect:"四縣腔"},
    {han:"好", pinyin:"hoˋ", zhuyin:"ㄏㄠˇ（近似）", mandarin:"hǎo", english:"good / well", sound:"haw (falling)", category:"情感", dialect:"四縣腔"},
    {han:"山歌", pinyin:"sanˊ goˊ", zhuyin:"ㄕㄢ ㄍㄜ", mandarin:"shāngē", english:"mountain song", sound:"sahn-gaw (rising tones)", category:"音樂", dialect:"四縣腔"}
  ];
  const $ = (s) => document.querySelector(s);
  const escapeHTML = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const state = { category:"全部", tab:"english", picked:[], current:null, used:new Set() };
  const get = id => document.getElementById(id);
  const safeRead = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const saved = () => safeRead("songlab-saved", []);
  const toast = message => { const el=get("toast"); el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2100); };

  function renderWords() {
    const q=get("searchInput").value.trim().toLocaleLowerCase();
    const filtered=words.filter(w=>(state.category==="全部"||w.category===state.category)&&[w.han,w.pinyin,w.zhuyin,w.mandarin,w.english,w.sound,w.category,w.dialect].join(" ").toLocaleLowerCase().includes(q));
    get("resultCount").textContent=String(filtered.length).padStart(2,"0");
    document.querySelectorAll(".filter").forEach(b=>{const count=words.filter(w=>b.dataset.category==="全部"||w.category===b.dataset.category).length;const badge=b.querySelector("span");if(badge)badge.textContent=String(count).padStart(2,"0");});
    get("wordList").innerHTML=filtered.length?filtered.map(w=>`<article class="word-card"><div class="word-main"><span class="word-hanzi">${w.han}</span><span class="word-roman">${w.pinyin}</span><span class="word-category">${w.category}</span></div><div class="word-meta">注音 ${w.zhuyin} · 華語 ${w.mandarin}<br><span class="word-english">${w.english} · 約音 ${w.sound}</span><br><span class="word-dialect">${w.dialect} · 臺灣客家語拼音方案</span></div><div class="word-actions"><button class="icon-btn" data-pick="${w.han}" title="加入創作詞彙" aria-label="將${w.han}加入創作">＋</button><button class="icon-btn ${saved().some(x=>x.type==="word"&&x.item.han===w.han)?"saved":""}" data-save-word="${w.han}" title="收藏詞彙" aria-label="收藏${w.han}">♡</button></div></article>`).join(""):`<div class="empty-state">找不到符合的詞，試試漢字、拼音或英文意思。</div>`;
  }
  const themes={"回家的路":["轉屋下个路","行過長長个街路，遠遠聽著屋下人喊𠊎；月光照入窗仔肚，心肝慢慢尋著歸途。","𠊎行過山，𠊎行過水，風个聲音陪𠊎轉屋下；一擺又一擺，心肝知影，屋下就在有你个所在。","路燈一盞一盞亮，熟似个聲在前方；將心內个話唱出來，天光以前就到屋下。",["𠊎","屋","月"]],"山林與風":["風行過个山","山頂个風輕輕吹，樹葉知影春天轉；𠊎在石階停一下，聽山歌行入雲背後。","風啊風，請你帶𠊎行；行過山、行過水，行到日頭落山个所在，還有一蕊花等𠊎。","溪水沿路唱，月光落在衫；若係心肝有方向，遠路也行得完。",["山","風","水"]],"青春與約定":["月光下个約定","放學鐘聲漸漸遠，書包背起青春个夢；講好下擺還愛見，笑聲留在樹仔下。","你講未來像天頂个星，𠊎講逐一步都陪你行；山外還有新个世界，心肝毋使驚。","若有一日行較遠，請記得這首細細个歌；約定毋使講到永遠，記得有你就已經好。",["心","好","𠊎"]],"夜市散步":["夜市燈火光","夜市个燈火一儕一儕，熱鬧聲飄過街路脣；你買一碗甜甜个湯，𠊎分你聽一段歌。","行啊行，行過夜市長長个路；人聲、香味、笑聲，攏係今晡日个祝福。","月光共下行轉去，風肚還有糖个香；這條熟似个街路，記得𠊎兜个模樣。",["月","風","食"]],"田野四季":["田脣四季歌","春風吹過田脣頭，秧仔青青伸懶腰；𠊎聽阿婆講古早，日頭落山還毋想走。","一季一季个花開，一年一年个歌唱；田水映著天頂个雲，故鄉就在心肝項。","秋風帶來穀香味，冬日暖暖照門前；明年春天還會到，咱个故事唱毋忒。",["風","山","心"]],"老街記憶":["老街个慢時光","石板路脣个店頭，木窗仔還有舊个花；老朋友喊𠊎个名，像係昨日正行過。","老街啊老街，請你記得𠊎；細細个腳步行過，變成心肝肚个歌。","月光照著紅磚牆，風吹過舊牌樓；若係有一日轉來，請分𠊎再聽一擺。",["月","風","𠊎"]]};
  const englishGloss={"四縣腔":"Sixian Hakka","海陸腔":"Hailu Hakka","大埔腔":"Dapu Hakka","饒平腔":"Raoping Hakka","詔安腔":"Zhao'an Hakka"};
  function currentLyrics(){const d=get("songDialect").value;return state.current.parts.map(t=>t.replaceAll("𠊎",d==="四縣腔"?"𠊎":"𠊎"));}
  function updatePrompt(){
    const theme=get("themeSelect").value, genre=get("genreSelect").value, mood=get("moodSelect").value, dialect=get("songDialect").value, tempo=get("tempoSelect").value, vocal=get("vocalSelect").value;
    const lyric=currentLyrics(), section=get("sectionSelect")?.value||"all";
    const selected=section==="all"?lyric:[section==="verse"?lyric[1]:section==="chorus"?lyric[2]:lyric[3]];
    const en=`Create an original ${genre} song in ${englishGloss[dialect]}, with a ${mood} mood. ${vocal}; ${tempo}. Feature warm acoustic guitar, subtle Taiwanese folk textures and gentle modern production. Keep the Hakka lead vocal clear and natural. Structure: [Verse] [Chorus] [Bridge]. Theme: ${theme}. Use the following draft only as lyrical inspiration; preserve the Hakka text and do not translate it into Mandarin:\n${selected.join("\n\n")}`;
    const zh=`曲風：${genre}｜情緒：${mood}｜腔調：${dialect}｜人聲：${vocal}｜速度：${tempo}\n主題：${theme}。以清楚自然的客語演唱，加入溫暖木吉他與細緻民謠質地，安排 [Verse]、[Chorus]、[Bridge]。歌詞草稿：\n${selected.join("\n\n")}`;
    get("promptText").textContent=state.tab==="english"?en:zh;
  }
  function renderSong(){
    const lyric=currentLyrics(), theme=get("themeSelect").value, section=get("sectionSelect")?.value||"all";
    const names=["主歌 / VERSE","副歌 / CHORUS","橋段 / BRIDGE"], translations=["以生活畫面建立故事，讓客語詞彙帶出記憶。","把主題與情緒收進一句容易跟唱的核心句。","換一個角度回望，替歌曲帶來轉折與收束。"];
    get("songTitle").textContent=state.current.title;get("songTranslation").textContent=`${theme} · ${get("moodSelect").value} · ${get("songDialect").value}`;
    const blocks=[...document.querySelectorAll(".lyric-block")];
    const bridge=document.getElementById("bridgeBlock");if(bridge)bridge.remove();
    lyric.forEach((text,i)=>{
      let block=blocks[i];if(i===2){block=document.createElement("div");block.id="bridgeBlock";block.className="lyric-block";block.innerHTML='<div class="lyric-label"><span>BRIDGE <b>橋段</b></span><span>⌁</span></div><p></p><p class="romanization"></p><p class="translation"></p>';blocks[1].after(block);}
      block.querySelector("p").textContent=text;
      block.querySelector(".romanization").textContent=`${get("songDialect").value} · 拼音請依實際腔調校訂`;
      block.querySelector(".translation").textContent=translations[i];
      block.style.display=(section==="all"||section===["verse","chorus","bridge"][i])?"":"none";
    });
    get("inspiredWords").innerHTML=state.current.words.map(w=>`<button class="word-chip" data-pick="${w}">＋ ${w}</button>`).join("");
    const isSaved=saved().some(x=>x.type==="song"&&x.item.title===state.current.title);get("saveBtn").classList.toggle("saved",isSaved);get("saveBtn").textContent=isSaved?"♥":"♡";
    updatePrompt();
  }
  function generate(){const theme=get("themeSelect").value;let [title,verse,chorus,bridge,seed]=themes[theme];if(state.used.has(theme)){state.used.delete(theme);[title,verse,chorus,bridge,seed]=themes[theme];}state.used.add(theme);state.current={title,verse,chorus,bridge,parts:[title,verse,chorus,bridge],words:[...new Set([...seed,...state.picked])].slice(0,5)};renderSong();}
  function persist(item,type){const list=saved();const exists=list.some(x=>x.type===type&&(type==="word"?x.item.han===item.han:x.item.title===item.title));const next=exists?list.filter(x=>!(x.type===type&&(type==="word"?x.item.han===item.han:x.item.title===item.title))):[{type,item,date:new Date().toISOString()},...list];localStorage.setItem("songlab-saved",JSON.stringify(next));get("savedCount").textContent=next.length;renderWords();if(type==="song")renderSong();toast(exists?"已從收藏移除":"已收藏到這部裝置");}
  function init(){
    const filterRow=$(".filter-row");filterRow.insertAdjacentHTML("beforeend",'<button class="filter" data-category="音樂">音樂</button>');
    $(".controls").insertAdjacentHTML("beforeend",'<label>輸出段落<select id="sectionSelect"><option value="all">全曲草稿</option><option value="verse">主歌</option><option value="chorus">副歌</option><option value="bridge">橋段</option></select></label>');
    const note=$(".source-note");note?.classList.add("source-note");
    document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");state.category=b.dataset.category;renderWords();}));
    get("searchInput").addEventListener("input",renderWords);get("searchInput").addEventListener("keydown",e=>{if(e.key==="Escape")e.currentTarget.value="",renderWords();});
    document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();get("searchInput").focus();}});
    get("wordList").addEventListener("click",e=>{const pick=e.target.closest("[data-pick]");if(pick){state.picked=[...new Set([...state.picked,pick.dataset.pick])];generate();toast(`${pick.dataset.pick} 已加入創作詞彙`);return;}const save=e.target.closest("[data-save-word]");if(save){persist(words.find(w=>w.han===save.dataset.saveWord),"word");}});
    get("inspiredWords").addEventListener("click",e=>{const b=e.target.closest("[data-pick]");if(b){state.picked=[...new Set([...state.picked,b.dataset.pick])];state.current.words=[...new Set([...state.current.words,b.dataset.pick])];renderSong();toast(`${b.dataset.pick} 已加入創作詞彙`);}});
    get("generateBtn").addEventListener("click",generate);get("saveBtn").addEventListener("click",()=>persist(state.current,"song"));
    ["themeSelect","genreSelect","moodSelect","songDialect","tempoSelect","vocalSelect","sectionSelect"].map(get).filter(Boolean).forEach(el=>el.addEventListener("change",()=>{if(el.id==="themeSelect")generate();else renderSong();}));
    document.querySelectorAll(".prompt-tab").forEach(b=>b.addEventListener("click",()=>{state.tab=b.dataset.tab;document.querySelectorAll(".prompt-tab").forEach(t=>{t.classList.toggle("active",t===b);t.setAttribute("aria-selected",String(t===b));});updatePrompt();}));
    get("copyBtn").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(get("promptText").textContent);get("copyStatus").textContent="Prompt 已複製，可以貼到音樂生成工具。";toast("Prompt 已複製");}catch{const range=document.createRange();range.selectNodeContents(get("promptText"));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);get("copyStatus").textContent="瀏覽器未提供剪貼簿權限，文字已選取，請按 Ctrl+C 複製。";}});
    get("exportBtn").addEventListener("click",()=>{const payload={app:"山歌研究所 SongLab",exportedAt:new Date().toISOString(),saved:saved(),current:state.current,prompt:get("promptText").textContent};const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="songlab-notes.json";a.click();URL.revokeObjectURL(a.href);toast("已匯出 JSON 筆記");});
    get("savedCount").textContent=saved().length;get("year").textContent=new Date().getFullYear();
    const note=document.createElement("p");note.className="source-note";note.innerHTML='目前詞表以四縣腔作示例；選擇其他腔調可設定歌曲方向，詞表拼音不會自動轉腔。發音提示為近似讀法，創作歌詞的客語拼音待母語者校訂。<a href="https://language.moe.gov.tw/001/Upload/files/site_content/M0001/language_112/wp-content/uploads/2023/06/%E6%8B%BC%E9%9F%B3%E6%96%B9%E6%A1%88%E5%8F%8A%E4%BD%BF%E7%94%A8%E8%AA%AA%E6%98%8E.pdf" target="_blank" rel="noreferrer">教育部臺灣客家語拼音方案 ↗</a>';
    $(".dict-foot").after(note);
    renderWords();generate();
  }
  init();
})();
