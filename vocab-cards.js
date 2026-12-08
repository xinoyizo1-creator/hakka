(() => {
  const entries = [
    { word: "𠊎", roman: "ngaiˇ", meaning: "我、自己", note: "用來介紹自己，也常出現在日常對話。", group: "日常" },
    { word: "你", roman: "ngiˇ", meaning: "你", note: "和熟悉的人交談時會用到的稱呼。", group: "日常" },
    { word: "好", roman: "hoˋ", meaning: "好、很好", note: "可以表達肯定，也常和其他詞組合使用。", group: "日常" },
    { word: "食", roman: "siidˋ", meaning: "吃、食物", note: "和飲食有關的基本動詞。", group: "生活" },
    { word: "水", roman: "suiˋ", meaning: "水", note: "生活中常見的自然與飲用水。", group: "生活" },
    { word: "屋下", roman: "vugˋ haˊ", meaning: "家、家裡", note: "也帶有回家、家人與歸屬感的意象。", group: "生活" },
    { word: "心肝", roman: "simˊ gonˊ", meaning: "心、心裡珍惜的人", note: "常用來表達情感與親近。", group: "情感" },
    { word: "愛", roman: "oiˋ", meaning: "愛、喜歡", note: "可以用來寫親情、友情或對故鄉的情感。", group: "情感" },
    { word: "山", roman: "sanˊ", meaning: "山", note: "山巒、山路與家鄉景色都能成為歌詞意象。", group: "自然" },
    { word: "風", roman: "fungˊ", meaning: "風", note: "可寫季節、遠行，也可比喻消息與思念。", group: "自然" },
    { word: "日頭", roman: "ngitˋ teuˇ", meaning: "太陽", note: "可描寫白天、日常和田野的光線。", group: "自然" },
    { word: "月光", roman: "ngiedˋ gongˊ", meaning: "月光", note: "很適合用來描寫夜晚、等待或想念。", group: "自然" },
    { word: "山歌", roman: "sanˊ goˊ", meaning: "山歌", note: "山歌是客家音樂文化中常見的歌唱形式。", group: "文化" }
  ];
  const root = document.querySelector(".workspace");
  if (!root) return;

  root.insertAdjacentHTML("afterend", `
    <section class="vocab-section" id="vocab-cards" aria-labelledby="vocabTitle">
      <div class="vocab-heading">
        <div>
          <span class="section-kicker">02 / LEARN A WORD</span>
          <h2 id="vocabTitle">客語基礎詞彙卡<span class="heading-dot">.</span></h2>
          <p>翻開一張卡，認識一個能帶進生活或歌詞的客語詞。</p>
        </div>
        <label class="vocab-search"><span aria-hidden="true">⌕</span><input id="vocabSearch" type="search" placeholder="找詞語或意思…" aria-label="搜尋基礎詞彙卡" /></label>
      </div>
      <div class="vocab-filters" role="group" aria-label="基礎詞彙分類">
        <button class="vocab-filter active" data-vocab-group="全部" aria-pressed="true">全部</button>
        <button class="vocab-filter" data-vocab-group="日常" aria-pressed="false">日常</button>
        <button class="vocab-filter" data-vocab-group="生活" aria-pressed="false">生活</button>
        <button class="vocab-filter" data-vocab-group="情感" aria-pressed="false">情感</button>
        <button class="vocab-filter" data-vocab-group="自然" aria-pressed="false">自然</button>
        <button class="vocab-filter" data-vocab-group="文化" aria-pressed="false">文化</button>
        <span class="vocab-count" id="vocabCount" aria-live="polite"></span>
      </div>
      <div class="vocab-grid" id="vocabGrid" aria-live="polite"></div>
      <p class="vocab-note">拼音為四縣腔入門示例，僅供創作與認字參考；腔調、地區及個人讀音可能不同，請以母語者或教育部辭典校訂為準。</p>
    </section>`);

  let group = "全部";
  const grid = document.getElementById("vocabGrid");
  const search = document.getElementById("vocabSearch");
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const shown = entries.filter(item => (group === "全部" || item.group === group) &&
      [item.word, item.roman, item.meaning, item.note, item.group].join(" ").toLocaleLowerCase().includes(query));
    document.getElementById("vocabCount").textContent = `${shown.length} 張卡片`;
    grid.innerHTML = shown.length ? shown.map((item, index) => `
      <article class="vocab-card" data-card="${index}">
        <button class="vocab-face" type="button" aria-expanded="false" aria-label="翻開${escape(item.word)}詞彙卡">
          <span class="vocab-card-top"><span>${escape(item.group)}</span><span>WORD ${String(index + 1).padStart(2, "0")}</span></span>
          <span class="vocab-word">${escape(item.word)}</span>
          <span class="vocab-roman">${escape(item.roman)}</span>
          <span class="vocab-flip-hint">點一下看意思 <b>↗</b></span>
        </button>
        <div class="vocab-back" hidden>
          <span class="vocab-meaning-label">MEANING / 意思</span>
          <strong>${escape(item.meaning)}</strong>
          <p>${escape(item.note)}</p>
          <div class="vocab-actions">
            <button type="button" class="vocab-add" data-add-word="${escape(item.word)}">＋ 加入創作</button>
            <button type="button" class="vocab-speak" data-speak-word="${escape(item.word)}" aria-label="朗讀${escape(item.word)}漢字提示">♪</button>
          </div>
        </div>
      </article>`).join("") : `<div class="vocab-empty">找不到這個詞，試試其他關鍵字。</div>`;
  }

  document.querySelectorAll(".vocab-filter").forEach(button => button.addEventListener("click", () => {
    group = button.dataset.vocabGroup;
    document.querySelectorAll(".vocab-filter").forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    render();
  }));
  search.addEventListener("input", render);
  grid.addEventListener("click", event => {
    const face = event.target.closest(".vocab-face");
    if (face) {
      const card = face.closest(".vocab-card");
      const back = card.querySelector(".vocab-back");
      const opened = face.getAttribute("aria-expanded") === "true";
      face.setAttribute("aria-expanded", String(!opened));
      face.setAttribute("aria-label", `${opened ? "翻開" : "收合"}${card.querySelector(".vocab-word").textContent}詞彙卡`);
      back.hidden = opened;
      card.classList.toggle("is-open", !opened);
      return;
    }
    const add = event.target.closest("[data-add-word]");
    if (add) {
      const input = document.getElementById("searchInput");
      const word = add.dataset.addWord;
      if (input) {
        input.value = word;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        const match = [...document.querySelectorAll("#wordList .word-card")].find(card => card.querySelector(".word-hanzi")?.textContent === word);
        match?.querySelector("[data-pick]")?.click();
        document.getElementById("studio")?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    const speak = event.target.closest("[data-speak-word]");
    if (speak) {
      if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
        const utterance = new SpeechSynthesisUtterance(speak.dataset.speakWord);
        utterance.lang = "zh-TW";
        utterance.rate = 0.82;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      } else {
        const toast = document.getElementById("toast");
        if (toast) { toast.textContent = "這個瀏覽器目前不支援語音提示。"; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2100); }
      }
    }
  });
  render();
})();
