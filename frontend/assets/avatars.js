// See avatars/LICENSE.txt. No remote image URLs.
const animals = [
  ["fox", 25], ["panda", 221], ["frog", 151], ["tiger_face", 43],
  ["koala", 258], ["rabbit_face", 332], ["wolf", 204], ["cat_face", 32],
  ["penguin", 195], ["dog_face", 19], ["bear", 42], ["unicorn", 290],
  ["hamster", 15], ["monkey_face", 158], ["pig_face", 345], ["lion", 35],
  ["mouse_face", 270], ["raccoon", 210], ["owl", 36], ["cow_face", 165],
  ["polar_bear", 204], ["dragon_face", 145], ["front-facing_baby_chick", 45], ["octopus", 310]
];
// Reuse artwork after the first ten profiles. Animals remain manual choices.
const art = [7,10,5,3,2,0,6,1,9,11].map(id => ["art-" + id, 260]);
const options = [...art, ...animals];
const icons = new Map(options.map(([name, hue]) => [name, {
  src: new URL("./avatars/" + name + (name === "art-9" ? ".jpg" : ".png"), import.meta.url).href,
  style: { "--avatar-tone": hue },
  name,
}]));
const phrases = {
  en: ["Change icon", "Close", "Fox|Panda|Frog|Tiger|Koala|Rabbit|Wolf|Cat|Penguin|Dog|Bear|Unicorn|Hamster|Monkey|Pig|Lion|Mouse|Raccoon|Owl|Cow|Polar bear|Dragon|Chick|Octopus"],
  zh: ["更换头像", "关闭", "狐狸|熊猫|青蛙|老虎|考拉|兔子|狼|猫|企鹅|狗|熊|独角兽|仓鼠|猴子|猪|狮子|老鼠|浣熊|猫头鹰|牛|北极熊|龙|小鸡|章鱼"],
  ja: ["アイコンを変更", "閉じる", "キツネ|パンダ|カエル|トラ|コアラ|ウサギ|オオカミ|ネコ|ペンギン|イヌ|クマ|ユニコーン|ハムスター|サル|ブタ|ライオン|ネズミ|アライグマ|フクロウ|ウシ|シロクマ|ドラゴン|ヒヨコ|タコ"],
  ko: ["아이콘 변경", "닫기", "여우|판다|개구리|호랑이|코알라|토끼|늑대|고양이|펭귄|강아지|곰|유니콘|햄스터|원숭이|돼지|사자|쥐|너구리|부엉이|소|북극곰|용|병아리|문어"],
};
export const iconCopy = lang => Object.hasOwn(phrases,lang) ? phrases[lang] : phrases.en;
const key = "shiftfold.profile-icons.v2";
export function assignIcons(profiles) {
  const ids = profiles.map(p => p.id).sort();
  const result = new Map();
  let previous;
  try { previous = JSON.parse(localStorage.getItem(key)); } catch {}
  const free = new Set(art.map(([name]) => name));
  for (const id of ids) {
    const chosen = icons.get(previous?.[id]);
    if (chosen) {
      result.set(id, chosen);
      free.delete(chosen.name);
    }
  }
  for (const id of ids) {
    if (result.has(id)) continue;
    let hash = 2166136261;
    for (const c of id) hash = Math.imul(hash ^ c.charCodeAt(0), 16777619);
    let index = (hash >>> 0) % art.length;
    while (free.size && !free.has(art[index][0])) index = (index + 1) % art.length;
    const name = art[index][0];
    result.set(id, icons.get(name));
    free.delete(name);
  }
  return result;
}
export function saveIcons(assigned) {
  const data = JSON.stringify(Object.fromEntries([...assigned].map(([id, icon]) => [id, icon.name])));
  try { if (localStorage.getItem(key) !== data) localStorage.setItem(key, data); } catch {}
}
export function pickIcon(current, copy, trigger, onPick) {
  const dialog = document.createElement("dialog");
  dialog.className = "icon-picker";
  dialog.setAttribute("aria-label", copy[0]);
  const title = document.createElement("h3");
  title.textContent = copy[0];
  const close = document.createElement("button");
  close.type = "button";
  close.className = "icon-dismiss";
  close.setAttribute("aria-label", copy[1]);
  async function dismiss() {
    if (dialog.classList.contains("popup-exit")) return;
    dialog.classList.add("popup-exit");
    dialog.inert = true;
    await Promise.allSettled(dialog.getAnimations({subtree:true}).map(a => a.finished));
    dialog.close();
  }
  dialog.oncancel = event => { event.preventDefault(); dismiss(); };
  close.onclick = () => dismiss();
  const grid = document.createElement("div");
  grid.className = "icon-grid";
  const artworkLabels = copy === phrases.en
    ? ["Amethyst", "Glass spheres", "Liquid chrome", "Contour", "Soft folds", "Dot wave", "Pink glass", "Pastel flow", "Sunset", "Cut paper"]
    : art.map((_,i) => copy[0] + " " + (i+1));
  const labels = [...artworkLabels, ...copy[2].split("|")];
  for (const [i,[name,hue]] of options.entries()) {
    const button = document.createElement("button");
    button.type = "button";
    if (name.startsWith("art-")) button.className = "artwork";
    button.title = labels[i];
    button.setAttribute("aria-label", labels[i]);
    button.setAttribute("aria-pressed", String(name === current.name));
    button.style.setProperty("--avatar-tone", hue);
    const img = new Image();
    img.src = icons.get(name).src;
    img.alt = "";
    img.draggable = false;
    button.append(img);
    button.onclick = () => {
      if (current.name !== name) onPick(icons.get(name));
      dismiss();
    };
    grid.append(button);
  }
  grid.onkeydown = event => {
    const delta = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-6, ArrowDown:6}[event.key];
    if (!delta) return;
    event.preventDefault();
    const i = [...grid.children].indexOf(event.target);
    grid.children[(i + delta + options.length) % options.length].focus();
  };
  dialog.append(title, close, grid);
  dialog.addEventListener("close", () => { dialog.remove(); trigger?.focus({preventScroll:true}); }, {once:true});
  dialog.onclick = e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss();
  };
  document.body.append(dialog);
  dialog.showModal();
  grid.querySelector('[aria-pressed="true"]').focus();
}
