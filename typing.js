// typing.js
export function initTyping() {
  const el = document.querySelector('#typing-word');
  if (!el) return;
  const words = [
    "e v i t",
    "e a l t i m e",
    "e a s o n i n g",
    "e v i e w",
    "o u t i n g",
    "e c o g n i t i o n",
    "e c o n s t r u c t i o n",
    "e g u l a t i o n",
    "e p o r t i n g",
    "e f i n e m e n t",
    "e c o m p l e t i o n",
    "e i n f o r c e m e n t",
    "e s o l u t i o n",
    "e n d e r i n g",
    "e s e a r c h",
  ];
  let wi = 0, ci = 0, deleting = false;
  function tick() {
    const word = words[wi];
    if (!deleting) {
      ci++;
      el.textContent = word.slice(0, ci);
      if (ci === word.length) { deleting = true; setTimeout(tick, 1200); return; }
    } else {
      ci--;
      el.textContent = word.slice(0, ci);
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(tick, 300); return; }
    }
    setTimeout(tick, deleting ? 30 : 70);
  }
  tick();
}
