// app/components/a/Hero.jsx
// ヘッダー: 人物を抜いた背景 → 人物のシルエット → 名前 → 切り抜いた人物 の順に重ね、人物だけが名前の手前に立つ。
// 人物とシルエットは背景より少し大きくし、人物だけを横にずらしてシルエットを覗かせる
// （design-a.css の --cut-scale / --cut-dx）。
// 写真は public/hero-photos.json の候補から、アクセスごとにランダムで選ぶ。
// 選ぶのはページの読み込み中に動く小さなスクリプト（pickScript）。HTML には写真の URL を書かないので、
// 選ばなかった写真を読み込むことがなく、選んだ写真は React の起動を待たずに読み込みが始まる。
"use client";
import { useEffect, useRef, useState } from "react";
import photos from "@/public/hero-photos.json";
import { ChevronDown } from "./icons";

// 改行（\n）を <br /> にする
export function Lines({ text }) {
  const parts = String(text).split("\n");
  return parts.map((line, i) => (
    <span key={i}>
      {line}
      {i < parts.length - 1 && <br />}
    </span>
  ));
}

// 写真の1層。WebP（1200 / 2000px）と、古いブラウザ向けの PNG（1200px）。どちらも透過あり。
// 背景は人物を抜いた写真、手前は人物だけ。
// 画像と public/hero-photos.json は scripts/make-hero.sh で作る（元写真と切り抜きは photo-sources ブランチの Portfolio/face）
// id が null（まだ選んでいない）の間は、URL を付けずに <img> だけ置く。
function Layer({ basePath, id, kind, className }) {
  const base = `${basePath}/image/hero/${id}-${kind}`;
  return (
    <picture>
      {id && <source type="image/webp" srcSet={`${base}-1200.webp 1200w, ${base}-2000.webp 2000w`} sizes={SIZES} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={className} src={id ? `${base}-1200.png` : undefined} alt="" decoding="async" />
    </picture>
  );
}

// JS が動かない環境では1枚目をそのまま見せる
function NoScriptLayer(props) {
  return (
    <noscript>
      <Layer {...props} id={photos[0].id} />
    </noscript>
  );
}

const SIZES = "100vw";

// ページの読み込み中に写真を選び、その写真（背景と切り抜き）の先読みを始めるスクリプト。
// 選んだ番号は自分の data-picked に残し、Hero が読む。?photo=kan03 のように指定すると、その写真に固定（確認用）。
// 先読みの srcset / sizes は Layer の <source> と同じにする（同じファイルが選ばれ、二重に読み込まない）
const pickScript = (basePath) => `(function(){
var ids=${JSON.stringify(photos.map((p) => p.id))};
var i=ids.indexOf(new URLSearchParams(location.search).get("photo"));
if(i<0)i=Math.floor(Math.random()*ids.length);
document.currentScript.dataset.picked=i;
["bg","cut"].forEach(function(kind){
var base=${JSON.stringify(basePath)}+"/image/hero/"+ids[i]+"-"+kind;
var link=document.createElement("link");
link.rel="preload";link.as="image";link.type="image/webp";
link.setAttribute("imagesrcset",base+"-1200.webp 1200w, "+base+"-2000.webp 2000w");
link.setAttribute("imagesizes",${JSON.stringify("100vw")});
document.head.appendChild(link);
});
})()`;

export default function Hero({ a, basePath, children }) {
  const mediaRef = useRef(null);
  const pickRef = useRef(null);
  // どの写真かは pickScript が決める。それを読むまでは null（写真は置かず、位置の計算には1枚目の値を使う）
  const [index, setIndex] = useState(null);
  const photo = photos[index ?? 0];
  const shownId = index === null ? null : photo.id;
  // シルエットのマスクに使う切り抜き画像（人物の <img> が実際に読み込んだもの）
  const [silSrc, setSilSrc] = useState(null);
  // 選んだ写真の背景・切り抜き・シルエットが読み込み終わるまで false（その間は写真を隠す）
  const [ready, setReady] = useState(false);
  const silOk = silSrc && silSrc.includes(`/${photo.id}-cut-`);

  useEffect(() => {
    // pickScript が選んだ番号を使う。サイト内の移動でこのページに来たときはスクリプトが動かないので、ここで選ぶ
    const picked = Number(pickRef.current?.dataset.picked ?? NaN);
    setIndex(picked >= 0 && picked < photos.length ? picked : Math.floor(Math.random() * photos.length));
  }, []);

  // object-fit: cover で写真が切り詰められる位置を計算し、
  // 狭い画面では顔を中央に寄せ、名前を（拡大した）人物の頭の位置に合わせる
  useEffect(() => {
    const el = mediaRef.current;
    const layout = () => {
      const wc = el.clientWidth, hc = el.clientHeight;
      if (!wc || !hc) return;
      const wd = Math.max(wc, hc * photo.aspect), hd = wd / photo.aspect;  // 表示される写真の大きさ
      let pos = 0.5;
      if (wd > wc + 1) pos = Math.min(1, Math.max(0, (wc / 2 - photo.fx * wd) / (wc - wd)));
      el.style.setProperty("--ox", `${(pos * 100).toFixed(1)}%`);
      // 人物とシルエットは顔の真下・写真の下端を中心に拡大する
      el.style.setProperty("--face-x", `${((wc - wd) * pos + photo.fx * wd).toFixed(1)}px`);
      const scale = parseFloat(getComputedStyle(el).getPropertyValue("--cut-scale")) || 1;
      const hairTop = hc - (hc - ((hc - hd) / 2 + photo.hair * hd)) * scale;
      // 名前は頭の上端に合わせるが、写真の上端からはみ出さないところまでしか上げない
      // （名前は translateY(-62%) で上にずらしているので、その分を足して比べる）
      const name = el.querySelector(".a-hero-name");
      const minTop = 14 + name.offsetHeight * 0.62;
      const top = Math.max(hairTop, minTop);
      el.style.setProperty("--name-top", `${top.toFixed(1)}px`);
      // シルエットは人物と同じ画像を使う（キャッシュが効く）。前の写真のものは使わない
      const src = cut.currentSrc;
      if (src.includes(`/${photo.id}-cut-`)) setSilSrc(src);
    };
    const cut = el.querySelector(".a-layer-cut");
    layout();
    window.addEventListener("resize", layout);
    cut.addEventListener("load", layout);
    return () => {
      window.removeEventListener("resize", layout);
      cut.removeEventListener("load", layout);
    };
  }, [photo]);

  // 写真を選び直したら、新しい写真の画像がそろうまで隠す。
  // 背景と切り抜きが別々のタイミングで出たり、前の写真が一瞬見えたりするのを防ぐ。
  // 読み込みが長引いても3秒で見せる
  useEffect(() => {
    if (index === null) return;
    setReady(false);
    const el = mediaRef.current;
    let cancelled = false;
    const loaded = (img) =>
      new Promise((resolve) => {
        const check = () => {
          if (img.complete && img.currentSrc.includes(`/${photo.id}-`)) {
            img.decode().then(resolve, resolve);
            return true;
          }
          return false;
        };
        if (check()) return;
        const onDone = () => check() && cleanup();
        const onError = () => { cleanup(); resolve(); };
        const cleanup = () => {
          img.removeEventListener("load", onDone);
          img.removeEventListener("error", onError);
        };
        img.addEventListener("load", onDone);
        img.addEventListener("error", onError);
      });
    const imgs = [...el.querySelectorAll(".a-layer-bg, .a-layer-cut")];
    const timeout = new Promise((resolve) => setTimeout(resolve, 3000));
    Promise.race([Promise.all(imgs.map(loaded)), timeout]).then(() => {
      if (!cancelled) setReady(true);
    });
    return () => { cancelled = true; };
  }, [index, photo]);

  const { hero, nav } = a;

  return (
    <header className="a-hero">
      {/* 写真の幅はサイトの中身の幅（--a-content）まで。狭い画面では画面幅いっぱい。
          data-side: 重ねるカード（children）を人物と反対側の下隅に置く */}
      <div className="a-hero-frame" data-side={photo.fx > 0.6 ? "left" : "right"}>
        <div
          ref={mediaRef}
          className={`a-hero-media${ready && silOk ? "" : " is-pending"}`}
          style={{ "--hair": photo.hair }}
        >
          {/* 写真の <img> より前に置く（読み込み中にここで写真が決まる）。
              data-picked はスクリプトが足すので、その差分は警告しない */}
          <script ref={pickRef} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: pickScript(basePath) }} />
          <NoScriptLayer basePath={basePath} kind="bg" className="a-layer a-layer-bg" />
          <Layer basePath={basePath} id={shownId} kind="bg" className="a-layer a-layer-bg" />
          {silOk && <div className="a-layer a-layer-sil" style={{ "--sil": `url("${silSrc}")` }} />}
          <div className="a-hero-shade" />
          <h1 className="a-hero-name">{hero.headline}</h1>
          <NoScriptLayer basePath={basePath} kind="cut" className="a-layer a-layer-cut" />
          <Layer basePath={basePath} id={shownId} kind="cut" className="a-layer a-layer-cut" />
        </div>
        {children}
      </div>

      {/* 写真の枠（overflow: hidden）の外に置き、次のセクションにまたがって見えるようにする */}
      <a className="a-scroll" href="#profile" aria-label={nav.scroll}>
        <ChevronDown />
      </a>
    </header>
  );
}
