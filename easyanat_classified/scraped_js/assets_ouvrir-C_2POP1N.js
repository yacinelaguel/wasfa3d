import{Ft as e,H as t,It as n,Nt as r,O as i,Tt as a,Vt as o,Xt as s,en as c,in as l,k as u,kt as d,l as f,lt as p,ot as m,rt as h,tn as g,u as _,vt as v,w as y,x as b}from"./three.module-6LNuBWct.js";import{t as x}from"./OrbitControls-BDPzvZ_N.js";import{n as S,t as C}from"./DRACOLoader-DhArX7EP.js";import{_ as w,c as T,f as E,g as D,h as O,l as k,m as A,p as j,u as M,v as N,y as P}from"./calques-Cq6CdrVp.js";import{t as F}from"./raccords-BQGGKq5X.js";import{n as I,t as L}from"./regards-LIBIU5x0.js";var ee=`:host {
  color-scheme: dark;
  font:
    15px/1.48 -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  color: #f4f3ef;
}
* {
  box-sizing: border-box;
}
main {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  height: 100%;
  background: #101316;
  color: #f4f3ef;
}
header,
nav,
footer,
.ligne,
.barre,
.onglets {
  display: flex;
  align-items: center;
  gap: 8px;
}
header {
  padding: 14px 22px;
  padding-top: max(14px, env(safe-area-inset-top));
  border-bottom: 1px solid #ffffff19;
  justify-content: space-between;
}
.logo {
  font-size: 19px;
  letter-spacing: -0.7px;
}
.logo i {
  color: #f5ce70;
  font-style: normal;
}
button,
select {
  font: inherit;
  background: #262c31;
  color: #f4f3ef;
  border: 1px solid #ffffff21;
  border-radius: 10px;
  padding: 8px 11px;
  cursor: pointer;
  line-height: 1.28;
}
button:hover,
select:hover {
  background: #374048;
}
button.actif {
  background: #f2d483;
  color: #261f12;
  border-color: #ffe598;
}
button:disabled {
  opacity: 0.42;
  cursor: default;
}
select {
  font-weight: 550;
  max-width: 45vw;
}
.contenu {
  display: grid;
  grid-template-columns: 1fr clamp(330px, 28vw, 440px);
  min-height: 0;
}
section {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: radial-gradient(ellipse at 50% 50%, #2a323a, transparent 71%);
}
h1,
h2,
p {
  margin: 0;
}
h1 {
  font-size: clamp(23px, 2.4vw, 36px);
  letter-spacing: -0.8px;
  line-height: 1.12;
}
h2 {
  font-size: 19px;
  line-height: 1.22;
  margin-bottom: 8px;
}
.titre {
  padding: 20px 3vw 0;
}
.k {
  font-size: 11px;
  letter-spacing: 1.55px;
  text-transform: uppercase;
  font-weight: 650;
  color: #edc775;
  margin-bottom: 6px;
}
.zone {
  position: relative;
  min-height: 0;
  flex: 1;
}
canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
}
aside {
  background: #191e22;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 22px 18px;
  border-left: 1px solid #333a3f;
}
footer {
  padding: 10px 24px 18px;
  color: #b5bcc1;
  font-size: 13px;
  flex-wrap: wrap;
}
footer span {
  flex: 1;
}
footer button {
  font-size: 13px;
}
.texte {
  background: #252c31;
  border-radius: 14px;
  padding: 15px;
  margin-bottom: 16px;
  border: 1px solid #ffffff10;
}
p + p {
  margin-top: 7px;
}
p {
  color: #e2e6e5;
}
small,
details {
  font-size: 12px;
  color: #bfcbcf;
}
details {
  margin-top: 16px;
  padding-bottom: 24px;
}
summary {
  cursor: pointer;
  color: #ecd294;
  margin-bottom: 6px;
}
a {
  color: #9edfd9;
}
.piece {
  text-align: left;
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: none;
  padding: 8px;
  line-height: 1.26;
  font-size: 14px;
}
.piece span {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  flex: none;
}
.ligne {
  gap: 4px;
  padding-block: 2px;
}
.ligne button + button {
  font-size: 11px;
  padding: 5px 8px;
  color: #c1c8cc;
}
.sel .piece {
  background: #434037;
  color: #f8d883;
}
.off {
  opacity: 0.55;
}
.bulle {
  pointer-events: none;
  position: fixed;
  max-width: 222px;
  border-radius: 8px;
  background: #15191ef5;
  color: #ffdf8d;
  padding: 6px 12px;
  font-weight: 600;
  box-shadow: 0 6px 20px #0005;
}
.bulle:empty {
  display: none;
}
.texte .barre {
  margin-top: 12px;
  font-size: 13px;
}
.texte small {
  display: block;
  margin-top: 11px;
}
.outils:not(:empty) {
  margin-bottom: 16px;
}
.onglets,
.barre {
  flex-wrap: wrap;
  gap: 6px;
}
.onglets button,
.barre button {
  font-size: 13px;
}
.outils select {
  width: 100%;
  max-width: 100%;
  margin-bottom: 8px;
}
.outils label {
  display: block;
  margin: 4px 0;
  font-size: 12px;
  color: #c5cfd7;
}
.directions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
  margin-bottom: 8px;
}
.directions button {
  font-size: 19px;
  padding: 5px;
}
.etiquette {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  line-height: 1.2;
  padding: 4px 7px;
  border-radius: 9px;
  white-space: nowrap;
  transform: translate(-50%, -50%);
  background: #14191eef;
  border: 1px solid #ffffff52;
  box-shadow: 0 2px 6px #0003;
}
.etiquette.actif {
  color: #261f12;
}
.etiquette span {
  height: 8px;
  width: 8px;
  border-radius: 50%;
}
.note {
  display: block;
  font-size: 12px;
  color: #a8b8bf;
  margin-top: 8px;
}
@media (max-width: 780px) {
  .contenu {
    grid-template-columns: 100%;
    grid-template-rows: 51% 49%;
  }
  header {
    padding: 9px 10px;
    padding-top: max(9px, env(safe-area-inset-top));
    gap: 5px;
  }
  nav {
    gap: 4px;
  }
  nav button,
  select,
  .retour {
    font-size: 14px;
    padding: 7px;
  }
  .logo {
    display: none;
  }
  select {
    max-width: 48vw;
  }
  .titre {
    padding: 10px 15px 0;
  }
  .k {
    font-size: 10px;
    margin-bottom: 5px;
  }
  h1 {
    font-size: 20px;
  }
  footer {
    font-size: 11px;
    padding: 3px 13px 10px;
  }
  footer span {
    display: none;
  }
  footer button {
    font-size: 12px;
    padding: 5px 8px;
  }
  aside {
    padding: 14px 16px max(16px, env(safe-area-inset-bottom));
    border-top: 1px solid #ffffff21;
  }
  .texte {
    font-size: 14px;
    padding: 11px 15px;
    margin-bottom: 12px;
  }
  h2 {
    font-size: 17px;
  }
  .directions button {
    font-size: 16px;
    padding: 4px;
  }
  .etiquette {
    font-size: 10px;
    padding: 3px 5px;
  }
}
.passages {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px;
}
.passages button {
  padding: 5px 10px;
  text-align: left;
  font-size: 13px;
}
.repere {
  width: 22px;
  height: 22px;
  padding: 0;
  justify-content: center;
  border-radius: 100%;
  border: 1px solid #ffdc8c;
  color: #ffe098;
  font-weight: 650;
  font-size: 11px;
}
.repere:hover {
  z-index: 3;
  background: #83582a;
  color: white;
}
.repere.cible {
  width: 34px;
  height: 34px;
  background: transparent;
  border: 2px solid #fcd775;
  box-shadow:
    0 0 0 1px #442a0f,
    inset 0 0 0 1px #442a0f;
}
@media (max-width: 780px) {
  .repere {
    width: 16px;
    height: 16px;
    font-size: 9px;
  }
  .passages {
    grid-template-columns: 1fr 1fr;
  }
  .passages button {
    font-size: 12px;
    padding: 4px 6px;
  }
}
.trait {
  position: absolute;
  height: 1px;
  transform-origin: left center;
  pointer-events: none;
  background: #fff2ba;
  box-shadow: 0 0 2px #221600;
}
.trait:before {
  content: "";
  position: absolute;
  left: -3px;
  top: -3px;
  background: #ffe299;
  width: 5px;
  height: 5px;
  border: 1px solid #40270b;
  border-radius: 50%;
}
.trait.survol {
  height: 2px;
  background: #ffb739;
  z-index: 1;
}
.repere {
  z-index: 2;
}
@media (max-width: 780px) {
  .repere:not(.cible) {
    width: 22px;
    height: 22px;
    font-size: 11px;
  }
}
`,R=e=>new g(...e),z=(e,t=1)=>new p({color:e,side:2,roughness:.48,transparent:t<1,opacity:t,depthWrite:t>=1});function B(e,t,n,r=48){return new m(new s(new f(e.map(R)),r,t,10,!1),z(n))}function V(e,t,n,r){let i=document.createElement(t);return r&&(i.className=r),n&&(i.textContent=n),e.append(i),i}function H(e,t,n,r){let i=V(e,`button`,t,r);return i.type=`button`,i.onclick=n,i}function U(e,t,n,r,i){let a=document.createElement(`select`);a.setAttribute(`aria-label`,t);for(let[e,t]of n)a.add(new Option(t,e));return a.value=r,a.onchange=()=>i(a.value),e.append(a),a}async function W(e,t){let n=new S,r=new C().setDecoderPath(`draco/`);n.setDRACOLoader(r);try{let r=t?await n.parseAsync(t,``):await n.loadAsync(`assets/ateliers/`+e+`.glb`),i={};return r.scene.traverse(e=>{e.isMesh&&(i[e.name]=e,e.material.dispose())}),i}finally{r.dispose()}}function G(e,t,n,i=!1){let a=e.attachShadow({mode:`open`});V(a,`style`,ee);let o=V(a,`main`);o.innerHTML=`<header><b class="logo">Easy <i>Anat</i></b><nav></nav></header>
   <div class="contenu"><section><div class="titre"><div class="k"></div><h1>Chargement…</h1></div>
   <div class="zone"></div><footer><span>Glisse pour tourner · Zoome pour explorer</span></footer></section>
   <aside><div class="outils"></div><div class="texte"></div><div class="k"></div><div class="pieces"></div><details><summary>Sources et limites</summary></details></aside></div><div class="bulle"></div>`;let s=e=>a.querySelector(e),f=s(`.zone`),p=s(`.outils`),m=s(`.texte`),h=s(`.bulle`);n?H(s(`header`),`← Retour`,n,`retour`):V(s(`header`),`small`,`Modèle 3D`);let g=new l({alpha:!0,antialias:!0}),_=g.domElement;g.setPixelRatio(Math.min(2,devicePixelRatio)),f.append(_);let y=new r,S=new v(29,1,.05,4e3);i&&S.up.set(0,0,1);let C=new x(S,_),w=new d,T=new Map,E=new Map;y.add(S,new u(16775923,11913960,1.53));for(let[e,t,n,r,i]of[[4,5,4,1.95,16773084],[-3,1,1,.85,14939391],[2,4,-3,1.7,14150143]]){let a=new b(i,r);a.position.set(e,t,n),S.add(a,a.target)}let D,O,k=!1,A=!1,j,M,N={scene:y,camera:S,zone:f,orbite:C,outils:p,info:m,pieces:T,footer:s(`footer`),aside:s(`aside`),draw:P,ajouter:F,montrer:q,cadrer:I,selection:K,description:W,menu:J,fin:X,fiche:G,visibilite:B,get ferme(){return A},get actif(){return O},get index(){return j?.selectedIndex}};function P(){A||(g.render(y,S),N.apresDessin?.())}C.addEventListener(`change`,P);function F(e,t,n,r){if(!t||T.has(e))throw Error(`Objet absent ou répété `+e);let i={id:e,mesh:t,nom:n,texte:r,couleur:null};return t.traverse(e=>{e.isMesh&&(E.set(e,i),i.couleur??=`#`+e.material.color.getHexString())}),T.set(e,i),y.add(t),t.visible=!1,i}function I(e,t,n,r,i=0){let a=Math.max(r,n/S.aspect)/(2*Math.tan(S.fov*Math.PI/360))+i;C.target.copy(R(e)),S.position.copy(C.target).addScaledVector(R(t).normalize(),a),C.minDistance=Math.max(1,a*.04),C.maxDistance=a*5,C.update(),P()}function L(){!f.clientWidth||!f.clientHeight||(S.aspect=f.clientWidth/f.clientHeight,S.updateProjectionMatrix(),g.setSize(f.clientWidth,f.clientHeight,!1),D?I(...D.cadre):P())}L();let z=new ResizeObserver(L);z.observe(f);function B(){for(let e of T.values())e.mesh.visible=D.ids.includes(e.id)&&!D.masques.has(e.id)&&(!k||O===e.id);P()}function W(e,t){m.replaceChildren(),V(m,`h2`,e);for(let e of[t].flat())V(m,`p`,e)}function G(){let e=s(`.pieces`);e.replaceChildren(),s(`aside > .k`).textContent=D.ids.length+(D.ids.length===1?` structure`:` structures`);for(let t of D.ids){let n=T.get(t),r=V(e,`div`,null,`ligne`+(t===O?` sel`:``)+(n.mesh.visible?``:` off`)),i=H(r,n.nom,()=>K(t),`piece`),a=document.createElement(`span`);a.style.background=n.couleur,i.prepend(a);let o=H(r,n.mesh.visible?`Masquer`:`Afficher`,()=>{D.masques.has(t)?D.masques.delete(t):D.masques.add(t),K(O===t?null:O,!1)});o.disabled=k}}function K(e,t=!0){if(D){e||(k=!1),O=e,h.textContent=``,e&&D.masques.delete(e);for(let[t,n]of E)t.material.emissive?.set(n.id===e?5846022:0);if(e){let t=T.get(e);W(t.nom,t.texte);let n=V(m,`div`,``,`barre`);H(n,k?`Tout revoir`:`Isoler`,()=>{k=!k,K(e)}),H(n,`Fermer`,()=>K(null))}else W(D.titre||`À repérer`,D.texte);N.apresSelection?.(e),B(),G(),t&&(s(`aside`).scrollTop=0)}}function q(e,t,n,r,i=!0){D={ids:e,cadre:t,texte:n,titre:r,masques:new Set},k=!1,K(null),i&&I(...t)}function J(e,n,r){let i=s(`nav`),a=r=>{let i=(r+e.length)%e.length;j.selectedIndex=i,p.replaceChildren(),h.textContent=``,s(`.titre .k`).textContent=t+`   ·   `+String(i+1).padStart(2,`0`)+` / `+e.length,s(`h1`).textContent=e[i],n(i)};H(i,`←`,()=>a(j.selectedIndex-1)).setAttribute(`aria-label`,`Vue précédente`),j=U(i,`Vue anatomique`,e.map((e,t)=>[t,e]),0,e=>a(+e)),H(i,`→`,()=>a(j.selectedIndex+1)).setAttribute(`aria-label`,`Vue suivante`),H(s(`footer`),`Réinitialiser`,()=>a(j.selectedIndex)),s(`details`).insertAdjacentHTML(`beforeend`,r),N.aller=a,a(0)}function Y(e){let t=_.getBoundingClientRect();w.setFromCamera(new c((e.clientX-t.left)*2/t.width-1,1-(e.clientY-t.top)*2/t.height),S);let n=w.intersectObjects([...T.values()].filter(e=>e.mesh.visible).map(e=>e.mesh),!0).filter(e=>e.object.visible);return E.get((n.find(e=>e.object.material.opacity>=.5)||n[0])?.object)}_.onpointerdown=e=>{M=e.isPrimary?[e.clientX,e.clientY]:null},_.onpointerup=e=>{if(M&&Math.hypot(e.clientX-M[0],e.clientY-M[1])<5){let t=Y(e);t&&N.clic?.(t.id)!==!0&&K(t.id)}M=null},_.onpointermove=e=>{let t=e.buttons||e.pointerType===`touch`?null:Y(e);h.textContent=t?.nom||``,h.style.left=Math.min(e.clientX+10,innerWidth-230)+`px`,h.style.top=e.clientY+16+`px`},_.onpointerleave=()=>h.textContent=``;function X(){A=!0,z.disconnect(),C.dispose(),N.nettoyer?.(),y.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),g.dispose(),g.forceContextLoss()}return N}var K=`<p>Maillages adaptés de <a href="https://www.z-anatomy.com/" target="_blank" rel="noopener">Z-Anatomy</a> (incluant BodyParts3D, © The Database Center for Life Science). Découpage et recoloration Easy Anat, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Les plans de coupe interrompent les structures à la limite du champ.</p>`,q={frontal:[15126443,`Frontal`,`Participe au plancher de la fosse antérieure par ses lames orbitaires.`],ethmoide:[8698277,`Ethmoïde`,`Sa lame criblée sépare la fosse crânienne antérieure des cavités nasales.`],sphenoide:[14789233,`Sphénoïde`,`Son corps porte la selle turcique. Repère les petites ailes, les grandes ailes et les processus ptérygoïdes.`],td:[14060926,`Temporal droit`,`Sa partie pétreuse abrite l’oreille interne et le canal carotidien.`],tg:[14060926,`Temporal gauche`,`Le bord supérieur du rocher sépare les fosses crâniennes moyenne et postérieure.`],occipital:[10664393,`Occipital`,`Entoure le foramen magnum et forme la partie inférieure du clivus.`]},J={i:`Filets, bulbe et tractus olfactifs · I`,ii:`Nerf optique · II`,iii:`Nerf oculomoteur · III`,iv:`Nerf trochléaire · IV`,v:`Trijumeau et origine de V3`,v1:`Nerf ophtalmique · V1`,v2:`Nerf maxillaire · V2`,v3a:`V3 · division antérieure`,v3p:`V3 · division postérieure`,vi:`Nerf abducens · VI`,vii:`Nerf facial · VII`,viii:`Nerf vestibulocochléaire · VIII`,vest:`Nerf vestibulaire`,coch:`Nerf cochléaire`,ix:`Nerf glossopharyngien · IX`,x:`Nerf vague · X`,xi:`Nerf accessoire · XI`,xii:`Nerf hypoglosse · XII`},Y={ao:`Artère ophtalmique`,amm:`Artère méningée moyenne`,aci:`Artère carotide interne`,av:`Artère vertébrale droite`,avg:`Artère vertébrale gauche`},X={vos:`Veine ophtalmique supérieure`,vji:`Veine jugulaire interne`,sig:`Sinus sigmoïde`,spi:`Sinus pétreux inférieur`},te=`<p>Kamina, <i>Anatomie clinique</i>, tome II, fig. 1.5, 1.6 et 1.10. <a href="https://www.ncbi.nlm.nih.gov/books/NBK608599/" target="_blank" rel="noopener">Evaluation of Patients with Cranial Nerve Disorders</a> et <a href="https://www.ncbi.nlm.nih.gov/books/NBK499834/" target="_blank" rel="noopener">Anatomy, Head and Neck, Skull</a>.</p>
<p>Repères droits et médians. Certains conduits et segments vasculonerveux sont reconstruits sur le crâne Easy Anat. Calibres et nombre de filets indicatifs. Les marqueurs indiquent la région de passage, sans définir ses limites exactes. Seuls les éléments de la liste sont modélisés. Les structures voisines peuvent être coupées en bord de champ.</p>`+K;async function ne(e,t){let n=await W(`base`,t);if(e.ferme){Object.values(n).forEach(e=>e.geometry.dispose());return}for(let[t,[r,i,a]]of Object.entries(q))n[t].material=z(r),e.ajouter(t,n[t],i,a);for(let[t,r]of Object.entries({...J,...X,...Y})){let i=Y[t]?14763834:X[t]?4492268:{iv:10214819,v1:15699372,vi:7854288,viii:10477489,coch:7985362,vest:11328136,x:16751972,xi:12100351}[t]||16764496;n[t].material=z(i),e.ajouter(t,n[t],r,N.filter(e=>e[4].split(` `).includes(t)).map(e=>e[6]))}let r=[];e.apresDessin=()=>{let t=e.zone.clientWidth,n=e.zone.clientHeight,i=[];for(let a of r){let r=R(a.pos).project(e.camera),{b:o,trait:s}=a,c=Math.abs(r.z)<1&&Math.abs(r.x)<.98&&Math.abs(r.y)<.98;o.style.display=c?`flex`:`none`,s&&(s.style.display=c?`block`:`none`),c&&(a.x=(1+r.x)*t/2,a.y=(1-r.y)*n/2,s?i.push(a):(o.style.left=a.x+`px`,o.style.top=a.y+`px`))}let a=Math.min(32,(n-12)/Math.ceil(i.length/2)),o=i.sort((e,t)=>e.x-t.x).slice(0,Math.floor(i.length/2));for(let e of[!0,!1]){let r=i.filter(t=>o.includes(t)===e).sort((e,t)=>e.y-t.y),s=14-a;r.forEach(({x:i,y:o,b:c,trait:l},u)=>{let d=Math.min(t/2-18,n*.43),f=t/2+(e?-d:d),p=Math.min(n-14-(r.length-1-u)*a,Math.max(s+a,o));s=p,c.style.left=f+`px`,c.style.top=p+`px`,l.style.left=i+`px`,l.style.top=o+`px`,l.style.width=Math.hypot(p-o,f-i)+`px`,l.style.transform=`rotate(`+Math.atan2(p-o,f-i)+`rad)`})}};function i(t,n=!1){let i=t===6&&!n?`Canal carotidien · orifice `+(s?`externe`:`interne`):N[t][0],o=P(t,s===1),c=n?null:V(e.zone,`span`,``,`trait`),l=H(e.zone,n?``:String(t+1),()=>n?l.remove():e.aller(t+2),`etiquette repere`+(n?` cible`:``));l.title=i,l.setAttribute(`aria-label`,n?`Retirer le repère`:i),l.onpointerenter=()=>{!n&&!e.actif&&(c.classList.add(`survol`),e.description(i,N[t][6]))},l.onpointerleave=()=>{c?.classList.remove(`survol`),!n&&!e.actif&&a()},r.push({pos:o,b:l,trait:c})}function a(){e.description(`Repères anatomiques`,`Sélectionne un numéro ou un orifice dans la liste. Les repères portent sur le côté droit du sujet et la ligne médiane. L’avant est en haut à l’ouverture.`)}function o(t){for(let e of Object.keys(q)){let r=n[e].material;r.opacity=t,r.transparent=t<1,r.depthWrite=t===1,r.side=t===1?2:0,r.needsUpdate=!0}e.draw()}let s=0;e.menu([`Base interne`,`Base externe`,...N.map(e=>e[0])],t=>{for(let e of r)e.b.remove(),e.trait?.remove();if(r.length=0,e.apresSelection=null,t<2){s=t;let{indices:n,dir:r}=w[t],a=V(e.outils,`div`,``,`passages`);for(let t of n)i(t),H(a,t+1+`  ·  `+N[t][0],()=>e.aller(t+2));o(1),e.montrer(Object.keys(q),[[0,0,-6],r,182,204,40],`Sélectionne un numéro ou un orifice dans la liste. L’avant est en haut à l’ouverture.`,`Repères anatomiques`);return}let[n,,,a,c,l,u]=N[t-2],{centre:d,dir:f,externe:p}=D(t-2,s);s=Number(p);let m=V(e.outils,`div`,``,`barre`);H(m,`← Ensemble`,()=>e.aller(s));let h=H(m,`Os translucides`,()=>{let e=h.textContent===`Os opaques`;o(e?1:.19),h.textContent=e?`Os translucides`:`Os opaques`});H(m,`Repère`,()=>{let n=r[0]?.b;n?.isConnected?n.remove():(r.length=0,i(t-2,!0),e.draw())}),i(t-2,!0),o(1),e.montrer([...c.split(` `),...l.split(` `)],[d,f,a,a*.85,20],u,n),V(e.info,`small`,`Le cercle doré situe le passage. Clique dessus pour le retirer.`)},te)}var Z={rac:[`Rameaux antérieurs C5 à T1`,`Ils gagnent l’espace entre les scalènes antérieur et moyen.`],fl:[`Faisceau latéral`,`C5 à C7. Il unit les divisions antérieures des troncs supérieur et moyen. Il donne le musculo-cutané et la racine latérale du médian.`],fm:[`Faisceau médial`,`C8 et T1. Il prolonge la division antérieure du tronc inférieur et donne notamment le nerf ulnaire et la racine médiale du médian.`],rl:[`Racine latérale du médian`,`Issue du faisceau latéral, elle rejoint la racine médiale en avant de l’artère axillaire.`],rm:[`Racine médiale du médian`,`Issue du faisceau médial, elle rejoint la racine latérale en avant de l’artère axillaire.`],fp:[`Faisceau postérieur`,`Réunit les trois divisions postérieures.`],ax:[`Artère axillaire`,`Les faisceaux sont nommés par rapport à sa deuxième portion, derrière le petit pectoral.`],sub:[`Artère subclavière`,`Traverse le défilé interscalénique et devient axillaire au bord latéral de la première côte.`],ant:[`Scalène antérieur`,`En avant du plexus et de l’artère subclavière.`],moy:[`Scalène moyen`,`En arrière du plexus.`],pec:[`Petit pectoral`,`Repère de la deuxième portion de l’artère axillaire.`],clav:[`Clavicule`,`Les divisions du plexus passent derrière la clavicule.`],scap:[`Scapula`,`Le nerf suprascapulaire rejoint les fosses supra- et infra-épineuses.`],hum:[`Humérus`,`Le nerf axillaire contourne son col chirurgical.`]};O.forEach((e,t)=>{Z[`tr`+t]=[`Tronc `+e,[`C5 et C6`,`C7`,`C8 et T1`][t]+` · Donne deux divisions.`];for(let n of[`a`,`p`])Z[n+t]=[`Division `+(n===`a`?`antérieure`:`postérieure`)+` du tronc `+e,`Rejoint le faisceau `+(n===`p`?`postérieur`:t===2?`médial`:`latéral`)+`.`]});var re=`<p>Kamina, <i>Anatomie clinique</i>, tome I, fig. 12.2 à 12.8. StatPearls, <a href="https://www.ncbi.nlm.nih.gov/books/NBK531473/" target="_blank" rel="noopener">Brachial Plexus</a> et <a href="https://www.ncbi.nlm.nih.gov/sites/books/NBK539761/" target="_blank" rel="noopener">Thoracodorsal Nerves</a>.</p>
<p>Chaque trait représente une contribution segmentaire habituelle. Les calibres, l’ordre des fibres et les distances du schéma sont conventionnels. Les variantes et les communications ne sont pas toutes figurées. Dans la vue en place, les faisceaux latéral et médial, les racines du médian, le raccord de la division postérieure inférieure et les portions proximales de plusieurs branches sont reconstruits. Les passages sous la clavicule et autour de l’artère sont illustratifs.</p>`+K;async function ie(e,t){let n=await W(`plexus`,t);if(e.ferme){Object.values(n).forEach(e=>e.geometry.dispose());return}let r=Object.keys(T),i=[],a=[];for(let[t,n]of Object.entries(E))e.ajouter(t,B(n,t[0]===`f`?1.5:1.04,t===`fl`||t===`rl`?15769176:9033663),...Z[t]);for(let[t,r]of Object.entries(n)){r.material=z([`clav`,`hum`,`scap`].includes(t)?14204056:[`ax`,`sub`].includes(t)?13386813:[`ant`,`moy`,`pec`].includes(t)?10767936:T[t]?16764769:16770728,[`clav`,`pec`].includes(t)?.23:1),r.geometry=F(t,r.geometry);let[n,i,,,a]=T[t]||[];e.ajouter(t,r,...Z[t]||[n,i.split(``).map(e=>j[e]).join(` · `)+` — `+a])}for(let t of r)for(let n=0;n<5;n++){let r=A(t,n);if(!r)continue;let a=t+n,o=B(r.pts,.43,k[n],105);e.ajouter(a,o,j[n]+` · `+T[t][0],[r.etapes.join(` → `),T[t][4]]),i.push({k:t,i:n,id:a,mesh:o})}e.ajouter(`artere`,B([[3,-5,0],[12,-5,0],[28,-5,0],[45,-4,-1]],2.2,10891564),`Artère axillaire`,Z.ax[1]),e.apresDessin=()=>{let t=[];for(let{pos:n,b:r,id:i}of a){let a=R(n).project(e.camera),o=(1+a.x)*50,s=(1-a.y)*50;if(r.style.display=Math.abs(a.z)>1||o<2||o>98||s<2||s>98||!i.some(t=>e.pieces.get(t).mesh.visible)?`none`:`flex`,r.style.display===`none`)continue;let c=r.offsetWidth/2,l=r.offsetHeight/2,u=Math.max(c+1,Math.min(e.zone.clientWidth-c-1,e.zone.clientWidth*o/100)),d=e.zone.clientHeight*s/100;for(let n=0;n<t.length;n++){let n=t.find(e=>Math.abs(u-e.x)<c+e.w+2&&Math.abs(d-e.y)<l+e.h+2);if(!n)break;d=n.y+(d<e.zone.clientHeight/2?-1:1)*(l+n.h+2)}t.push({x:u,y:d,w:c,h:l}),r.style.left=u+`px`,r.style.top=d+`px`}};function o(t,n,r,i,o){let s=H(e.zone,n,i,`etiquette`);o&&(s.style.borderColor=`#`+o.toString(16)),a.push({pos:t,b:s,id:r})}e.menu([`Branches terminales`,`Branches collatérales`,`Plexus en place`],t=>{for(let e of a)e.b.remove();if(a.length=0,e.clic=null,e.apresSelection=null,t===2){e.montrer([`rac`,`tr0`,`tr1`,`tr2`,`a0`,`a1`,`a2`,`p0`,`p1`,`p2`,`fl`,`fm`,`fp`,`rl`,`rm`,...r,`sub`,`ax`,`clav`,`ant`,`moy`,`pec`,`scap`,`hum`],[[0,3,4],[-.12,.08,1],254,244,20],`Repère les racines entre les scalènes, les divisions sous la clavicule et les branches autour de l’artère axillaire. Les faisceaux latéral (orange) et médial (vert), les deux racines du médian et plusieurs raccords sont reconstruits.`,`Côté droit · vue antérieure`);return}let n=t?r.slice(5):r.slice(0,5),s=i.filter(e=>n.includes(e.k)),c=[[0,0,0],[0,.04,1],t?182:162,t?100:81,4],l=V(e.outils,`div`,``,`k`);l.textContent=`Suivre une contribution`;let u=U(e.outils,`Rameau antérieur`,[[`*`,`Tous les niveaux`],...j.map((e,t)=>[t,e])],`*`,()=>v(`r`)),d=U(e.outils,`Branche nerveuse`,[[`*`,`Toutes les branches`],...n.map(e=>[e,T[e][0]])],`*`,()=>v(`b`)),f=V(e.outils,`div`,``,`barre`),p=!1,m=!0,h=H(f,`Trajet seul`,()=>{p=!p,v()});H(f,`Tout afficher`,()=>{u.value=d.value=`*`,p=!1,v()});function g(e){u.value=u.value===String(e)?`*`:String(e),v(`r`)}function _(e){d.value=d.value===e?`*`:e,v(`b`)}j.forEach((e,t)=>o([-59,M(t)[1],0],e,s.filter(e=>e.i===t).map(e=>e.id),()=>g(t),k[t]));for(let e of n){let[n,,,r]=T[e];o(e===`ds`?[-38,42,-3]:e===`ss`?[-5,48,-5]:t&&r[0]<40?[r[0],r[1]+Math.sign(r[1])*4,r[2]]:[r[0]+10,r[1],r[2]],{mc:`Musculo-cut.`,cb:`Cut. du bras`,ca:`Cut. avant-bras`,sup:`Subscap. sup.`,inf:`Subscap. inf.`,ds:`Dorsal scap.`,ss:`Suprascap.`,sc:`Subclavier`,pl:`Pect. latéral`,pm:`Pect. médial`}[e]||n,s.filter(t=>t.k===e).map(e=>e.id),()=>_(e))}function v(n){u.value!==`*`&&d.value!==`*`&&!T[d.value][1].includes(u.value)&&(n===`b`?u.value=`*`:d.value=`*`);let r=u.value,i=d.value,o=s.filter(e=>(r===`*`||+r===e.i)&&(i===`*`||i===e.k)),l=i===`*`&&r===`*`;l&&(p=!1),h.disabled=l,h.classList.toggle(`actif`,p);for(let e of a)e.b.classList.toggle(`actif`,!l&&o.some(t=>e.id.includes(t.id)));for(let e of s){let t=e.mesh.material,n=o.includes(e);t.opacity=n?1:.09,t.transparent=!n,t.depthWrite=n,t.needsUpdate=!0}let f=(p?o:s).map(e=>e.id);p||f.push(`artere`);let g=l?[`Chaque couleur suit un rameau antérieur. Choisis un niveau à gauche et une branche pour lire leur trajet commun.`,t?`Les collatérales quittent le plexus à des niveaux différents.`:`Les divisions postérieures passent derrière l’artère rouge. Fais tourner le schéma pour les distinguer.`]:o.length===1?[e.pieces.get(o[0].id).texte[0],T[o[0].k][4]]:i===`*`?[o.map(e=>T[e.k][0]).join(` · `),`Choisis une branche pour suivre cette contribution.`]:[o.map(e=>j[e.i]).join(` · `),T[i][4],`Choisis un niveau pour décomposer le trajet.`];e.montrer(f,c,g,l?`De C5 à T1`:(r===`*`?``:j[r])+(i===`*`?``:(r===`*`?``:` → `)+T[i][0]),m),m=!1,i!==`*`&&H(e.info,`Voir en place`,()=>{e.aller(2),e.selection(i)}),V(e.info,`small`,`Schéma déployé · contributions habituelles, avec variations individuelles.`)}e.apresSelection=t=>{let n=s.find(e=>e.id===t);n&&H(e.info.querySelector(`.barre`),`Voir en place`,()=>{e.aller(2),e.selection(n.k)})},e.clic=e=>{let t=s.find(t=>t.id===e);return t?(u.value=String(t.i),d.value=t.k,v(),!0):!1},v()},re)}function Q(e,t){return Array.from({length:65},(n,r)=>{let i=Math.acos(-t/e)*r/64;return[e*Math.sin(i),-e*Math.cos(i)]})}function ae(e,t,n){return Array.from({length:49},(r,i)=>[e*Math.sin(i*Math.PI/48),t-n*Math.cos(i*Math.PI/48)])}function oe(r){let a={},s=[],l=[];function u(e,t,n){let r=new i;return a[e]=r,r.userData={nom:t,texte:n},r}function d(r,i,a,o=1){let u=i.map(e=>new c(...e));u.push(u[0]);let d=new t(u,80,0,Math.PI);d.rotateX(Math.PI/2);let f=new m(d,z(a,o));r.add(f);let p=f.clone();p.rotation.z=Math.PI,r.add(p),s.push(p);let h=new n(new e(u));h.rotateZ(-Math.PI/2),h.rotateY(-Math.PI/2);for(let e of[0,Math.PI]){let t=new m(h,z(a,Math.max(o,.48)));t.rotation.z=e,r.add(t),l.push(t)}}function f(e,t,n,r,i,a,o){d(u(e,t,n),[...Q(i,o),...Q(i-a,o).reverse()],r)}f(`sclere`,`Sclère`,`Enveloppe fibreuse opaque où se fixent les muscles oculomoteurs. Elle se continue avec la cornée au limbe.`,15591648,13.1,.65,11.1),f(`choroide`,`Choroïde`,`Couche vasculaire pigmentée entre sclère et rétine. Sa choriocapillaire nourrit notamment les photorécepteurs.`,9584185,12.43,.37,6.6),f(`retine`,`Rétine`,`La rétine visuelle s’étend jusqu’à l’ora serrata. Les axones des cellules ganglionnaires convergent vers le disque optique.`,15245661,12.05,.26,6.2),d(u(`cornee`,`Cornée`,`Dioptre antérieur transparent, avasculaire et sensible par le territoire du V1.`),[[7,11.1],[6.3,11.87],[5,12.9],[3.5,13.65],[1.8,14.1],[0,14.24],[0,13.7],[1.8,13.55],[3.5,13],[5,12.2],[6.1,11.1]],9689343,.19);let p=u(`iris`,`Iris et pupille`,`La pupille est l’ouverture centrale de l’iris. Le trait doré marque le méridien supérieur pour suivre la torsion. Le sphincter dépend du parasympathique du III, le dilatateur du sympathique.`);d(p,[[2.1,9.7],[6.4,9.45],[6.9,10],[4,10.22],[2.1,10]],3378833);for(let e=0;e<180;e++){let t=e*Math.PI/90,n=B([[2.15,0,10],[3.6,.08,10.2],[5.3,-.08,10.17],[6.5,0,10.04]],.025+.016*(1+Math.sin(e*53)),[2314331,8964794,11575660][e%3],10);n.rotation.z=t,p.add(n),Math.cos(t)<0&&s.push(n)}let h=B([[0,4.7,10.25],[0,5.3,10.22],[0,5.8,10.18]],.14,16765043,8);p.add(h),s.push(h);let g=new m(new _(2.15,64),z(527892));g.position.z=9.68,p.add(g),s.push(g),d(u(`cristallin`,`Cristallin`,`Lentille biconvexe derrière l’iris. La contraction du muscle ciliaire détend la zonule et augmente la courbure du cristallin en vision de près.`),ae(4.7,7.44,2.1),11792110,.7),d(u(`vitre`,`Corps vitré`,`Gel transparent entre la face postérieure du cristallin et la rétine.`),[...Q(11.73,5.9),[7.8,6.5],[5,7.1],...ae(4.72,7.42,2.13).slice(0,24).reverse()],7715294,.11);let v=u(`ciliaire`,`Corps ciliaire`,`Dans le prolongement de la choroïde, il contient le muscle ciliaire et les procès ciliaires qui sécrètent l’humeur aqueuse.`);d(v,[[10.1,6.2],[10.7,6.35],[9.1,8.5],[7.25,10],[6.3,9.6],[6.1,8.3],[7.1,7.6]],10703945);let y=u(`zonule`,`Zonule ciliaire`,`Fibres de suspension qui relient le corps ciliaire à la capsule du cristallin, de part et d’autre de son équateur.`);for(let e=0;e<72;e++){let t=(e+.5)*Math.PI/36;for(let[e,n]of[[v,B([[9.8,0,6.4],[7.1,0,7.8],[5.96,0,8.55]],.22,12679784,12)],...[-1,1].map(e=>[y,B([[6.1,0,8.45],[5.3,0,7.8+e*.44],[4.46,0,7.44+e*.68]],.036,15525576,6)])])n.rotation.z=t,e.add(n),Math.cos(t)<0&&s.push(n)}let b=u(`disque`,`Disque du nerf optique`,`Papille située du côté nasal de la macula. L’absence de photorécepteurs à cet endroit explique la tache aveugle.`),x=u(`macula`,`Macula et fovéa`,`La fovéa, au centre de la macula, est spécialisée dans la vision fine. Les arcades rétiniennes contournent cette région.`);for(let[e,t,n,r,i]of[[b,3.8,.4,.92,16767900],[x,-1.2,0,1.56,10705206],[x,-1.2,0,.38,6695976]]){let a=new m(new o(1,32,24),z(i));a.scale.set(r,r*1.07,.15),a.position.set(t,n,-Math.sqrt(11.73**2-t*t-n*n)+(r<.4?.18:0)),a.rotation.y=-t/12,e.add(a),t<0&&s.push(a)}let S=u(`arcades`,`Vaisseaux rétiniens`,`L’artère et la veine centrales de la rétine passent par la papille. Les rameaux temporaux supérieur et inférieur délimitent la région maculaire.`);for(let e of[-1,1])for(let t of[-1,1])for(let n of[0,1]){let r=B(Array.from({length:18},(r,i)=>{let a=i/17,o=3.8+(t<0?-11:5)*a+.19*n,s=.4+e*(Math.sin(a*2.7)*3.3+a*2+n*.19);return[o,s,-Math.sqrt(11.46**2-o*o-s*s)]}),n?.085:.064,n?6764619:12923172);S.add(r),s.push(r)}for(let[e,t]of Object.entries(a))r.ajouter(e,t,t.userData.nom,t.userData.texte);return{ids:Object.keys(a),couper(e){s.forEach(t=>t.visible=!e),l.forEach(t=>t.visible=e)}}}var $={dl:[11816771,`Droit latéral`,`VI · Écarte la cornée du nez (abduction).`],dm:[12344649,`Droit médial`,`III, division inférieure · Rapproche la cornée du nez (adduction).`],ds:[13264726,`Droit supérieur`,`III, division supérieure · Élévation, intorsion et adduction. Élévateur privilégié en abduction.`],di:[11158839,`Droit inférieur`,`III, division inférieure · Abaissement, extorsion et adduction. Abaisseur privilégié en abduction.`],os:[14649705,`Oblique supérieur`,`IV · Intorsion, abaissement et abduction. Le tendon se réfléchit dans la trochlée puis rejoint le quadrant supéro-latéral, en arrière de l’équateur.`],oi:[14980983,`Oblique inférieur`,`III, division inférieure · Extorsion, élévation et abduction. Du plancher antéro-médial à la sclère inféro-latérale, derrière l’équateur.`],poulie:[16177335,`Trochlée`,`Poulie fibrocartilagineuse à l’angle supéro-médial de l’orbite. Elle change la direction du tendon de l’oblique supérieur.`],releveur:[13997976,`Releveur de la paupière supérieure`,`III, division supérieure · Chemine au-dessus du droit supérieur. Soulève la paupière.`],ii:[15977348,`Nerf optique · II`,`Afférences visuelles de la rétine vers le chiasma. Il traverse le canal optique avec l’artère ophtalmique.`],iii:[16038969,`Nerf oculomoteur · III`,`La division supérieure commande le droit supérieur et le releveur. La division inférieure commande les droits médial et inférieur et l’oblique inférieur. Des fibres parasympathiques gagnent le ganglion ciliaire.`],iv:[9295771,`Nerf trochléaire · IV`,`Rejoint l’oblique supérieur par la fissure orbitaire supérieure, en dehors de l’anneau tendineux commun.`],vi:[7391725,`Nerf abducens · VI`,`Traverse la fissure orbitaire supérieure dans l’anneau tendineux commun et gagne la face profonde du droit latéral.`],v1:[15047878,`Nerf ophtalmique · V1`,`Branche sensitive du trijumeau. Ses branches frontale, lacrymale et naso-ciliaire franchissent la fissure orbitaire supérieure.`],ao:[14892344,`Artère ophtalmique`,`Branche de la carotide interne. Elle pénètre dans le canal optique puis croise généralement le nerf optique par-dessus.`],al:[15296855,`Artère lacrymale`,`Branche de l’artère ophtalmique dirigée vers la glande lacrymale.`],vos:[4555721,`Veine ophtalmique supérieure`,`Vers le sinus caverneux par la fissure orbitaire supérieure.`],voi:[6402021,`Veine ophtalmique inférieure`,`Drainage variable vers la veine ophtalmique supérieure, le sinus caverneux ou le plexus ptérygoïdien.`],glande:[15898252,`Glande lacrymale`,`Dans la fosse lacrymale supéro-latérale. Les larmes s’écoulent vers l’angle médial des paupières.`],canalicules:[9233883,`Canalicules lacrymaux`,`Des points lacrymaux supérieur et inférieur vers le sac.`],sac:[5488834,`Sac lacrymal`,`Dans la fosse du sac, entre maxillaire et os lacrymal.`],canal:[5482933,`Conduit nasolacrymal`,`Du sac lacrymal au méat nasal inférieur.`],sphenoide:[13869162,`Sphénoïde`,`À l’apex, le canal optique traverse la petite aile. La fissure orbitaire supérieure sépare les deux ailes.`],frontal:[14863530,`Frontal`,`Forme la majeure partie du toit et le rebord supérieur.`],zygomatique:[13931651,`Zygomatique`,`Paroi latérale et partie latérale du plancher.`],ethmoide:[10140844,`Ethmoïde`,`La lame orbitaire, très fine, sépare l’orbite des cellules ethmoïdales.`],maxillaire:[14203028,`Maxillaire`,`Constitue l’essentiel du plancher, au-dessus du sinus maxillaire.`],palatin:[9809120,`Palatin`,`Son processus orbitaire participe à l’extrémité postérieure du plancher.`],lacrymal:[6798533,`Os lacrymal`,`Partie antérieure de la paroi médiale, près du sac lacrymal.`]},se=`<p>Kamina, <i>Anatomie clinique</i>, tome II, fig. 26.6, 26.11–12, 26.25–27. <a href="https://eyewiki.aao.org/Extraocular_Muscles" target="_blank" rel="noopener">AAO · Extraocular Muscles</a>.</p>
<p>Globe reconstruit par profils de révolution. Raccord du nerf optique au disque adapté. Épaisseurs, vaisseaux rétiniens et amplitude des mouvements schématiques. L’animation interpole les insertions, sans simuler les forces ni la torsion physiologique couplée. Trajets nerveux et vasculaires partiels.</p>`+K;async function ce(e,t){let n=await W(`orbite`,t);if(e.ferme){Object.values(n).forEach(e=>e.geometry.dispose());return}for(let[t,[r,i,a]]of Object.entries($))n[t].material=z(r),e.ajouter(t,n[t],i,a);let r=oe(e),i=[`sclere`,`cornee`,`iris`],o=[...L,`poulie`,`ii`],s=[[`Mouvements du regard`,[...i,...o],[[0,0,-4],[0,0,1],49,46,7],`Choisis une direction du regard.`],[`Muscles de l’orbite`,[...i,...o,`releveur`],[[4,2,-13],[-1,.32,.27],68,47,5],`Les quatre droits se dirigent de l’apex vers la sclère en avant de l’équateur. Compare les trajets des deux obliques.`],[`Globe en coupe`,[...r.ids.filter(e=>![`macula`,`arcades`].includes(e)),`ii`],[[0,0,-6],[-1,.09,.19],54,35,3],`En avant, suis la lumière depuis la cornée jusqu’au cristallin. En arrière, distingue les trois tuniques autour du vitré.`],[`Segment antérieur`,[`cornee`,`iris`,`cristallin`,`zonule`,`ciliaire`,`sclere`],[[0,0,9],[-1,.07,.29],26,21,2],`La chambre antérieure sépare cornée et iris. La chambre postérieure se trouve derrière l’iris, en avant du cristallin et de la zonule. Elles communiquent par la pupille.`],[`Fond d’œil`,[`retine`,`disque`,`macula`,`arcades`],[[0,0,-10],[0,0,1],25,21,3],`Vue par l’avant de l’œil droit. La papille est nasale, à droite de la macula sur cette vue. La fovéa est au centre de la macula.`],[`Innervation`,[`ii`,`iii`,`iv`,`vi`,`v1`,...L,`releveur`,`poulie`,`sclere`],[[6,0,-14],[-.44,1,.25],69,66,2],`Le VI commande le droit latéral et le IV l’oblique supérieur. Le III commande les quatre autres muscles du globe et le releveur.`],[`Vaisseaux`,[`ao`,`al`,`vos`,`voi`,`ii`,`glande`,...i],[[8,3,-17],[-1,.21,-.32],68,65,1],`L’artère ophtalmique contourne ici le nerf optique par le haut. Les veines rejoignent notamment le sinus caverneux.`],[`Parois de l’orbite`,[`frontal`,`sphenoide`,`zygomatique`,`maxillaire`,`lacrymal`,`ethmoide`,`palatin`,`ii`,`ao`],[[0,1,-9],[-.28,.03,1],85,75,13],`Sept os délimitent l’orbite. Retire le frontal pour dégager le toit ou le zygomatique pour explorer la paroi latérale.`],[`Voies lacrymales`,[`glande`,`canalicules`,`sac`,`canal`,...i,`lacrymal`],[[4,-6,0],[.15,.1,1],60,57,6],`De la glande en haut et en dehors, le film lacrymal se dirige vers les points lacrymaux médiaux. Le conduit nasolacrymal s’ouvre sous le cornet inférieur.`]],c=L.map(e=>{let t=n[e].geometry,r=t.attributes.position,i=[],a=Array.from({length:r.count},(e,t)=>new g().fromBufferAttribute(r,t));for(let t=0;t<r.count;t++){let n=h.smoothstep;i.push(e[0]===`o`?(1-n(r.getX(t),-7,5))*n(r.getZ(t),-19,-8):n(r.getZ(t),-13,5))}return{g:t,p:r,origine:a,poids:i}}),l=new g,u=new a,d=new a;function f(t){d.copy(t);for(let n of r.ids)e.pieces.get(n).mesh.quaternion.copy(t);for(let{g:e,p:n,origine:r,poids:i}of c){for(let e=0;e<n.count;e++)l.copy(r[e]).applyQuaternion(u.identity().slerp(t,i[e])),n.setXYZ(e,l.x,l.y,l.z);n.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingSphere()}e.draw()}e.allerVueFace=()=>e.cadrer(...s[0][2]);let p,m=[];e.nettoyer=()=>cancelAnimationFrame(p);function _(){V(e.outils,`label`,`Œil droit vu de face · nez à droite de l’écran`);let t=V(e.outils,`div`,``,`directions`),r=V(e.outils,`div`,``,`barre`),i=I.map(([n,o,s,c,l,u],g)=>{let _=H(g<9?t:r,n,()=>{cancelAnimationFrame(p),m=u?u.split(` `):[],i.forEach(e=>e.classList.toggle(`actif`,_===e)),e.allerVueFace(),e.selection(null);let t=performance.now(),n=d.clone(),r=Math.PI/180,o=new a().setFromEuler(new y(-c*r,s*r,l*r,`YXZ`));function g(e){let r=h.smoothstep(e-t,0,matchMedia(`(prefers-reduced-motion: reduce)`).matches?1:400);f(n.clone().slerp(o,r)),r<1&&(p=requestAnimationFrame(g))}p=requestAnimationFrame(g)});return _.title=o,_.setAttribute(`aria-label`,o),_});i[4].classList.add(`actif`),e.apresSelection=t=>{if(t)return;let r=i.findIndex(e=>e.classList.contains(`actif`));e.description(I[r][1],m.length?m.map((e,t)=>(m.length>1&&r<9&&r%3!=1?t?`Composante horizontale · `:`Composante verticale · `:``)+$[e][1]+` · `+$[e][2].split(` · `)[0]):`Choisis une flèche pour identifier les muscles principaux. En diagonale, le regard horizontal permet de privilégier un élévateur ou un abaisseur.`);for(let e of m)n[e].material.emissive.set(11429136);m.length&&V(e.info,`small`,`Les muscles indiqués sont les principaux agonistes. Mouvement illustratif, en vue de face.`)}}e.menu(s.map(e=>e[0]),t=>{e.nettoyer(),e.apresSelection=null,m=[],f(new a),r.couper(t===2||t===3);for(let n of[...L,`releveur`,`sclere`])e.pieces.get(n).mesh.traverse(e=>{if(e.isMesh){let n=t===5;e.material.opacity=n?.18:1,e.material.transparent=n,e.material.depthWrite=!n,e.material.needsUpdate=!0}});t===0&&_(),e.montrer(...s[t].slice(1))},se)}var le={base:[`Base du crâne · foramina`,ne],plexus:[`Plexus brachial interactif`,ie],orbite:[`Orbite droite`,ce]};async function ue(e,t=null,n=!1){if(!Object.hasOwn(le,e)||document.querySelector(`#atelier-anat`))return;let[r,i]=le[e],a=document.createElement(`dialog`);a.id=`atelier-anat`,a.setAttribute(`aria-label`,r),a.style.cssText=`margin:0;padding:0;border:0;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;background:#101316;color:white`;let o=document.createElement(`div`);o.style.height=`100%`,a.append(o),document.body.append(a),a.addEventListener(`keydown`,e=>e.stopPropagation()),a.addEventListener(`cancel`,e=>{n&&e.preventDefault()}),a.showModal();let s=G(o,r,n?null:()=>a.close(),e===`base`);a.addEventListener(`close`,()=>{s.fin(),a.remove()},{once:!0});try{await i(s,t)}catch(e){s.ferme||(console.error(e),s.description(`Chargement interrompu`,`Rouvre le modèle pour réessayer.`))}}export{ue as ouvrirAtelier};