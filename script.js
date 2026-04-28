async function translateChunks(text, lang) {
  let chunks = text.match(/.{1,400}/g) || [];
  let result = "";

  for (let i = 0; i < chunks.length; i++) {
    document.getElementById("status").innerText =
      `جاري الترجمة... ${Math.floor((i / chunks.length) * 100)}%`;

    try {
      let res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${lang}&dt=t&q=${encodeURIComponent(chunks[i])}`
      );

      let data = await res.json();

      let translated = data[0].map(x => x[0]).join("");
      result += translated + " ";

      await new Promise(r => setTimeout(r, 150));

    } catch (e) {
      console.log("خطأ:", e);
    }
  }

  return result;
}