(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const l of r)if(l.type==="childList")for(const n of l.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function a(r){const l={};return r.integrity&&(l.integrity=r.integrity),r.referrerPolicy&&(l.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?l.credentials="include":r.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(r){if(r.ep)return;r.ep=!0;const l=a(r);fetch(r.href,l)}})();function Xe(t,e){const a=[];for(const i of t.edges)i.from===e?a.push({to:i.to,weight:i.weight,edgeId:i.id}):!t.directed&&i.to===e&&a.push({to:i.from,weight:i.weight,edgeId:i.id});return a}function Oe(t){const e={},a={},i=new Set;for(const n of t.nodes)e[n.id]=1/0,a[n.id]=null;for(e[t.startId]=0;i.size<t.nodes.length;){let n=null,u=1/0;for(const c of t.nodes)!i.has(c.id)&&e[c.id]<u&&(u=e[c.id],n=c.id);if(n===null||!Number.isFinite(u)||(i.add(n),n===t.goalId))break;for(const c of Xe(t,n)){if(i.has(c.to))continue;const d=e[n]+c.weight;d<e[c.to]&&(e[c.to]=d,a[c.to]=n)}}if(!Number.isFinite(e[t.goalId]))return{found:!1,path:[],totalCost:1/0,distances:e,predecessors:a};const r=[];let l=t.goalId;for(;l!==null;)r.push(l),l=a[l];return r.reverse(),{found:!0,path:r,totalCost:e[t.goalId],distances:e,predecessors:a}}function oa(t){const e={},a={},i=new Set,r=new Set,l=[];for(const u of t.nodes)e[u.id]=1/0,a[u.id]=null;e[t.startId]=0,r.add(t.startId);const n=(u,c,d,o,s,m=[])=>{const k=t.nodes.map(p=>p.id).filter(p=>!i.has(p)&&!r.has(p));l.push({stepIndex:l.length,titleTr:u,explanationTr:c,activeNodeId:d,activeEdgeId:o,settled:[...i],frontier:[...r],unvisited:k,distances:{...e},predecessors:{...a},pathSoFar:m,pseudocodeLine:s})};for(n("Başlangıç Durumu",`Başlangıç düğümü ${t.startId} için maliyet 0, diğer tüm düğümler için ∞ (sonsuz) olarak atanır.`,t.startId,null,2);r.size>0;){let u=null,c=1/0;for(const d of r)(e[d]<c||e[d]===c&&u!==null&&d<u)&&(c=e[d],u=d);if(u===null)break;if(r.delete(u),i.add(u),n(`En Düşük Maliyetli Düğüm Seçildi: ${u}`,`Sınır kümesindeki (Küme B) en küçük toplam maliyetli düğüm ${u} (maliyet = ${c}) seçilip kesinleşenler kümesine (Küme A) alınır.`,u,null,5),u===t.goalId){const d=[];let o=t.goalId;for(;o!==null;)d.push(o),o=a[o];d.reverse(),n(`Hedef Kesinleşti: ${t.goalId}`,`Hedef düğüm ${t.goalId}, Küme A'ya aktarıldığı için en düşük maliyetli yol bulundu: ${d.join(" → ")} (Toplam maliyet = ${c}).`,u,null,6,d);break}for(const d of Xe(t,u)){if(i.has(d.to))continue;const o=e[u]+d.weight,s=e[d.to];if(o<s){e[d.to]=o,a[d.to]=u,r.add(d.to);const m=Number.isFinite(s)?String(s):"∞";n(`Gevşetme (Relaxation): ${u} → ${d.to}`,`${u} üzerinden ${d.to} düğümüne yeni maliyet ${e[u]} + ${d.weight} = ${o} < ${m}. Maliyet güncellendi.`,d.to,d.edgeId,9)}else n(`Daha İyi Yol Yok: ${u} → ${d.to}`,`${u} üzerinden maliyet (${o}), bilinen maliyetten (${s}) daha düşük değil; güncelleme yapılmadı.`,d.to,d.edgeId,8)}}return l}function Re(){return{startId:"A",goalId:"F",nodes:[{id:"A",label:"A (Başlangıç)",x:80,y:180},{id:"B",label:"B (Kuzey)",x:245,y:78},{id:"C",label:"C (Güney)",x:245,y:282},{id:"D",label:"D (Merkez)",x:410,y:120},{id:"E",label:"E (Köprü)",x:410,y:265},{id:"F",label:"F (Hedef)",x:565,y:180}],edges:[{id:"AB",from:"A",to:"B",weight:4},{id:"AC",from:"A",to:"C",weight:2},{id:"BC",from:"B",to:"C",weight:3},{id:"BD",from:"B",to:"D",weight:5},{id:"CD",from:"C",to:"D",weight:8},{id:"CE",from:"C",to:"E",weight:4},{id:"DE",from:"D",to:"E",weight:2},{id:"DF",from:"D",to:"F",weight:3},{id:"EF",from:"E",to:"F",weight:6}]}}function Ke(){return{startId:"S",goalId:"G",nodes:[{id:"S",label:"Başlangıç",x:75,y:180},{id:"A1",label:"Üst Kavşak",x:320,y:65},{id:"B1",label:"Orta Kavşak",x:320,y:180},{id:"C1",label:"Alt Batı",x:235,y:295},{id:"C2",label:"Alt Doğu",x:415,y:295},{id:"G",label:"Hedef",x:565,y:180}],edges:[{id:"SA1",from:"S",to:"A1",weight:2},{id:"A1G",from:"A1",to:"G",weight:8},{id:"SB1",from:"S",to:"B1",weight:4},{id:"B1G",from:"B1",to:"G",weight:3},{id:"SC1",from:"S",to:"C1",weight:2},{id:"C1C2",from:"C1",to:"C2",weight:2},{id:"C2G",from:"C2",to:"G",weight:2}]}}function da(){return{startId:"P",goalId:"Q",nodes:[{id:"P",label:"P (Başlangıç)",x:80,y:175},{id:"R1",label:"R1",x:235,y:75},{id:"R2",label:"R2",x:235,y:275},{id:"R3",label:"R3",x:415,y:115},{id:"R4",label:"R4",x:415,y:265},{id:"Q",label:"Q (Hedef)",x:565,y:175}],edges:[{id:"PR1",from:"P",to:"R1",weight:4},{id:"PR2",from:"P",to:"R2",weight:2},{id:"R2R1",from:"R2",to:"R1",weight:1},{id:"R1R3",from:"R1",to:"R3",weight:3},{id:"R2R4",from:"R2",to:"R4",weight:7},{id:"R3R4",from:"R3",to:"R4",weight:2},{id:"R3Q",from:"R3",to:"Q",weight:5},{id:"R4Q",from:"R4",to:"Q",weight:2}]}}class ge{width;height;start;goal;movementModel;cornerPolicy;walkable;weights;constructor(e,a,i){if(e<2||a<2)throw new Error("Izgara boyutları en az 2×2 olmalıdır.");this.width=e,this.height=a,this.movementModel=i?.movementModel??"8-dir",this.cornerPolicy=i?.cornerPolicy??"never",this.walkable=new Uint8Array(e*a),this.walkable.fill(1),this.weights=new Float32Array(e*a),this.weights.fill(1),this.start=i?.start??{x:1,y:Math.floor(a/2)},this.goal=i?.goal??{x:e-2,y:Math.floor(a/2)},this.ensureStartGoalWalkable()}get cellCount(){return this.width*this.height}indexOf(e,a){return a*this.width+e}coordOf(e){const a=Math.floor(e/this.width);return{x:e-a*this.width,y:a}}isInBounds(e,a){return e>=0&&a>=0&&e<this.width&&a<this.height}isWalkable(e,a){return this.isInBounds(e,a)?this.walkable[a*this.width+e]===1:!1}setWalkable(e,a,i){this.isInBounds(e,a)&&(!i&&(e===this.start.x&&a===this.start.y||e===this.goal.x&&a===this.goal.y)||(this.walkable[a*this.width+e]=i?1:0))}toggleObstacle(e,a){this.setWalkable(e,a,!this.isWalkable(e,a))}getWeight(e,a){return this.isInBounds(e,a)?this.weights[a*this.width+e]:1/0}setWeight(e,a,i){if(!this.isInBounds(e,a))return;const r=Number.isFinite(i)&&i>=1?i:1;this.weights[a*this.width+e]=r}setStart(e,a){this.isInBounds(e,a)&&(this.start={x:e,y:a},this.walkable[this.indexOf(e,a)]=1)}setGoal(e,a){this.isInBounds(e,a)&&(this.goal={x:e,y:a},this.walkable[this.indexOf(e,a)]=1)}ensureStartGoalWalkable(){this.isInBounds(this.start.x,this.start.y)&&(this.walkable[this.indexOf(this.start.x,this.start.y)]=1),this.isInBounds(this.goal.x,this.goal.y)&&(this.walkable[this.indexOf(this.goal.x,this.goal.y)]=1)}clearObstacles(){this.walkable.fill(1),this.weights.fill(1)}clearWeights(){this.weights.fill(1)}isUniformCost(){for(let e=0;e<this.weights.length;e++)if(this.weights[e]!==1)return!1;return!0}checkJpsCompatibility(){return this.movementModel!=="8-dir"?{compatible:!1,reason:"Jump Point Search yalnızca 8 yönlü standart maliyetli ızgaralar için tanımlıdır (Harabor & Grastien, 2011). 4 yönlü hareket seçili olduğu için JPS devre dışı bırakıldı."}:this.isUniformCost()?{compatible:!0}:{compatible:!1,reason:"Haritada farklı arazi ağırlıkları (maliyet ≠ 1) bulunmaktadır. Standart JPS yalnızca eş-maliyetli (uniform-cost) ızgaralarda optimaldir; uyumsuz olarak işaretlendi."}}obstacleCount(){let e=0;for(let a=0;a<this.walkable.length;a++)this.walkable[a]===0&&e++;return e}clone(){const e=new ge(this.width,this.height,{start:{...this.start},goal:{...this.goal},movementModel:this.movementModel,cornerPolicy:this.cornerPolicy});return e.walkable.set(this.walkable),e.weights.set(this.weights),e}toSnapshot(){const e=[],a=[];for(let i=0;i<this.height;i++)for(let r=0;r<this.width;r++){const l=this.indexOf(r,i);this.walkable[l]===0?e.push({x:r,y:i}):this.weights[l]!==1&&a.push({x:r,y:i,weight:this.weights[l]})}return{width:this.width,height:this.height,start:{...this.start},goal:{...this.goal},movementModel:this.movementModel,cornerPolicy:this.cornerPolicy,obstacles:e,weightedCells:a.length>0?a:void 0}}static fromSnapshot(e){const a=new ge(e.width,e.height,{start:e.start,goal:e.goal,movementModel:e.movementModel,cornerPolicy:e.cornerPolicy});for(const i of e.obstacles)a.setWalkable(i.x,i.y,!1);if(e.weightedCells)for(const i of e.weightedCells)a.setWeight(i.x,i.y,i.weight);return a.ensureStartGoalWalkable(),a}}class Te{state;constructor(e){this.state=e>>>0}next(){let e=this.state+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}nextInt(e,a){return e+Math.floor(this.next()*(a-e))}chance(e){return this.next()<e}shuffle(e){for(let a=e.length-1;a>0;a--){const i=this.nextInt(0,a+1),r=e[a];e[a]=e[i],e[i]=r}return e}}const Se=[{id:"teaching",nameTr:"Eğitim Senaryosu (L-Engel)",shortDescTr:"Dijkstra, A* ve JPS farkını net gösteren standart öğretim haritası.",defaultWidth:22,defaultHeight:13},{id:"open",nameTr:"Tamamen Açık Alan",shortDescTr:"Engelsiz ızgara; yol simetrisinin en yüksek olduğu ortam.",defaultWidth:28,defaultHeight:18},{id:"corridor",nameTr:"Uzun Koridor",shortDescTr:"Dar ve uzun geçitlerde sıçrama aramasının etkisini gösterir.",defaultWidth:32,defaultHeight:15},{id:"single-obstacle",nameTr:"Tek Büyük Engel (U-Tuzak)",shortDescTr:"Hedef yönündeki büyük bir engel sezgisel tahmini sınar.",defaultWidth:28,defaultHeight:18},{id:"rooms",nameTr:"Odalar ve Kapılar",shortDescTr:"Kapılarla bağlanan bölmeler; AAAI-11 Rooms senaryosundan esinlenir.",defaultWidth:31,defaultHeight:19},{id:"maze",nameTr:"Labirent",shortDescTr:"Sık dönüşler ve dar yollar; simetri azalır, JPS avantajı daralır.",defaultWidth:29,defaultHeight:19},{id:"random",nameTr:"Rastgele Engeller",shortDescTr:"Tekrarlanabilir tohumlu (%22 engel yoğunluklu) rastgele harita.",defaultWidth:28,defaultHeight:18},{id:"unreachable",nameTr:"Hedefe Ulaşılamayan Harita",shortDescTr:"Kapalı duvarla çevrili hedef; tüm algoritmalar yol olmadığını doğrular.",defaultWidth:24,defaultHeight:15}];function Y(t,e){const a=Se.find(d=>d.id===t)??Se[0],i=e?.width??a.defaultWidth,r=e?.height??a.defaultHeight,l=e?.movementModel??"8-dir",n=e?.cornerPolicy??"never",u=e?.seed??202604,c=new ge(i,r,{movementModel:l,cornerPolicy:n});switch(t){case"teaching":{c.setStart(2,Math.floor(r/2)),c.setGoal(i-3,Math.floor(r/2));const d=Math.floor(i*.45);for(let s=2;s<r-2;s++)c.setWalkable(d,s,!1);for(let s=d-4;s<=d;s++)c.setWalkable(s,2,!1);const o=Math.floor(i*.72);for(let s=0;s<Math.floor(r*.62);s++)c.setWalkable(o,s,!1);break}case"open":{c.setStart(2,r-3),c.setGoal(i-3,2);break}case"corridor":{c.setStart(1,2),c.setGoal(i-2,r-3);const d=Math.floor(r/3),o=Math.floor(r*2/3);for(let s=0;s<i-3;s++)c.setWalkable(s,d,!1);for(let s=3;s<i;s++)c.setWalkable(s,o,!1);break}case"single-obstacle":{const d=Math.floor(r/2);c.setStart(3,d),c.setGoal(i-4,d);const o=Math.floor(i*.56),s=Math.max(2,Math.floor(r*.16)),m=Math.min(r-3,Math.floor(r*.84));for(let p=s;p<=m;p++)c.setWalkable(o,p,!1);const k=Math.max(3,Math.floor(i*.18));for(let p=1;p<=k;p++)c.setWalkable(o-p,s,!1),c.setWalkable(o-p,m,!1);break}case"rooms":{const d=new Te(u+11);c.setStart(1,1),c.setGoal(i-2,r-2);const o=Math.max(6,Math.floor(i/4)),s=Math.max(5,Math.floor(r/3));for(let m=o;m<i-2;m+=o)for(let k=0;k<r;k++)c.setWalkable(m,k,!1);for(let m=s;m<r-2;m+=s)for(let k=0;k<i;k++)c.setWalkable(k,m,!1);for(let m=o;m<i-2;m+=o)for(let k=0;k<r;k+=s){const p=Math.min(r-1,k+s-1);if(p-k>=2){const b=d.nextInt(k+1,p);c.setWalkable(m,b,!0)}}for(let m=s;m<r-2;m+=s)for(let k=0;k<i;k+=o){const p=Math.min(i-1,k+o-1);if(p-k>=2){const b=d.nextInt(k+1,p);c.setWalkable(b,m,!0)}}break}case"maze":{const d=new Te(u+37);for(let y=0;y<r;y++)for(let g=0;g<i;g++)c.setWalkable(g,y,!1);const o=1,s=1,m=new Set,k=[[o,s]];c.setWalkable(o,s,!0),m.add(`${o},${s}`);const p=[[2,0],[-2,0],[0,2],[0,-2]];for(;k.length>0;){const[y,g]=k[k.length-1],v=d.shuffle([...p]);let C=!1;for(const[S,f]of v){const x=y+S,z=g+f;if(x>0&&z>0&&x<i-1&&z<r-1&&!m.has(`${x},${z}`)){c.setWalkable(y+S/2,g+f/2,!0),c.setWalkable(x,z,!0),m.add(`${x},${z}`),k.push([x,z]),C=!0;break}}C||k.pop()}for(let y=1;y<r-1;y++)for(let g=1;g<i-1;g++)!c.isWalkable(g,y)&&d.chance(.06)&&c.setWalkable(g,y,!0);const b=i%2===0?i-3:i-2,h=r%2===0?r-3:r-2;c.setStart(1,1),c.setGoal(Math.max(1,b),Math.max(1,h));break}case"random":{const d=new Te(u),o=e?.density??.22;c.setStart(1,Math.floor(r/2)),c.setGoal(i-2,Math.floor(r/2));for(let s=0;s<r;s++)for(let m=0;m<i;m++)Math.abs(m-c.start.x)<=1&&Math.abs(s-c.start.y)<=1||Math.abs(m-c.goal.x)<=1&&Math.abs(s-c.goal.y)<=1||d.chance(o)&&c.setWalkable(m,s,!1);break}case"unreachable":{const d=Math.floor(r/2);c.setStart(2,d),c.setGoal(i-4,d);const o=Math.floor(i*.55);for(let s=0;s<r;s++)c.setWalkable(o,s,!1);for(let s=i-6;s<=i-2;s++)c.setWalkable(s,Math.max(0,d-2),!1),c.setWalkable(s,Math.min(r-1,d+2),!1);break}}return c.ensureStartGoalWalkable(),c}function Ze(t="8-dir",e="never"){const a=new ge(12,8,{start:{x:1,y:4},goal:{x:10,y:3},movementModel:t,cornerPolicy:e});for(let i=1;i<=5;i++)a.setWalkable(5,i,!1);return a.setWalkable(4,1,!1),a.setWalkable(8,2,!1),a.setWalkable(8,3,!1),a.setWalkable(8,4,!1),a}class Pe{items=[];compare;constructor(e){this.compare=e}get size(){return this.items.length}isEmpty(){return this.items.length===0}peek(){return this.items[0]}clear(){this.items.length=0}push(e){this.items.push(e),this.siftUp(this.items.length-1)}pop(){const e=this.items.length;if(e===0)return;const a=this.items[0],i=this.items.pop();return e>1&&(this.items[0]=i,this.siftDown(0)),a}toArray(){return[...this.items]}siftUp(e){let a=e;const i=this.items[a];for(;a>0;){const r=a-1>>1,l=this.items[r];if(this.compare(i,l)>=0)break;this.items[a]=l,a=r}this.items[a]=i}siftDown(e){let a=e;const i=this.items.length,r=this.items[a];for(;;){const l=(a<<1)+1,n=l+1;let u=a;if(l<i&&this.compare(this.items[l],this.items[u])<0&&(u=l),n<i&&this.compare(this.items[n],this.items[u])<0&&(u=n),u===a)break;this.items[a]=this.items[u],this.items[u]=r,a=u}}}const Q=1,ue=Math.SQRT2,ca=[{dx:0,dy:-1,cost:Q,diagonal:!1},{dx:1,dy:0,cost:Q,diagonal:!1},{dx:0,dy:1,cost:Q,diagonal:!1},{dx:-1,dy:0,cost:Q,diagonal:!1}],pe=[{dx:0,dy:-1,cost:Q,diagonal:!1},{dx:1,dy:-1,cost:ue,diagonal:!0},{dx:1,dy:0,cost:Q,diagonal:!1},{dx:1,dy:1,cost:ue,diagonal:!0},{dx:0,dy:1,cost:Q,diagonal:!1},{dx:-1,dy:1,cost:ue,diagonal:!0},{dx:-1,dy:0,cost:Q,diagonal:!1},{dx:-1,dy:-1,cost:ue,diagonal:!0}];function ea(t){return t==="8-dir"?pe:ca}function ee(t,e,a,i,r){if(i===0&&r===0||Math.abs(i)>1||Math.abs(r)>1)return!1;const l=i!==0&&r!==0;if(l&&t.movementModel!=="8-dir")return!1;const n=e+i,u=a+r;return!(!t.isWalkable(n,u)||l&&t.cornerPolicy==="never"&&(!t.isWalkable(e+i,a)||!t.isWalkable(e,a+r)))}function ua(t,e,a,i){const r=Math.abs(t-a),l=Math.abs(e-i),n=r<l?r:l;return((r>l?r:l)-n)*Q+n*ue}const ye={octile:{id:"octile",nameTr:"Octile Mesafesi",formula:"h(n) = (max(|Δx|,|Δy|) − min(|Δx|,|Δy|)) + √2 · min(|Δx|,|Δy|)",descriptionTr:"8 yönlü birim maliyetli (düz=1, çapraz=√2) ızgaralar için tam alt sınır veren tutarlı sezgisel fonksiyon.",admissibleFor8Dir:!0,consistentFor8Dir:!0,admissibleFor4Dir:!0,consistentFor4Dir:!0},euclidean:{id:"euclidean",nameTr:"Öklid (Kuş Uçuşu) Mesafesi",formula:"h(n) = √(Δx² + Δy²)",descriptionTr:"İki nokta arasındaki doğrudan kuş uçuşu uzunluk; 8 yönlü ve 4 yönlü birim maliyetli ızgaralarda kabul edilebilir ve tutarlıdır.",admissibleFor8Dir:!0,consistentFor8Dir:!0,admissibleFor4Dir:!0,consistentFor4Dir:!0},manhattan:{id:"manhattan",nameTr:"Manhattan (Şehir Bloku) Mesafesi",formula:"h(n) = |Δx| + |Δy|",descriptionTr:"Yalnızca yatay ve dikey (4 yönlü) birim maliyetli hareket için uygundur; 8 yönlü çapraz harekette gerçek maliyeti aşabileceği için kabul edilebilir değildir.",admissibleFor8Dir:!1,consistentFor8Dir:!1,admissibleFor4Dir:!0,consistentFor4Dir:!0},zero:{id:"zero",nameTr:"Sıfır Sezgisel (h = 0)",formula:"h(n) = 0",descriptionTr:"Hedef hakkında hiçbir yön bilgisi kullanılmaz; bu durumda A* algoritması Dijkstra ile özdeş öncelik sırası izler.",admissibleFor8Dir:!0,consistentFor8Dir:!0,admissibleFor4Dir:!0,consistentFor4Dir:!0}};function oe(t,e,a,i,r){const l=Math.abs(e-i),n=Math.abs(a-r);switch(t){case"zero":return 0;case"manhattan":return(l+n)*Q;case"euclidean":return Math.hypot(l,n);case"octile":{const u=l<n?l:n;return((l>n?l:n)-u)*Q+u*ue}}}function ma(t,e){const a=ye[t];return e==="8-dir"?a.admissibleFor8Dir:a.admissibleFor4Dir}const be=1e-9;function Be(t,e){const a=t.f-e.f;if(Math.abs(a)>be)return a;const i=t.h-e.h;return Math.abs(i)>be?i:t.idx-e.idx}function Le(t,e,a,i){const r=[];let l=i,n=t.cellCount+5;for(;l!==-1&&n-- >0&&(r.push(t.coordOf(l)),l!==a);)l=e[l];return r.reverse(),r}function ka(t){if(t.length<=1)return[...t];const e=[t[0]];for(let a=1;a<t.length;a++){const i=t[a-1],r=t[a],l=Math.sign(r.x-i.x),n=Math.sign(r.y-i.y);let u=i.x,c=i.y;for(;u!==r.x||c!==r.y;)u+=l,c+=n,e.push({x:u,y:c})}return e}function X(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}function ze(t,e=6,a=24){t(),t();let i=4,r=0,l=0;const n=X();for(;r<e&&X()-n<a;){const u=X();for(let d=0;d<i;d++)t();const c=X()-u;r+=c,l+=i,c<1?i=Math.min(i*4,2048):c<e&&(i=Math.min(Math.ceil(i*(e-r)/Math.max(c,.2)),2048),i<2&&(i=2))}return l>0?r/l:0}function se(t){return!Number.isFinite(t)||t<=0?"< 0.001 ms":t<1?`${t.toFixed(3)} ms`:t<10?`${t.toFixed(2)} ms`:`${t.toFixed(1)} ms`}function xe(t,e,a,i){const r=t.cellCount,l=new Float64Array(r),n=new Float64Array(r),u=new Float64Array(r);l.fill(1/0),n.fill(0),u.fill(1/0);const c=new Int32Array(r);c.fill(-1);const d=new Uint8Array(r),o=t.indexOf(t.start.x,t.start.y),s=t.indexOf(t.goal.x,t.goal.y),m=t.goal.x,k=t.goal.y,p=new Pe(Be),b=[],h=[];let y=0,g=0,v=0,C=0;if(!t.isWalkable(t.start.x,t.start.y)||!t.isWalkable(m,k))return a&&b.push({type:"no_path",pseudocodeLine:12}),{algorithm:"astar",compatible:!0,heuristic:e,found:!1,path:[],pathCost:1/0,expandedNodes:0,scannedCells:0,generatedNodes:0,maxOpenSize:0,events:b,gScores:l,hScores:n,fScores:u,closedOrder:h};const S=oe(e,t.start.x,t.start.y,m,k);l[o]=0,n[o]=S,u[o]=S,p.push({idx:o,f:S,h:S,g:0}),v=1,C=1,a&&b.push({type:"init",pseudocodeLine:2,cell:{...t.start},g:0,h:S,f:S});const f=ea(t.movementModel),x=t.width;for(;!p.isEmpty();){const A=p.pop().idx;if(d[A])continue;d[A]=1,y++,i&&h.push(A);const $=Math.floor(A/x),j=A-$*x,w=l[A],E=n[A],D=u[A];if(a&&b.push({type:"select_node",pseudocodeLine:5,cell:{x:j,y:$},g:w,h:E,f:D}),A===s){const M=Le(t,c,o,s);return a&&b.push({type:"goal_reached",pseudocodeLine:6,cell:{x:j,y:$},g:w,h:0,f:w}),{algorithm:"astar",compatible:!0,heuristic:e,found:!0,path:M,pathCost:w,expandedNodes:y,scannedCells:g,generatedNodes:v,maxOpenSize:C,events:b,gScores:l,hScores:n,fScores:u,closedOrder:h}}for(let M=0;M<f.length;M++){const B=f[M];if(!ee(t,j,$,B.dx,B.dy))continue;const L=j+B.dx,H=$+B.dy,I=H*x+L;if(g++,d[I])continue;const O=B.cost*t.getWeight(L,H),G=w+O,N=l[I];if(G+be<N){const P=oe(e,L,H,m,k),J=G+P;l[I]=G,n[I]=P,u[I]=J,c[I]=A,p.push({idx:I,f:J,h:P,g:G}),v++,p.size>C&&(C=p.size),a&&b.push({type:"relax_update",pseudocodeLine:10,from:{x:j,y:$},cell:{x:L,y:H},g:G,h:P,f:J,oldG:N})}else a&&b.push({type:"relax_skip",pseudocodeLine:9,from:{x:j,y:$},cell:{x:L,y:H},g:G,oldG:N})}}return a&&b.push({type:"no_path",pseudocodeLine:12}),{algorithm:"astar",compatible:!0,heuristic:e,found:!1,path:[],pathCost:1/0,expandedNodes:y,scannedCells:g,generatedNodes:v,maxOpenSize:C,events:b,gScores:l,hScores:n,fScores:u,closedOrder:h}}function aa(t,e){const a=t.movementModel==="8-dir"?"octile":"manhattan",i=e?.heuristic??a,r=e?.recordEvents??!1,l=e?.recordClosedOrder??!1;if(!r){const c=X(),d=xe(t,i,!1,l),o=X()-c;return{...d,elapsedMs:o}}let n=0;return e?.measurePureTime!==!1&&(n=ze(()=>{xe(t,i,!1,!1)})),{...xe(t,i,!0,l),elapsedMs:n}}function ha(t,e,a){if(!a||a.length<2)return!1;for(let i=0;i<a.length-1;i++){const r=a[i],l=a[i+1];if(r===t&&l===e||r===e&&l===t)return!0}return!1}function Me(t,e,a){const i=new Map(e.nodes.map(o=>[o.id,o])),r=a.dijkstraStep??null,l=new Set(r?.settled??[]),n=new Set(r?.frontier??[]),u=r&&r.pathSoFar.length>0?r.pathSoFar:a.highlightPath,c=e.edges.map(o=>{const s=i.get(o.from),m=i.get(o.to);if(!s||!m)return"";const k=ha(o.from,o.to,u),p=a.selectedEdgeId===o.id,b=r?.activeEdgeId===o.id,h=b?"#facc15":k?"#22c55e":p?"#38bdf8":"var(--graph-edge)",y=b||k?4.5:p?3.5:2.2,g=(s.x+m.x)/2,v=(s.y+m.y)/2;return`
        <g class="graph-edge-group" data-edge-id="${o.id}" style="cursor:pointer;">
          <line x1="${s.x}" y1="${s.y}" x2="${m.x}" y2="${m.y}"
            stroke="transparent" stroke-width="18" />
          <line x1="${s.x}" y1="${s.y}" x2="${m.x}" y2="${m.y}"
            stroke="${h}" stroke-width="${y}" stroke-linecap="round" />
          <rect x="${g-16}" y="${v-13}" width="32" height="26" rx="8"
            fill="${p?"#0ea5e9":k?"#15803d":"var(--surface-elevated)"}"
            stroke="${h}" stroke-width="1.8" />
          <text x="${g}" y="${v+1}" text-anchor="middle" dominant-baseline="middle"
            fill="${p||k?"#ffffff":"var(--text-primary)"}"
            font-size="13" font-weight="700" font-family="ui-monospace, Consolas, monospace">${o.weight}</text>
        </g>`}).join(""),d=e.nodes.map(o=>{const s=o.id===e.startId,m=o.id===e.goalId,k=a.selectedNodeId===o.id,p=r?.activeNodeId===o.id,b=l.has(o.id),h=n.has(o.id);let y="var(--surface-elevated)",g="var(--border-strong)",v="var(--text-primary)";s?(y="#16a34a",g="#86efac",v="#ffffff"):m?(y="#dc2626",g="#fca5a5",v="#ffffff"):b?(y="#2563eb",g="#93c5fd",v="#ffffff"):h&&(y="#eab308",g="#fef08a",v="#0f172a");const C=p||k?`<circle cx="${o.x}" cy="${o.y}" r="31" fill="none" stroke="${p?"#facc15":"#38bdf8"}" stroke-width="3" stroke-dasharray="5 3" />`:"",S=r!==null?(()=>{const f=r.distances[o.id],x=Number.isFinite(f)?String(f):"∞";return`
                <rect x="${o.x-18}" y="${o.y-44}" width="36" height="20" rx="6"
                  fill="var(--bg-canvas)" stroke="${b?"#3b82f6":h?"#eab308":"var(--border-subtle)"}" stroke-width="1.3" />
                <text x="${o.x}" y="${o.y-33}" text-anchor="middle" dominant-baseline="middle"
                  fill="var(--text-primary)" font-size="11" font-weight="700"
                  font-family="ui-monospace, Consolas, monospace">g=${x}</text>`})():"";return`
        <g class="graph-node-group" data-node-id="${o.id}" style="cursor:pointer;">
          ${C}
          <circle cx="${o.x}" cy="${o.y}" r="24" fill="${y}" stroke="${g}" stroke-width="2.5" />
          <text x="${o.x}" y="${o.y+1}" text-anchor="middle" dominant-baseline="middle"
            fill="${v}" font-size="14" font-weight="800">${o.id}</text>
          ${S}
          <text x="${o.x}" y="${o.y+39}" text-anchor="middle"
            fill="var(--text-secondary)" font-size="11.5" font-weight="600">${o.label}</text>
        </g>`}).join("");t.innerHTML=`
    <svg class="interactive-graph-svg" viewBox="0 0 640 360" role="img" aria-label="Etkileşimli ağırlıklı graf">
      ${c}
      ${d}
    </svg>
  `,t.querySelectorAll(".graph-node-group").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.nodeId;s&&a.onNodeClick?.(s)})}),t.querySelectorAll(".graph-edge-group").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.edgeId;s&&a.onEdgeClick?.(s)})})}const pa=[{number:1,chapterIndex:1,chapterTitle:"Bölüm 1 — Temel Kavramlar",title:"Açılış",accent:"neutral",mount(t,e){const a=e.getMeta();t.innerHTML=`
        <div class="cover-slide">
          <canvas class="cover-bg-canvas" data-role="bg-canvas" aria-hidden="true"></canvas>
          <div class="cover-vignette" aria-hidden="true"></div>
          <div class="cover-content">
            <div class="cover-kicker">Yüksek Lisans Algoritma Semineri</div>
            <h1 class="cover-title">
              Yol Bulma Algoritmalarında<br />
              Algoritmik Yaklaşımların Evrimi
            </h1>
            <div class="cover-algos">
              <span class="c-dijkstra">Dijkstra</span>
              <span class="cover-sep">·</span>
              <span class="c-astar">A*</span>
              <span class="cover-sep">·</span>
              <span class="c-jps">Jump Point Search</span>
            </div>

            <p class="cover-rq">
              “En kısa yolu bulma garantisini koruyarak arama işlemini nasıl daha verimli hale getirebiliriz?”
            </p>

            <div class="cover-timeline" aria-label="1959, 1968 ve 2011 zaman çizelgesi">
              <div class="tl-pill tl-dijkstra">
                <span class="tl-year">1959</span>
                <span class="tl-label">Dijkstra</span>
              </div>
              <div class="tl-line"></div>
              <div class="tl-pill tl-astar">
                <span class="tl-year">1968</span>
                <span class="tl-label">A*</span>
              </div>
              <div class="tl-line"></div>
              <div class="tl-pill tl-jps">
                <span class="tl-year">2011</span>
                <span class="tl-label">Jump Point Search</span>
              </div>
            </div>

            <div class="cover-credits" title="Üzerine tıklayarak doğrudan düzenleyebilirsiniz">
              <input type="text" class="credit-input credit-name" data-field="presenter" value="${ke(a.presenter)}" aria-label="Hazırlayan" />
              <span class="credit-dot">·</span>
              <input type="text" class="credit-input credit-id" data-field="studentId" value="${ke(a.studentId)}" aria-label="Okul Numarası" />
              <span class="credit-dot">•</span>
              <input type="text" class="credit-input credit-course" data-field="course" value="${ke(a.course)}" aria-label="Ders" />
              <span class="credit-dot">•</span>
              <input type="text" class="credit-input credit-uni" data-field="university" value="${ke(a.university)}" aria-label="Üniversite" />
              <span class="credit-dot">•</span>
              <input type="text" class="credit-input credit-date" data-field="date" value="${ke(a.date)}" aria-label="Tarih" />
            </div>
          </div>
        </div>
      `,t.querySelectorAll("[data-field]").forEach(s=>{s.addEventListener("input",()=>{const m=e.getMeta(),k=s.dataset.field;e.setMeta({...m,[k]:s.value})})});const i=t.querySelector('[data-role="bg-canvas"]'),r=i.getContext("2d"),l=Y("teaching",{width:34,height:19}),n=aa(l,{heuristic:"octile",recordEvents:!0,measurePureTime:!1});let u=0,c=0,d=0;const o=s=>{if(!r)return;const m=Math.max(300,Math.floor(i.clientWidth||1920)),k=Math.max(200,Math.floor(i.clientHeight||1080));(i.width!==m||i.height!==k)&&(i.width=m,i.height=k),s-d>50&&(d=s,u=(u+2)%(n.events.length+45)),r.clearRect(0,0,m,k);const p=Math.max(m/l.width,k/l.height),b=(m-p*l.width)/2,h=(k-p*l.height)/2;r.strokeStyle="rgba(148, 163, 184, 0.06)",r.lineWidth=1;for(let g=0;g<l.height;g++)for(let v=0;v<l.width;v++){const C=b+v*p,S=h+g*p;l.isWalkable(v,g)?r.strokeRect(C,S,p,p):(r.fillStyle="rgba(148, 163, 184, 0.1)",r.fillRect(C+2,S+2,p-4,p-4))}const y=Math.min(u,n.events.length);for(let g=0;g<y;g++){const v=n.events[g];v.type==="select_node"&&v.cell&&(r.fillStyle="rgba(59, 130, 246, 0.13)",r.fillRect(b+v.cell.x*p+2,h+v.cell.y*p+2,p-4,p-4))}u>=n.events.length-2&&n.path.length>1&&(r.save(),r.shadowColor="rgba(34, 197, 94, 0.6)",r.shadowBlur=12,r.strokeStyle="rgba(34, 197, 94, 0.55)",r.lineWidth=3.5,r.lineCap="round",r.lineJoin="round",r.beginPath(),n.path.forEach((g,v)=>{const C=b+g.x*p+p/2,S=h+g.y*p+p/2;v===0?r.moveTo(C,S):r.lineTo(C,S)}),r.stroke(),r.restore()),c=requestAnimationFrame(o)};return c=requestAnimationFrame(o),()=>cancelAnimationFrame(c)}},{number:2,chapterIndex:1,chapterTitle:"Bölüm 1 — Temel Kavramlar",title:"Yol Bulma Problemi Neden Önemli?",accent:"neutral",mount(t){let e=!1;t.innerHTML=`
        <div class="kn-split kn-split-45-55">
          <div class="kn-col kn-center-v">
            <ul class="kn-icon-list">
              <li><span class="kn-ico">🧭</span><div><strong>Navigasyon</strong><span>Trafik ve mesafe odaklı en hızlı rota</span></div></li>
              <li><span class="kn-ico">🎮</span><div><strong>Bilgisayar Oyunları</strong><span>Yüzlerce karakterin gerçek zamanlı hareketi</span></div></li>
              <li><span class="kn-ico">🤖</span><div><strong>Robotik</strong><span>Otonom araç ve depo robotu planlaması</span></div></li>
              <li><span class="kn-ico">📦</span><div><strong>Lojistik</strong><span>Teslimat ve depo içi maliyet optimizasyonu</span></div></li>
              <li><span class="kn-ico">🌐</span><div><strong>Ağ Yönlendirme</strong><span>Veri paketlerinin en düşük gecikmeyle iletimi</span></div></li>
            </ul>

            <div class="kn-question-bar">
              “Başlangıçtan hedefe ulaşmak için bilgisayar hangi yolu seçmeli?”
            </div>
          </div>

          <div class="kn-visual-stage">
            <div class="kn-visual-bar">
              <span class="kn-visual-label">Engelli Şehir / Izgara Haritası</span>
              <button type="button" class="btn btn-primary btn-sm" data-act="toggle-routes">Alternatif Rotaları Göster</button>
            </div>
            <div data-role="city-svg" class="kn-svg-grow"></div>
            <div class="sim-legend">
              <span class="sim-legend-item"><span class="sim-swatch" style="background:#16a34a"></span>Başlangıç</span>
              <span class="sim-legend-item"><span class="sim-swatch" style="background:#dc2626"></span>Hedef</span>
              <span class="sim-legend-item"><span class="sim-swatch" style="background:#334155"></span>Engel</span>
              <span class="sim-legend-item"><span class="sim-swatch" style="background:#22c55e"></span>En Kısa Rota</span>
              <span class="sim-legend-item"><span class="sim-swatch" style="background:#f59e0b"></span>Dolambaçlı Rota</span>
            </div>
          </div>
        </div>
      `;const a=t.querySelector('[data-role="city-svg"]'),i=t.querySelector('[data-act="toggle-routes"]'),r=()=>{const c=new Set(["4,1","4,2","4,3","4,4","4,5","5,5","6,5","8,2","8,3","8,4","8,5","8,6"]);let d="";for(let k=0;k<8;k++)for(let p=0;p<12;p++){const b=`${p},${k}`,h=p===1&&k===4,y=p===10&&k===3,g=c.has(b),v=h?"#16a34a":y?"#dc2626":g?"#334155":"var(--surface-cell)";d+=`<rect x="${p*46+6}" y="${k*46+6}" width="42" height="42" rx="7" fill="${v}" />`,h&&(d+=`<text x="${p*46+4+46/2}" y="${k*46+5+46/2}" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="16" font-weight="800">S</text>`),y&&(d+=`<text x="${p*46+4+46/2}" y="${k*46+5+46/2}" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="16" font-weight="800">G</text>`)}const o=k=>k*46+4+46/2,s=k=>k*46+4+46/2,m=e?`
            <polyline points="${[[1,4],[2,6],[7,6],[7,7],[9,7],[10,6],[10,3]].map(([k,p])=>`${o(k)},${s(p)}`).join(" ")}" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round" />
            <polyline points="${[[1,4],[3,2],[3,0],[8,0],[9,1],[10,2],[10,3]].map(([k,p])=>`${o(k)},${s(p)}`).join(" ")}" fill="none" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />
          `:"";a.innerHTML=`
          <svg viewBox="0 0 562 378" class="city-demo-svg">
            ${d}
            ${m}
          </svg>
        `};return i.addEventListener("click",()=>{e=!e,i.textContent=e?"Rotaları Gizle":"Alternatif Rotaları Göster",r()}),r(),()=>{}}},{number:3,chapterIndex:1,chapterTitle:"Bölüm 1 — Temel Kavramlar",title:"Graf Nedir?",accent:"neutral",mount(t){const e=Re();let a=null,i="CE";t.innerHTML=`
        <div class="kn-split kn-split-62-38">
          <div class="kn-visual-stage">
            <div class="kn-visual-bar">
              <span class="kn-visual-label" data-role="path-summary"></span>
              <button type="button" class="btn btn-xs" data-act="reset-graph">↺ Sıfırla</button>
            </div>
            <div data-role="graph-box" class="kn-svg-grow"></div>
          </div>

          <div class="kn-col kn-center-v">
            <div class="kn-term-list">
              <div class="kn-term"><span class="cp-dot" style="background:#3b82f6"></span><strong>Düğüm (Node):</strong> Haritadaki her şehir veya kavşak noktası</div>
              <div class="kn-term"><span class="cp-dot" style="background:#94a3b8"></span><strong>Kenar (Edge):</strong> İki noktayı birbirine bağlayan yol</div>
              <div class="kn-term"><span class="cp-dot" style="background:#f59e0b"></span><strong>Ağırlık (Weight):</strong> O yolun mesafe, süre veya trafik bedeli</div>
              <div class="kn-term"><span class="cp-dot" style="background:#16a34a"></span><strong>Başlangıç → Hedef:</strong> Yola çıktığımız yerden varmak istediğimiz yere</div>
            </div>

            <div class="kn-glass-panel" data-role="inspector"></div>
          </div>
        </div>
      `;const r=t.querySelector('[data-role="graph-box"]'),l=t.querySelector('[data-role="path-summary"]'),n=t.querySelector('[data-role="inspector"]'),u=()=>{const c=Oe(e);if(Me(r,e,{highlightPath:c.path,selectedNodeId:a,selectedEdgeId:i,onNodeClick:d=>{a=d,i=null,u()},onEdgeClick:d=>{i=d,a=null,u()}}),l.innerHTML=`En uygun yol: <strong class="c-path">${c.path.join(" → ")}</strong> · Maliyet: <strong>${c.totalCost}</strong>`,i){const d=e.edges.find(o=>o.id===i);n.innerHTML=`
            <div class="kn-panel-kicker">Etkileşimli Kenar Maliyeti</div>
            <h4>${d.from} — ${d.to} Yolu</h4>
            <div class="weight-control-row">
              <button type="button" class="btn btn-sm" data-w-delta="-1">−1</button>
              <input type="range" min="1" max="15" value="${d.weight}" data-w-range />
              <button type="button" class="btn btn-sm" data-w-delta="1">+1</button>
              <strong class="weight-val">${d.weight}</strong>
            </div>
            <p class="hint-text">Herhangi bir düğüme veya kenar sayısına tıklayarak canlı değiştirin.</p>
          `,n.querySelectorAll("[data-w-delta]").forEach(o=>{o.addEventListener("click",()=>{d.weight=Math.max(1,Math.min(20,d.weight+Number(o.dataset.wDelta))),u()})}),n.querySelector("[data-w-range]")?.addEventListener("input",o=>{d.weight=Number(o.target.value),u()})}else if(a){const d=e.nodes.find(o=>o.id===a);n.innerHTML=`
            <div class="kn-panel-kicker">Seçili Düğüm</div>
            <h4>${d.label}</h4>
            <div class="inline-btn-group mt-sm">
              ${d.id!==e.goalId?`<button type="button" class="btn btn-sm" data-set-start="${d.id}">🟢 Başlangıç Yap</button>`:""}
              ${d.id!==e.startId?`<button type="button" class="btn btn-sm" data-set-goal="${d.id}">🔴 Hedef Yap</button>`:""}
            </div>
          `,n.querySelector("[data-set-start]")?.addEventListener("click",()=>{e.startId=d.id,u()}),n.querySelector("[data-set-goal]")?.addEventListener("click",()=>{e.goalId=d.id,u()})}};return t.querySelector('[data-act="reset-graph"]')?.addEventListener("click",()=>{const c=Re();e.startId=c.startId,e.goalId=c.goalId,e.edges.forEach((d,o)=>{d.weight=c.edges[o].weight}),i="CE",a=null,u()}),u(),()=>{}}},{number:4,chapterIndex:1,chapterTitle:"Bölüm 1 — Temel Kavramlar",title:"Az Adım ≠ En Düşük Maliyet",accent:"neutral",mount(t){const e=Ke();let a="A1G";t.innerHTML=`
        <div class="kn-split kn-split-62-38">
          <div class="kn-visual-stage">
            <div class="kn-visual-bar">
              <span class="kn-visual-label">Kenar ağırlığına tıklayıp değiştirin</span>
              <button type="button" class="btn btn-xs" data-act="reset">↺ Sıfırla</button>
            </div>
            <div data-role="graph-box" class="kn-svg-grow"></div>
          </div>

          <div class="kn-col kn-center-v">
            <div class="route-compare-list" data-role="routes"></div>
            <div class="kn-glass-panel" data-role="edge-editor"></div>
            <p class="kn-footnote">Tıpkı trafikte daha az kavşaklı ama tıkalı yol yerine biraz daha uzun ama açık caddeyi seçmek gibi: amaç adım sayısını değil <strong>toplam maliyeti</strong> en aza indirmektir (Hart et al., 1968, s. 106).</p>
          </div>
        </div>
      `;const i=t.querySelector('[data-role="graph-box"]'),r=t.querySelector('[data-role="routes"]'),l=t.querySelector('[data-role="edge-editor"]'),n=c=>e.edges.find(d=>d.id===c).weight,u=()=>{const c=Oe(e);Me(i,e,{highlightPath:c.path,selectedEdgeId:a,onEdgeClick:b=>{a=b,u()}});const d=n("SA1")+n("A1G"),o=n("SB1")+n("B1G"),s=n("SC1")+n("C1C2")+n("C2G"),m=Math.min(d,o,s),k=[{name:"A Yolu",hops:"2 adım",expr:`${n("SA1")} + ${n("A1G")} = ${d}`,cost:d},{name:"B Yolu",hops:"2 adım",expr:`${n("SB1")} + ${n("B1G")} = ${o}`,cost:o},{name:"C Yolu",hops:"3 adım",expr:`${n("SC1")} + ${n("C1C2")} + ${n("C2G")} = ${s}`,cost:s}];r.innerHTML=k.map(b=>`
            <div class="kn-route-card ${b.cost===m?"winner":""}">
              <div>
                <strong>${b.name}</strong>
                <span>${b.hops}</span>
              </div>
              <div class="route-expr">
                <code>${b.expr}</code>
                ${b.cost===m?'<span class="winner-badge">En Uygun</span>':""}
              </div>
            </div>`).join("");const p=e.edges.find(b=>b.id===a)??e.edges[0];l.innerHTML=`
          <div class="kn-panel-kicker">Ağırlık Ayarı · ${p.from} → ${p.to}</div>
          <div class="weight-control-row">
            <button type="button" class="btn btn-sm" data-delta="-1">−1</button>
            <input type="range" min="1" max="12" value="${p.weight}" data-range />
            <button type="button" class="btn btn-sm" data-delta="1">+1</button>
            <strong class="weight-val">${p.weight}</strong>
          </div>
        `,l.querySelectorAll("[data-delta]").forEach(b=>{b.addEventListener("click",()=>{p.weight=Math.max(1,Math.min(15,p.weight+Number(b.dataset.delta))),u()})}),l.querySelector("[data-range]")?.addEventListener("input",b=>{p.weight=Number(b.target.value),u()})};return t.querySelector('[data-act="reset"]')?.addEventListener("click",()=>{const c=Ke();e.edges.forEach((d,o)=>{d.weight=c.edges[o].weight}),u()}),u(),()=>{}}},{number:5,chapterIndex:1,chapterTitle:"Bölüm 1 — Temel Kavramlar",title:"Başarıyı Nasıl Ölçeriz?",accent:"neutral",mount(t,e){return e.setHeaderAction('<button type="button" class="btn btn-ghost btn-sm">+ Karmaşıklık Özeti</button>',()=>e.openDetail("Zaman ve Bellek Karmaşıklığı (Sade Bakış)",`<div class="drawer-section">
              <h4>Zaman Karmaşıklığı</h4>
              <p>Haritadaki düğüm sayısı (<code>|V|</code>) ve kenar sayısı (<code>|E|</code>) büyüdükçe işlem sayısının nasıl arttığını ifade eder. İkili yığınlı Dijkstra ve tutarlı A* en kötü durumda <code>O((|V|+|E|) log |V|)</code> adım atar.</p>
            </div>
            <div class="drawer-section">
              <h4>Bellek Karmaşıklığı</h4>
              <p>Açık ve kapalı kümeler harita boyutuyla doğrusal büyür: <code>O(|V|)</code>. JPS haritaya ek ön-işleme belleği eklemez.</p>
            </div>`)),t.innerHTML=`
        <div class="kn-centered-stack">
          <div class="kn-pillars-4">
            <div class="kn-pillar">
              <div class="kn-pillar-num">01</div>
              <h3>Doğruluk</h3>
              <p>Gerçekten en ucuz yolu garanti ediyor mu?</p>
            </div>
            <div class="kn-pillar">
              <div class="kn-pillar-num">02</div>
              <h3>Yol Maliyeti</h3>
              <p>Bulunan yolun toplam bedeli en düşük mü?</p>
            </div>
            <div class="kn-pillar">
              <div class="kn-pillar-num">03</div>
              <h3>Bakılan Nokta Sayısı</h3>
              <p>Hedefi bulana kadar kaç yere bakıp denedi?</p>
            </div>
            <div class="kn-pillar">
              <div class="kn-pillar-num">04</div>
              <h3>Çalışma Süresi</h3>
              <p>Bilgisayar bu kararı kaç milisaniyede verdi?</p>
            </div>
          </div>

          <div class="kn-contrast-hero">
            <div class="kn-ch-side">
              <span>Çıktı Kalitesi</span>
              <strong>En Kısa Yolu Bulmak</strong>
            </div>
            <div class="kn-ch-neq">≠</div>
            <div class="kn-ch-side">
              <span>Hesaplama Verimliliği</span>
              <strong>En Kısa Sürede Hesaplamak</strong>
            </div>
          </div>
        </div>
      `,()=>{}}}];function ke(t){return t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}const ya=""+new URL("dijkstra-p1-D1ZwW3Of.png",import.meta.url).href,ga=""+new URL("astar-p1-87zw8XoV.png",import.meta.url).href,ba=""+new URL("jps-p1-CsUe797O.png",import.meta.url).href,fa=""+new URL("jps-fig4-Dm5c2jlQ.png",import.meta.url).href,va=fa,ae={dijkstra:{id:"dijkstra",year:1959,shortCitation:"Dijkstra (1959)",originalTitle:"A Note on Two Problems in Connexion with Graphs",turkishTitle:"Graflarla Bağlantılı İki Problem Üzerine Bir Not",authors:"E. W. Dijkstra",venue:"Numerische Mathematik, Cilt 1",pages:"s. 269–271",doi:"10.1007/BF01386390",doiUrl:"https://doi.org/10.1007/BF01386390",officialUrl:"https://link.springer.com/article/10.1007/BF01386390",officialPublisher:"Springer",previewImage:ya,purposeTr:"Bağlantılı ağırlıklı graflarda iki temel problemi çözmek: Problem 1 (minimum kapsayan ağaç) ve Problem 2 (verilen iki düğüm P ve Q arasındaki minimum toplam uzunluklu yol). Sunumumuzda ağırlıklı olarak Problem 2 incelenmektedir.",approachTr:"Düğümleri üç kümeye ayırır: A (en kısa yolu kesinleşenler), B (sınır/aday düğümler) ve C (henüz erişilmeyenler). P düğümünden başlayarak her adımda B kümesindeki en küçük birikimli maliyete sahip düğümü kesinleştirir ve komşu kenarlarını gevşetir (s. 270).",contributionTr:"Tüm kenarları aynı anda bellekte tutma veya sıralama zorunluluğu olmadan (en fazla n−1 kenar kaydıyla) P’den Q’ya kesin en düşük maliyetli yolu artan uzunluk sırasıyla bulabilen genel bir yöntem ortaya koyması (s. 270–271).",resultsTr:"Negatif olmayan kenar uzunluklarında, yönsüz ve yönlü graflarda (Remark 1, s. 270) kesin en kısa yolu garanti eder; Ford (1956) / Berge (1958) yöntemine göre daha az bellek ve daha az işlem gerektirir (s. 271).",limitationsTr:"Hedef düğümün yönü hakkında hiçbir tahmini bilgi kullanmaz; bu nedenle büyük haritalarda hedeften uzak yönlere doğru da çok sayıda düğümü genişletebilir. Negatif kenar ağırlıklarını desteklemez.",keyCitationsTr:["s. 269: Problem 1 (Minimum Kapsayan Ağaç) tanımı ve Kruskal [1] karşılaştırması.","s. 270: Problem 2 (P ile Q arası en kısa yol), A/B/C düğüm kümeleri, Adım 1 ve Adım 2.","s. 270 (Remark 1): Yönlü graflara (yöne bağlı uzunluk) uygulanabilirlik.","s. 270–271 (Remark 2): Aynı anda n’den az kenar bilgisi saklama ve Ford [3] karşılaştırması."],accentColor:"#3b82f6"},astar:{id:"astar",year:1968,shortCitation:"Hart, Nilsson & Raphael (1968)",originalTitle:"A Formal Basis for the Heuristic Determination of Minimum Cost Paths",turkishTitle:"Minimum Maliyetli Yolların Sezgisel Olarak Belirlenmesi İçin Biçimsel Bir Temel",authors:"Peter E. Hart, Nils J. Nilsson ve Bertram Raphael",venue:"IEEE Transactions on Systems Science and Cybernetics, Cilt 4, Sayı 2",pages:"s. 100–107",doi:"10.1109/TSSC.1968.300136",doiUrl:"https://doi.org/10.1109/TSSC.1968.300136",officialUrl:"https://ieeexplore.ieee.org/document/4082128",officialPublisher:"IEEE Xplore",previewImage:ga,purposeTr:"Graf aramasındaki kesin çözüm garantili matematiksel yaklaşım ile alan bilgisi kullanan sezgisel yaklaşımı tek bir biçimsel çerçevede birleştirmek (s. 100–101).",approachTr:"Her düğümü bilinen maliyet ile hedefe tahmini kalan maliyetin toplamı olan f̂(n) = ĝ(n) + ĥ(n) fonksiyonuyla değerlendirir (Denklem 2, s. 102) ve açık listeden en küçük f̂ değerine sahip düğümü genişletir.",contributionTr:"Kabul edilebilirlik (admissibility: ĥ(n) ≤ h(n) ⇒ optimal çözüm, Teorem 1, s. 103) ve tutarlılık (consistency: üçgen eşitsizliği, Denklem 5, s. 104) koşullarını biçimsel olarak tanımlayıp A*’ın aynı bilgiyi kullanan algoritmalar arasında optimal verimlilikte olduğunu kanıtlaması (Teorem 2–3, s. 105–106).",resultsTr:"Uygun sezgisel fonksiyonla (ör. şehirler arası kuş uçuşu mesafe, s. 101) optimal yolu koruyarak genişletilen düğüm sayısını önemli ölçüde azaltır; ĥ(n) ≡ 0 seçildiğinde Dijkstra/Minty ile özdeşleşir (Bölüm IV.A, s. 106).",limitationsTr:"Etkili bir alan-özgü sezgisel fonksiyon gerektirir; açık ve kapalı düğümler için bellek tüketir. Sezgisel hesabın maliyeti veya ızgara haritalardaki yoğun yol simetrileri performansı düşürebilir (s. 107).",keyCitationsTr:["s. 100–101: Matematiksel vs. sezgisel yaklaşım ayrımı ve şehirler arası kuş uçuşu örneği.","s. 102 (Şekil 1, Denklem 1–2): Search Algorithm A* adımları ve f̂(n) = ĝ(n) + ĥ(n).","s. 102–103 (Lemma 1 & Teorem 1): ĥ(n) ≤ h(n) koşulu altında optimalite kanıtı.","s. 104–106 (Denklem 5, Şekil 2, Lemma 2–3, Teorem 2–3): Tutarlılık ve minimum düğüm genişletme özelliği.","s. 106–107 (Bölüm IV.A–B): ĥ = 0 durumu ve sezgisel hesaplama maliyeti tartışması."],accentColor:"#9333ea"},jps:{id:"jps",year:2011,shortCitation:"Harabor & Grastien (2011)",originalTitle:"Online Graph Pruning for Pathfinding on Grid Maps",turkishTitle:"Izgara Haritalarda Yol Bulma İçin Çevrimiçi Graf Budama",authors:"Daniel Harabor ve Alban Grastien",venue:"Proceedings of the Twenty-Fifth AAAI Conference on Artificial Intelligence (AAAI-11)",pages:"s. 1114–1119 (6 sayfa)",doi:"10.1609/AAAI.V25I1.7994",doiUrl:"https://doi.org/10.1609/AAAI.V25I1.7994",officialUrl:"https://aaai.org/papers/7994-online-graph-pruning-for-pathfinding-on-grid-maps/",officialPublisher:"AAAI",previewImage:ba,purposeTr:"Robotik ve oyunlardaki yönsüz, standart maliyetli (uniform-cost) 8 komşulu ızgara haritalarda A*’ın optimal çözüm garantisini bozmadan yol simetrilerinden kaynaklanan gereksiz düğüm genişletmelerini çevrimiçi olarak azaltmak (s. 1–2).",approachTr:"Baskınlık kurallarıyla (Denklem 1–2, s. 3) simetrik komşuları budar; düz ve çapraz yönlerde ara hücreleri açık listeye eklemeden tarayarak yalnızca zorunlu komşusu bulunan veya hedef/alt-sıçrama barındıran “sıçrama noktalarını” (jump points) A* düğümü olarak genişletir (Algoritma 1–2, s. 3).",contributionTr:"Ön işleme (preprocessing) ve ek bellek yükü gerektirmeyen, tamamen çevrimiçi (online) bir simetri kırma mekanizması sunması ve her optimal yolun eşdeğer diagonal-first simetriğinin yalnızca sıçrama noktalarıyla bulunacağını kanıtlaması (Lemma 1 & Teorem 1, s. 4).",resultsTr:"Dört standart MovingAI/HOG benchmark ortamında (Tablo 1, s. 5) A*’a kıyasla 13,41× ile 215,36× arasında daha az düğüm genişletmiş; Baldur’s Gate ve Dragon Age’de arama süresini yaklaşık 25–30 kat iyileştirmiştir (Şekil 4, s. 5–6).",limitationsTr:"Yalnızca standart maliyetli (uniform-cost) düzenli ızgara haritalar için tasarlanmıştır; genel ağırlıklı graflara veya farklı arazi maliyetlerine doğrudan uygulanamaz. Dar labirentlerde veya sık engel değişimlerinde sıçrama mesafesi kısaldığı için avantajı azalır.",keyCitationsTr:["s. 1–2: Yol simetrisi tanımı, standart 8-komşulu ızgara (düz=1, çapraz=√2).","s. 2–3 (Şekil 1–2, Denklem 1–2, Tanım 1–2): Doğal/zorunlu komşular ve sıçrama noktası koşulları.","s. 3 (Algoritma 1 & 2): Identify Successors ve Function jump sözde kodları.","s. 4 (Şekil 3, Algoritma 3, Lemma 1, Teorem 1): Diagonal-first dönüş noktaları ve optimalite kanıtı.","s. 5–6 (Tablo 1 & Şekil 4): Adaptive Depth, Baldur’s Gate, Dragon Age ve Rooms deney sonuçları."],accentColor:"#f97316"}},we=[{id:"adaptive-depth",name:"Adaptive Depth",mapCount:"12 harita",mapSize:"100 × 100",instances:"1.200 örnek (harita başı 100)",descriptionTr:"Yaklaşık 1/3’ü farklı boyutlu dikdörtgen odalar, kalanı büyük rastgele engeller içeren açık alandan oluşur.",jpsNodeSpeedup:20.37,swampsNodeSpeedup:1.89,hpaNodeSpeedup:4.14,fig4TextSummaryTr:"Şekil 4: JPS tüm yol uzunluklarında Swamps ve HPA*’ın üzerinde arama süresi hızlanması sağlar."},{id:"baldurs-gate",name:"Baldur's Gate",mapCount:"120 harita",mapSize:"512 × 512 (ölçeklenmiş)",instances:"MovingAI standart örnekleri",descriptionTr:"BioWare’in Baldur's Gate II: Shadows of Amn oyun haritalarından (Sturtevant ölçekli sürüm) alınmıştır.",jpsNodeSpeedup:215.36,swampsNodeSpeedup:2.44,hpaNodeSpeedup:9.37,fig4TextSummaryTr:"Makale metni (s. 5): JPS hedefe A*’tan ~25–30 kat daha hızlı ulaşırken Swamps ~3–5 kat hızlanır."},{id:"dragon-age",name:"Dragon Age",mapCount:"156 harita",mapSize:"30×21 – 1104×1260",instances:"MovingAI rastgele örnekleri",descriptionTr:"BioWare’in Dragon Age: Origins oyunundan alınan gerçekçi büyük oyun haritaları.",jpsNodeSpeedup:35.95,swampsNodeSpeedup:2.99,hpaNodeSpeedup:9.63,fig4TextSummaryTr:"Makale metni (s. 5): Uzunluk < 500 örneklerde JPS hafifçe öndedir; daha uzun yollarda JPS ile HPA* süreleri çok yakınlaşır."},{id:"rooms",name:"Rooms",mapCount:"300 harita",mapSize:"256 × 256",instances:"30.000 örnek (harita başı 100)",descriptionTr:"Rastgele kapılarla bağlanan simetrik 7×7 küçük dikdörtgen odalardan oluşur.",jpsNodeSpeedup:13.41,swampsNodeSpeedup:4.7,hpaNodeSpeedup:5.11,fig4TextSummaryTr:"Şekil 4: JPS, hem Swamps hem de HPA*’a karşı belirgin arama süresi üstünlüğü korur."}];function $e(t,e,a){const i=t.cellCount,r=new Float64Array(i),l=new Float64Array(i),n=new Float64Array(i);r.fill(1/0),l.fill(0),n.fill(1/0);const u=new Int32Array(i);u.fill(-1);const c=new Uint8Array(i),d=t.indexOf(t.start.x,t.start.y),o=t.indexOf(t.goal.x,t.goal.y),s=new Pe(Be),m=[],k=[];let p=0,b=0,h=0,y=0;if(!t.isWalkable(t.start.x,t.start.y)||!t.isWalkable(t.goal.x,t.goal.y))return e&&m.push({type:"no_path",pseudocodeLine:11}),{algorithm:"dijkstra",compatible:!0,heuristic:"zero",found:!1,path:[],pathCost:1/0,expandedNodes:0,scannedCells:0,generatedNodes:0,maxOpenSize:0,events:m,gScores:r,hScores:l,fScores:n,closedOrder:k};r[d]=0,n[d]=0,s.push({idx:d,f:0,h:0,g:0}),h=1,y=1,e&&m.push({type:"init",pseudocodeLine:2,cell:{...t.start},g:0,h:0,f:0});const g=ea(t.movementModel),v=t.width;for(;!s.isEmpty();){const S=s.pop().idx;if(c[S])continue;c[S]=1,p++,a&&k.push(S);const f=Math.floor(S/v),x=S-f*v,z=r[S];if(e&&m.push({type:"select_node",pseudocodeLine:5,cell:{x,y:f},g:z,h:0,f:z}),S===o){const A=Le(t,u,d,o);return e&&m.push({type:"goal_reached",pseudocodeLine:6,cell:{x,y:f},g:z,h:0,f:z}),{algorithm:"dijkstra",compatible:!0,heuristic:"zero",found:!0,path:A,pathCost:z,expandedNodes:p,scannedCells:b,generatedNodes:h,maxOpenSize:y,events:m,gScores:r,hScores:l,fScores:n,closedOrder:k}}for(let A=0;A<g.length;A++){const $=g[A];if(!ee(t,x,f,$.dx,$.dy))continue;const j=x+$.dx,w=f+$.dy,E=w*v+j;if(b++,c[E])continue;const D=$.cost*t.getWeight(j,w),M=z+D,B=r[E];M+be<B?(r[E]=M,n[E]=M,u[E]=S,s.push({idx:E,f:M,h:0,g:M}),h++,s.size>y&&(y=s.size),e&&m.push({type:"relax_update",pseudocodeLine:9,from:{x,y:f},cell:{x:j,y:w},g:M,h:0,f:M,oldG:B})):e&&m.push({type:"relax_skip",pseudocodeLine:8,from:{x,y:f},cell:{x:j,y:w},g:M,oldG:B})}}return e&&m.push({type:"no_path",pseudocodeLine:11}),{algorithm:"dijkstra",compatible:!0,heuristic:"zero",found:!1,path:[],pathCost:1/0,expandedNodes:p,scannedCells:b,generatedNodes:h,maxOpenSize:y,events:m,gScores:r,hScores:l,fScores:n,closedOrder:k}}function Sa(t,e){const a=e?.recordEvents??!1,i=e?.recordClosedOrder??!1;if(!a){const n=X(),u=$e(t,!1,i),c=X()-n;return{...u,elapsedMs:c}}let r=0;return e?.measurePureTime!==!1&&(r=ze(()=>{$e(t,!1,!1)})),{...$e(t,!0,i),elapsedMs:r}}function za(t,e){return t===1&&e===0?"sağa (doğu)":t===-1&&e===0?"sola (batı)":t===0&&e===-1?"yukarı (kuzey)":t===0&&e===1?"aşağı (güney)":t===1&&e===-1?"sağ-yukarı çapraz":t===1&&e===1?"sağ-aşağı çapraz":t===-1&&e===-1?"sol-yukarı çapraz":t===-1&&e===1?"sol-aşağı çapraz":"belirsiz yön"}function Ta(t,e,a,i,r,l,n){const u=za(a,i);if(r==="goal")return`(${t}, ${e}) hücre noktası hedef düğüm olduğu için sıçrama noktası olarak seçildi (Harabor & Grastien, 2011, Tanım 2, Koşul 1).`;if(r==="forced"){const d=l.map(o=>`(${o.x}, ${o.y})`).join(", ");return`${u} yönünde ilerlerken bir engel köşesi nedeniyle (${t}, ${e}) hücresinde zorunlu komşu (${d}) oluştu. Bu komşuya optimal geçiş bu hücreden geçtiği için sıçrama noktası oldu (Tanım 2, Koşul 2).`}const c=n?`(${n.x}, ${n.y})`:"bir düz sıçrama noktası";return`${u} yönünde çapraz ilerlerken (${t}, ${e}) hücresinden yapılan yatay/dikey alt taramada ${c} tespit edildi. Optimal dönüşü kaçırmamak için bu hücre sıçrama noktası seçildi (Tanım 2, Koşul 3).`}function xa(t,e,a,i,r,l){const n=[],u=[],c=[],d=[],o=(k,p,b)=>{if(!ee(t,e,a,k,p))return;const h=e+k,y=a+p;for(let g=0;g<n.length;g++)if(n[g].x===h&&n[g].y===y)return;n.push({x:h,y,dx:k,dy:p,forced:b}),l&&(b?c.push({x:h,y}):u.push({x:h,y}))};if(i===null||r===null){for(let k=0;k<pe.length;k++){const p=pe[k];o(p.dx,p.dy,!1)}return{keep:n,naturalCells:u,forcedCells:c,prunedCells:d}}const s=Math.sign(e-i),m=Math.sign(a-r);if(t.cornerPolicy==="never"?s!==0&&m!==0?(o(s,0,!1),o(0,m,!1),o(s,m,!1)):s!==0?(o(s,0,!1),!t.isWalkable(e-s,a-1)&&t.isWalkable(e,a-1)&&(o(0,-1,!0),o(s,-1,!0)),!t.isWalkable(e-s,a+1)&&t.isWalkable(e,a+1)&&(o(0,1,!0),o(s,1,!0))):(o(0,m,!1),!t.isWalkable(e-1,a-m)&&t.isWalkable(e-1,a)&&(o(-1,0,!0),o(-1,m,!0)),!t.isWalkable(e+1,a-m)&&t.isWalkable(e+1,a)&&(o(1,0,!0),o(1,m,!0))):s!==0&&m!==0?(o(s,0,!1),o(0,m,!1),o(s,m,!1),!t.isWalkable(e-s,a)&&t.isWalkable(e-s,a+m)&&o(-s,m,!0),!t.isWalkable(e,a-m)&&t.isWalkable(e+s,a-m)&&o(s,-m,!0)):s!==0?(o(s,0,!1),!t.isWalkable(e,a-1)&&t.isWalkable(e+s,a-1)&&o(s,-1,!0),!t.isWalkable(e,a+1)&&t.isWalkable(e+s,a+1)&&o(s,1,!0)):(o(0,m,!1),!t.isWalkable(e-1,a)&&t.isWalkable(e-1,a+m)&&o(-1,m,!0),!t.isWalkable(e+1,a)&&t.isWalkable(e+1,a+m)&&o(1,m,!0)),l)for(let k=0;k<pe.length;k++){const p=pe[k];if(!ee(t,e,a,p.dx,p.dy))continue;const b=e+p.dx,h=a+p.dy;if(b===i&&h===r)continue;n.some(g=>g.x===b&&g.y===h)||d.push({x:b,y:h})}return{keep:n,naturalCells:u,forcedCells:c,prunedCells:d}}function wa(t,e,a,i,r){const l=[];return t.cornerPolicy==="never"?(i!==0&&r!==0||(i!==0?(!t.isWalkable(e-i,a-1)&&t.isWalkable(e,a-1)&&(l.push({x:e,y:a-1}),ee(t,e,a,i,-1)&&l.push({x:e+i,y:a-1})),!t.isWalkable(e-i,a+1)&&t.isWalkable(e,a+1)&&(l.push({x:e,y:a+1}),ee(t,e,a,i,1)&&l.push({x:e+i,y:a+1}))):(!t.isWalkable(e-1,a-r)&&t.isWalkable(e-1,a)&&(l.push({x:e-1,y:a}),ee(t,e,a,-1,r)&&l.push({x:e-1,y:a+r})),!t.isWalkable(e+1,a-r)&&t.isWalkable(e+1,a)&&(l.push({x:e+1,y:a}),ee(t,e,a,1,r)&&l.push({x:e+1,y:a+r})))),l):(i!==0&&r!==0?(!t.isWalkable(e-i,a)&&t.isWalkable(e-i,a+r)&&l.push({x:e-i,y:a+r}),!t.isWalkable(e,a-r)&&t.isWalkable(e+i,a-r)&&l.push({x:e+i,y:a-r})):i!==0?(!t.isWalkable(e,a-1)&&t.isWalkable(e+i,a-1)&&l.push({x:e+i,y:a-1}),!t.isWalkable(e,a+1)&&t.isWalkable(e+i,a+1)&&l.push({x:e+i,y:a+1})):(!t.isWalkable(e-1,a)&&t.isWalkable(e-1,a+r)&&l.push({x:e-1,y:a+r}),!t.isWalkable(e+1,a)&&t.isWalkable(e+1,a+r)&&l.push({x:e+1,y:a+r})),l)}function Ae(t,e,a,i){const r=t.checkJpsCompatibility();if(!r.compatible)return{algorithm:"jps",compatible:!1,incompatibilityReason:r.reason,heuristic:e,found:!1,path:[],jumpPath:[],pathCost:1/0,expandedNodes:0,scannedCells:0,generatedNodes:0,maxOpenSize:0,events:[],jumpPoints:{}};const l=t.cellCount,n=new Float64Array(l),u=new Float64Array(l),c=new Float64Array(l);n.fill(1/0),u.fill(0),c.fill(1/0);const d=new Int32Array(l);d.fill(-1);const o=new Uint8Array(l),s=t.indexOf(t.start.x,t.start.y),m=t.indexOf(t.goal.x,t.goal.y),k=t.goal.x,p=t.goal.y,b=t.width,h=new Pe(Be),y=[],g=[],v={};let C=0,S=0,f=0,x=0;if(!t.isWalkable(t.start.x,t.start.y)||!t.isWalkable(k,p))return a&&y.push({type:"no_path",pseudocodeLine:15}),{algorithm:"jps",compatible:!0,heuristic:e,found:!1,path:[],jumpPath:[],pathCost:1/0,expandedNodes:0,scannedCells:0,generatedNodes:0,maxOpenSize:0,events:y,jumpPoints:v,gScores:n,hScores:u,fScores:c,closedOrder:g};const z=($,j,w,E,D)=>{let M=$,B=j;for(;;){if(!ee(t,M,B,w,E))return a&&!D&&y.push({type:"jump_dead_end",pseudocodeLine:9,from:{x:$,y:j},cell:{x:M,y:B},dx:w,dy:E}),null;const L=M+w,H=B+E;if(S++,a&&y.push({type:"scan_cell",pseudocodeLine:8,from:{x:M,y:B},cell:{x:L,y:H},dx:w,dy:E}),L===k&&H===p)return{x:L,y:H,reason:"goal",forcedNeighbors:[]};const I=wa(t,L,H,w,E);if(I.length>0)return{x:L,y:H,reason:"forced",forcedNeighbors:I};if(w!==0&&E!==0){const O=z(L,H,w,0,!0);if(O!==null)return{x:L,y:H,reason:"diagonal-subjump",forcedNeighbors:[],subJumpPoint:{x:O.x,y:O.y}};const G=z(L,H,0,E,!0);if(G!==null)return{x:L,y:H,reason:"diagonal-subjump",forcedNeighbors:[],subJumpPoint:{x:G.x,y:G.y}}}M=L,B=H}},A=oe(e,t.start.x,t.start.y,k,p);for(n[s]=0,u[s]=A,c[s]=A,h.push({idx:s,f:A,h:A,g:0}),f=1,x=1,a&&y.push({type:"init",pseudocodeLine:2,cell:{...t.start},g:0,h:A,f:A});!h.isEmpty();){const j=h.pop().idx;if(o[j])continue;o[j]=1,C++,i&&g.push(j);const w=Math.floor(j/b),E=j-w*b,D=n[j],M=u[j],B=c[j];if(a&&y.push({type:"select_node",pseudocodeLine:4,cell:{x:E,y:w},g:D,h:M,f:B}),j===m){const G=Le(t,d,s,m),N=ka(G);return a&&y.push({type:"goal_reached",pseudocodeLine:5,cell:{x:E,y:w},g:D,h:0,f:D}),{algorithm:"jps",compatible:!0,heuristic:e,found:!0,path:N,jumpPath:G,pathCost:D,expandedNodes:C,scannedCells:S,generatedNodes:f,maxOpenSize:x,events:y,jumpPoints:v,gScores:n,hScores:u,fScores:c,closedOrder:g}}const L=d[j];let H=null,I=null;L!==-1&&(I=Math.floor(L/b),H=L-I*b);const O=xa(t,E,w,H,I,a);a&&(O.prunedCells.length>0||O.forcedCells.length>0)&&y.push({type:"prune_neighbors",pseudocodeLine:6,cell:{x:E,y:w},naturalCells:O.naturalCells,forcedCells:O.forcedCells,prunedCells:O.prunedCells});for(let G=0;G<O.keep.length;G++){const N=O.keep[G],P=z(E,w,N.dx,N.dy,!1);if(P===null)continue;const J=P.y*b+P.x;if(o[J])continue;const ne=ua(E,w,P.x,P.y),Z=D+ne,ie=n[J];if(Z+be<ie){const W=oe(e,P.x,P.y,k,p),V=Z+W;n[J]=Z,u[J]=W,c[J]=V,d[J]=j,h.push({idx:J,f:V,h:W,g:Z}),f++,h.size>x&&(x=h.size);const me={x:P.x,y:P.y,parentX:E,parentY:w,dx:N.dx,dy:N.dy,reason:P.reason,forcedNeighbors:P.forcedNeighbors,subJumpPoint:P.subJumpPoint,explanationTr:Ta(P.x,P.y,N.dx,N.dy,P.reason,P.forcedNeighbors,P.subJumpPoint)};v[`${P.x},${P.y}`]=me,a&&y.push({type:"jump_point_found",pseudocodeLine:13,from:{x:E,y:w},cell:{x:P.x,y:P.y},g:Z,h:W,f:V,oldG:ie,dx:N.dx,dy:N.dy,jumpInfo:me})}}}return a&&y.push({type:"no_path",pseudocodeLine:15}),{algorithm:"jps",compatible:!0,heuristic:e,found:!1,path:[],jumpPath:[],pathCost:1/0,expandedNodes:C,scannedCells:S,generatedNodes:f,maxOpenSize:x,events:y,jumpPoints:v,gScores:n,hScores:u,fScores:c,closedOrder:g}}function ta(t,e){const a=e?.heuristic??"octile",i=e?.recordEvents??!1,r=e?.recordClosedOrder??!1;if(!i){const u=X(),c=Ae(t,a,!1,r),d=X()-u;return{...c,elapsedMs:d}}let l=0;return e?.measurePureTime!==!1&&(l=ze(()=>{Ae(t,a,!1,!1)})),{...Ae(t,a,!0,r),elapsedMs:l}}function ve(t,e,a){switch(t){case"dijkstra":return Sa(e,a);case"astar":return aa(e,a);case"jps":return ta(e,a)}}function te(t,e,a){const i=a?.warmupRuns??2,r=a?.iterations??5,l=ve(t,e,{heuristic:a?.heuristic,recordEvents:!1});if(!l.compatible)return{algorithm:t,compatible:!1,found:!1,pathCost:1/0,expandedNodes:0,scannedCells:0,medianMs:0,minMs:0,maxMs:0,iterations:0};for(let d=0;d<i;d++)ve(t,e,{heuristic:a?.heuristic,recordEvents:!1});const n=[];for(let d=0;d<r;d++){const o=ze(()=>{ve(t,e,{heuristic:a?.heuristic,recordEvents:!1})},3,12);n.push(o)}n.sort((d,o)=>d-o);const u=Math.floor(n.length/2),c=n.length%2===1?n[u]:(n[u-1]+n[u])/2;return{algorithm:t,compatible:!0,found:l.found,pathCost:l.pathCost,expandedNodes:l.expandedNodes,scannedCells:l.scannedCells,medianMs:c,minMs:n[0],maxMs:n[n.length-1],iterations:r}}function K(t){return t===void 0||!Number.isFinite(t)?"∞":Number.isInteger(t)?String(t):t.toFixed(2)}function U(t){return t?`(${t.x}, ${t.y})`:"—"}function $a(t,e){if(!e)return t==="dijkstra"?{badgeTr:"Hazır",headlineTr:"Dijkstra aramaya hazır.",detailTr:"Başlat’a basın: başlangıçtan dışarıya su dalgası gibi en ucuz kareleri sırayla inceleyecek.",pseudocodeLine:1}:t==="astar"?{badgeTr:"Hazır",headlineTr:"A* aramaya hazır.",detailTr:"Başlat’a basın: her karede geldiği yol (g) + hedefe kalan tahmini (h) toplayarak hedefe yönelecek.",pseudocodeLine:1}:{badgeTr:"Hazır",headlineTr:"Jump Point Search hazır.",detailTr:"Başlat’a basın: boş koridorlarda durmadan tarayacak, sadece önemli köşelerde (◆) duracak.",pseudocodeLine:1};switch(e.type){case"init":return{badgeTr:"Başlangıç",headlineTr:`Yolculuk ${U(e.cell)} karesinden başlıyor.`,detailTr:t==="dijkstra"?"Başlangıcın maliyeti 0; diğer tüm kareler henüz bilinmediği için sonsuz (∞).":`Başlangıçta g = 0, hedefe tahmin h = ${K(e.h)} → toplam f = ${K(e.f)}.`,pseudocodeLine:e.pseudocodeLine};case"select_node":return t==="dijkstra"?{badgeTr:"En Ucuz Kare",headlineTr:`Sıradaki en ucuz kare ${U(e.cell)} (g = ${K(e.g)}) kesinleşti.`,detailTr:"Başlangıca şu ana kadar bilinen en düşük maliyetli kareyi seçip komşularına bakıyoruz.",pseudocodeLine:e.pseudocodeLine}:t==="astar"?{badgeTr:"Hedefe Yönelim",headlineTr:`${U(e.cell)} hedefe en umutlu kare (f = ${K(e.f)}).`,detailTr:`Gelinen yol g = ${K(e.g)} + kalan tahmin h = ${K(e.h)} = ${K(e.f)} ile seçildi.`,pseudocodeLine:e.pseudocodeLine}:{badgeTr:"Kavşak Açıldı",headlineTr:`Sıçrama kavşağı ${U(e.cell)} seçildi (f = ${K(e.f)}).`,detailTr:`Kuyruktaki en küçük f = ${K(e.f)} değerine sahip sıçrama noktasından yeni yönlere bakılıyor.`,pseudocodeLine:e.pseudocodeLine};case"relax_update":return t==="dijkstra"?{badgeTr:"Daha Ucuz Yol!",headlineTr:`${U(e.cell)} için daha ucuz yol bulundu (${K(e.oldG)} → ${K(e.g)}).`,detailTr:`${U(e.from)} üzerinden gelmek daha ucuza geldi; eski değeri silip yenisini yazıyoruz.`,pseudocodeLine:e.pseudocodeLine}:{badgeTr:"Güncellendi",headlineTr:`${U(e.cell)} karesi listeye eklendi (f = ${K(e.f)}).`,detailTr:`Gelinen yol g = ${K(e.g)} + hedef tahmini h = ${K(e.h)} = ${K(e.f)}.`,pseudocodeLine:e.pseudocodeLine};case"relax_skip":return{badgeTr:"Değişmedi",headlineTr:`${U(e.cell)} için eski yol zaten daha ucuz.`,detailTr:`Yeni deneme (${K(e.g)}) mevcut maliyetten (${K(e.oldG)}) ucuz olmadığı için geçildi.`,pseudocodeLine:e.pseudocodeLine};case"prune_neighbors":{const a=e.prunedCells?.length??0,i=e.forcedCells?.length??0;return{badgeTr:"Budama",headlineTr:`${a} gereksiz yan kare elendi.`,detailTr:i>0?`Gereksiz ${a} komşu silindi; engel köşesi yüzünden ${i} zorunlu dönüş eklendi.`:`Gereksiz ${a} yan komşu silindi; sadece önü açık doğal yönlere bakılacak.`,pseudocodeLine:e.pseudocodeLine}}case"scan_cell":return{badgeTr:"Hızlı Tarama",headlineTr:`${U(e.cell)} karesi durmadan taranıyor.`,detailTr:"Ara kareleri hızlıca kontrol ediyoruz ama açık listeye koyup zaman harcamıyoruz.",pseudocodeLine:e.pseudocodeLine};case"jump_dead_end":return{badgeTr:"Duvar / Sınır",headlineTr:`${U(e.cell)} yönü duvara çıktı.`,detailTr:"Önemli bir kavşak çıkmadan engele ulaşıldı; bu yön kuyruğa hiç eklenmeden kapatıldı.",pseudocodeLine:e.pseudocodeLine};case"jump_point_found":return{badgeTr:"Sıçrama Noktası ◆",headlineTr:`Yeni kavşak bulundu: ${U(e.cell)}`,detailTr:e.jumpInfo?.explanationTr??`${U(e.from)} noktasından ara kareler atlanarak doğrudan ${U(e.cell)} kavşağına sıçrandı.`,pseudocodeLine:e.pseudocodeLine};case"goal_reached":return{badgeTr:"Hedef Bulundu!",headlineTr:`En kısa yol tamamlandı! Toplam maliyet = ${K(e.g)}`,detailTr:"Hedefe kesin en düşük maliyetle ulaşıldı ve yeşil en kısa rota çizildi.",pseudocodeLine:e.pseudocodeLine};case"no_path":return{badgeTr:"Yol Yok",headlineTr:"Hedefe ulaşan bir geçit bulunamadı.",detailTr:"Erişilebilen tüm kareler kontrol edildi; başlangıç ile hedef arasında açık bir yol yok.",pseudocodeLine:e.pseudocodeLine}}}const Aa=120;class Ca{algorithm;grid;heuristic;result;cursor=-1;playing=!1;speed=12;rafId=null;lastTickTime=0;accumulator=0;closedSet=new Set;openSet=new Set;scannedSet=new Set;jumpPointSet=new Set;prunedSet=new Set;forcedSet=new Set;liveG=new Map;liveH=new Map;liveF=new Map;activeCell=null;activeFrom=null;expandedSoFar=0;scannedSoFar=0;showPath=!1;checkpoints=[];listeners=new Set;constructor(e,a,i){this.algorithm=e,this.grid=a,this.heuristic=i,this.result=this.computeResult()}computeResult(){return ve(this.algorithm,this.grid,{heuristic:this.heuristic,recordEvents:!0,measurePureTime:!0})}recompute(e,a){this.pause(),e&&(this.grid=e),a!==void 0&&(this.heuristic=a),this.result=this.computeResult(),this.resetInternal(),this.emit()}setHeuristic(e){this.heuristic=e,this.recompute()}getGrid(){return this.grid}getResult(){return this.result}getJumpPointInfo(e,a){return this.result.jumpPoints?.[`${e},${a}`]}subscribe(e){return this.listeners.add(e),e(this.getState()),()=>this.listeners.delete(e)}setSpeed(e){this.speed=Math.max(1,Math.min(400,e))}getSpeed(){return this.speed}isPlaying(){return this.playing}play(){this.result.compatible&&(this.cursor>=this.result.events.length-1&&this.resetInternal(),this.playing=!0,this.lastTickTime=performance.now(),this.accumulator=0,this.scheduleFrame(),this.emit())}pause(){this.playing=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.emit()}togglePlay(){this.playing?this.pause():this.play()}reset(){this.pause(),this.resetInternal(),this.emit()}stepForward(){this.result.compatible&&(this.pause(),this.cursor<this.result.events.length-1&&(this.advanceOne(),this.emit()))}stepBackward(){this.result.compatible&&(this.pause(),this.cursor>=0&&this.seekTo(this.cursor-1))}jumpToEnd(){this.result.compatible&&(this.pause(),this.seekTo(this.result.events.length-1))}seekTo(e){const a=Math.max(-1,Math.min(this.result.events.length-1,e));if(a===this.cursor){this.emit();return}for(a<this.cursor&&this.restoreBefore(a);this.cursor<a;)this.advanceOne();this.emit()}destroy(){this.pause(),this.listeners.clear()}scheduleFrame(){this.playing&&(this.rafId=requestAnimationFrame(e=>{if(!this.playing)return;const a=Math.min(.1,(e-this.lastTickTime)/1e3);this.lastTickTime=e,this.accumulator+=a*this.speed;let i=Math.floor(this.accumulator);if(i>0){this.accumulator-=i;const r=Math.max(1,Math.ceil(this.speed/12));i=Math.min(i,r);for(let l=0;l<i;l++){if(this.cursor>=this.result.events.length-1){this.playing=!1;break}this.advanceOne()}this.emit()}this.playing&&this.cursor<this.result.events.length-1?this.scheduleFrame():(this.playing=!1,this.rafId=null,this.emit())}))}resetInternal(){this.cursor=-1,this.closedSet.clear(),this.openSet.clear(),this.scannedSet.clear(),this.jumpPointSet.clear(),this.prunedSet.clear(),this.forcedSet.clear(),this.liveG.clear(),this.liveH.clear(),this.liveF.clear(),this.activeCell=null,this.activeFrom=null,this.expandedSoFar=0,this.scannedSoFar=0,this.showPath=!1,this.checkpoints=[]}saveCheckpoint(){this.checkpoints.push({cursor:this.cursor,closed:[...this.closedSet],open:[...this.openSet],scanned:[...this.scannedSet],jumpPoints:[...this.jumpPointSet],liveG:[...this.liveG.entries()],liveH:[...this.liveH.entries()],liveF:[...this.liveF.entries()],expandedSoFar:this.expandedSoFar,scannedSoFar:this.scannedSoFar,showPath:this.showPath})}restoreBefore(e){let a=null;for(let i=this.checkpoints.length-1;i>=0;i--)if(this.checkpoints[i].cursor<=e){a=this.checkpoints[i];break}if(!a){this.resetInternal();return}this.cursor=a.cursor,this.closedSet=new Set(a.closed),this.openSet=new Set(a.open),this.scannedSet=new Set(a.scanned),this.jumpPointSet=new Set(a.jumpPoints),this.prunedSet.clear(),this.forcedSet.clear(),this.liveG=new Map(a.liveG),this.liveH=new Map(a.liveH),this.liveF=new Map(a.liveF),this.expandedSoFar=a.expandedSoFar,this.scannedSoFar=a.scannedSoFar,this.showPath=a.showPath,this.activeCell=null,this.activeFrom=null}advanceOne(){const e=this.cursor+1;if(e>=this.result.events.length)return;this.cursor=e;const a=this.result.events[e],i=this.grid.width,r=l=>l.y*i+l.x;switch(this.activeCell=a.cell??null,this.activeFrom=a.from??null,a.type){case"init":if(a.cell){const l=r(a.cell);this.openSet.add(l),a.g!==void 0&&this.liveG.set(l,a.g),a.h!==void 0&&this.liveH.set(l,a.h),a.f!==void 0&&this.liveF.set(l,a.f)}break;case"select_node":if(this.prunedSet.clear(),this.forcedSet.clear(),a.cell){const l=r(a.cell);this.openSet.delete(l),this.closedSet.add(l),this.expandedSoFar++}break;case"relax_update":if(a.cell){const l=r(a.cell);this.closedSet.has(l)||this.openSet.add(l),this.scannedSoFar++,a.g!==void 0&&this.liveG.set(l,a.g),a.h!==void 0&&this.liveH.set(l,a.h),a.f!==void 0&&this.liveF.set(l,a.f)}break;case"relax_skip":this.scannedSoFar++;break;case"prune_neighbors":if(this.prunedSet.clear(),this.forcedSet.clear(),a.prunedCells)for(const l of a.prunedCells)this.prunedSet.add(r(l));if(a.forcedCells)for(const l of a.forcedCells)this.forcedSet.add(r(l));break;case"scan_cell":a.cell&&(this.scannedSet.add(r(a.cell)),this.scannedSoFar++);break;case"jump_point_found":if(a.cell){const l=r(a.cell);this.jumpPointSet.add(l),this.closedSet.has(l)||this.openSet.add(l),a.g!==void 0&&this.liveG.set(l,a.g),a.h!==void 0&&this.liveH.set(l,a.h),a.f!==void 0&&this.liveF.set(l,a.f)}break;case"goal_reached":this.showPath=!0,this.prunedSet.clear();break;case"no_path":this.showPath=!1,this.prunedSet.clear();break}this.cursor>0&&this.cursor%Aa===0&&(this.checkpoints.some(n=>n.cursor===this.cursor)||this.saveCheckpoint())}getState(){const e=this.cursor>=0?this.result.events[this.cursor]??null:null,a=!this.result.compatible||this.result.events.length===0||this.cursor>=this.result.events.length-1;return{algorithm:this.algorithm,cursor:this.cursor,totalEvents:this.result.events.length,playing:this.playing,finished:a,compatible:this.result.compatible,incompatibilityReason:this.result.incompatibilityReason,closedSet:this.closedSet,openSet:this.openSet,scannedSet:this.scannedSet,jumpPointSet:this.jumpPointSet,prunedSet:this.prunedSet,forcedSet:this.forcedSet,activeCell:this.activeCell,activeFrom:this.activeFrom,showPath:this.showPath,path:this.result.path,jumpPath:this.result.jumpPath??[],liveG:this.liveG,liveH:this.liveH,liveF:this.liveF,expandedSoFar:this.expandedSoFar,scannedSoFar:this.scannedSoFar,narration:$a(this.algorithm,e),currentEvent:e,result:this.result}}emit(){const e=this.getState();for(const a of this.listeners)a(e)}}const re={dijkstra:{algorithm:"dijkstra",titleTr:"Dijkstra Sözde Kodu (Problem 2)",sourceRef:"Dijkstra (1959), s. 270 — Öncelik Kuyruklu Modern Biçim",lines:["1:  tüm düğümler için g[v] ← ∞, parent[v] ← null","2:  g[start] ← 0; OpenSet.ekle(start, öncelik = 0)","3:  ClosedSet ← ∅","4:  OpenSet boş değilken:","5:    u ← OpenSet.enKüçükÇıkar()  // en küçük g(u)","6:    eğer u == goal ise yolu geri izle ve döndür","7:    ClosedSet.ekle(u)","8:    u’nun her geçerli komşusu v için (v ∉ ClosedSet):","9:      adayG ← g[u] + maliyet(u, v)  // gevşetme kontrolü","10:     eğer adayG < g[v] ise g[v] ← adayG; parent[v] ← u; OpenSet.ekle(v, g[v])","11: döndür YOL_YOK"]},astar:{algorithm:"astar",titleTr:"A* Sözde Kodu",sourceRef:"Hart, Nilsson & Raphael (1968), s. 102 — Tutarlı h(n) ile",lines:["1:  tüm düğümler için g[v] ← ∞, parent[v] ← null","2:  g[start] ← 0; f[start] ← h(start); OpenSet.ekle(start, f[start])","3:  ClosedSet ← ∅","4:  OpenSet boş değilken:","5:    u ← OpenSet.enKüçükÇıkar()  // en küçük f(u) = g(u) + h(u)","6:    eğer u == goal ise yolu geri izle ve döndür","7:    ClosedSet.ekle(u)","8:    u’nun her geçerli komşusu v için (v ∉ ClosedSet):","9:      adayG ← g[u] + maliyet(u, v)","10:     eğer adayG < g[v] ise g[v] ← adayG; f[v] ← g[v] + h(v)","11:       parent[v] ← u; OpenSet.ekle(v, f[v])","12: döndür YOL_YOK"]},jps:{algorithm:"jps",titleTr:"Jump Point Search Sözde Kodu",sourceRef:"Harabor & Grastien (2011), Algoritma 1 & 2, s. 3",lines:["1:  tüm düğümler için g[v] ← ∞, parent[v] ← null","2:  g[start] ← 0; f[start] ← h(start); OpenSet.ekle(start, f[start])","3:  OpenSet boş değilken:","4:    x ← OpenSet.enKüçükÇıkar()  // en küçük f(x)","5:    eğer x == goal ise sıçrama yolunu genişlet ve döndür","6:    adaylar ← buda(x, parent[x])  // doğal + zorunlu komşular","7:    her d ∈ adaylar yönü için:","8:      n ← adım(x, d)  // ara hücreleri genişletmeden tara","9:      engel veya sınır ise çıkmaz (null) döndür","10:     n hedefse veya zorunlu komşusu varsa n sıçrama noktasıdır","11:     d çaprazsa yatay/dikey alt-sıçrama ara; bulunursa n döndür","12:     aksi halde d yönünde taramaya devam et","13:     jp bulunduysa: adayG ← g[x] + dist(x, jp); g, f güncelle","14:       OpenSet.ekle(jp, g[jp] + h(jp))","15: döndür YOL_YOK"]}};function ja(){return typeof document>"u"?"dark":document.documentElement.getAttribute("data-theme")==="light"?"light":"dark"}function le(t,e,a,i,r,l){if(l<=.5||i<6){t.fillRect(e,a,i,r);return}const n=Math.min(l,i/2,r/2);t.beginPath(),t.moveTo(e+n,a),t.lineTo(e+i-n,a),t.quadraticCurveTo(e+i,a,e+i,a+n),t.lineTo(e+i,a+r-n),t.quadraticCurveTo(e+i,a+r,e+i-n,a+r),t.lineTo(e+n,a+r),t.quadraticCurveTo(e,a+r,e,a+r-n),t.lineTo(e,a+n),t.quadraticCurveTo(e,a,e+n,a),t.closePath(),t.fill()}function Ea(t=!1){const e=[{color:"#16a34a",label:"Başlangıç"},{color:"#dc2626",label:"Hedef"},{color:"#334155",label:"Engel"},{color:"#3b82f6",label:"İncelenen"},{color:"#eab308",label:"Bekleyen"},{color:"#22c55e",label:"En İyi Yol"}],a=t?[{color:"rgba(56, 189, 248, 0.45)",label:"Taranan",border:"#38bdf8"},{color:"#f97316",label:"Sıçrama Noktası",shape:"diamond"},{color:"transparent",label:"Budanan (×)",border:"#94a3b8"}]:[];return`<div class="sim-legend" aria-label="Renk açıklaması">
    ${[...e,...a].map(i=>`<span class="sim-legend-item">
          <span class="sim-swatch ${"shape"in i&&i.shape==="diamond"?"diamond":""}"
            style="background:${i.color};${"border"in i&&i.border?`border:1.5px solid ${i.border};`:""}"></span>
          <span>${i.label}</span>
        </span>`).join("")}
  </div>`}class Ma{canvas;ctx;grid;visualState=null;options;cellSize=24;offsetX=0;offsetY=0;isPointerDown=!1;paintValue=null;lastPaintedKey="";resizeObserver=null;constructor(e,a,i){this.canvas=e;const r=e.getContext("2d");if(!r)throw new Error("Canvas 2D bağlamı oluşturulamadı.");this.ctx=r,this.grid=a,this.options={showCosts:!1,showJpsOverlays:!0,interactive:!0,editTool:"wall",...i},this.bindEvents(),this.setupResize(),this.render()}setGrid(e){this.grid=e,this.render()}setState(e){this.visualState=e,this.render()}updateOptions(e){this.options={...this.options,...e},this.render()}getCellSize(){return this.cellSize}setupResize(){typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.render()),this.resizeObserver.observe(this.canvas))}bindEvents(){this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp)}destroy(){this.canvas.removeEventListener("pointerdown",this.handlePointerDown),this.canvas.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),this.resizeObserver?.disconnect()}hitTest(e,a){const i=this.canvas.getBoundingClientRect();if(i.width<=0||i.height<=0)return null;const r=this.canvas.clientWidth/i.width,l=this.canvas.clientHeight/i.height,n=(e-i.left)*r-this.offsetX,u=(a-i.top)*l-this.offsetY,c=Math.floor(n/this.cellSize),d=Math.floor(u/this.cellSize);return this.grid.isInBounds(c,d)?{x:c,y:d}:null}handlePointerDown=e=>{const a=this.hitTest(e.clientX,e.clientY);if(!a||(this.options.onCellClick?.(a),!this.options.interactive))return;const i=this.options.editTool??"wall";if(i!=="inspect"){if(this.isPointerDown=!0,this.lastPaintedKey="",i==="start"){(a.x!==this.grid.goal.x||a.y!==this.grid.goal.y)&&(this.grid.setStart(a.x,a.y),this.options.onGridModified?.());return}if(i==="goal"){(a.x!==this.grid.start.x||a.y!==this.grid.start.y)&&(this.grid.setGoal(a.x,a.y),this.options.onGridModified?.());return}if(i==="weight"){const r=this.grid.getWeight(a.x,a.y);this.grid.setWalkable(a.x,a.y,!0),this.grid.setWeight(a.x,a.y,r>1?1:3),this.options.onGridModified?.();return}this.paintValue=!this.grid.isWalkable(a.x,a.y),this.applyWall(a)}};handlePointerMove=e=>{if(!this.isPointerDown||!this.options.interactive)return;const a=this.hitTest(e.clientX,e.clientY);if(!a)return;const i=this.options.editTool??"wall";i==="wall"?this.applyWall(a):i==="start"?(a.x!==this.grid.goal.x||a.y!==this.grid.goal.y)&&(this.grid.setStart(a.x,a.y),this.options.onGridModified?.()):i==="goal"&&(a.x!==this.grid.start.x||a.y!==this.grid.start.y)&&(this.grid.setGoal(a.x,a.y),this.options.onGridModified?.())};handlePointerUp=()=>{this.isPointerDown=!1,this.paintValue=null,this.lastPaintedKey=""};applyWall(e){const a=`${e.x},${e.y}`;a!==this.lastPaintedKey&&(this.lastPaintedKey=a,this.paintValue!==null&&(e.x===this.grid.start.x&&e.y===this.grid.start.y||e.x===this.grid.goal.x&&e.y===this.grid.goal.y||(this.grid.setWalkable(e.x,e.y,this.paintValue),this.options.onGridModified?.())))}render(){const e=Math.max(120,Math.floor(this.canvas.clientWidth||480)),a=Math.max(90,Math.floor(this.canvas.clientHeight||300)),i=this.canvas.getBoundingClientRect(),r=i.width>0?i.width/e:1,l=Math.min(2.5,(window.devicePixelRatio||1)*Math.max(1,r));(this.canvas.width!==Math.round(e*l)||this.canvas.height!==Math.round(a*l))&&(this.canvas.width=Math.round(e*l),this.canvas.height=Math.round(a*l));const n=this.ctx;n.setTransform(l,0,0,l,0,0);const u=ja(),c=u==="dark"?"#080e1a":"#f1f5f9",d=u==="dark"?"#10192b":"#ffffff",o="#334155";n.fillStyle=c,n.fillRect(0,0,e,a);const s=6,m=(e-s*2)/this.grid.width,k=(a-s*2)/this.grid.height;this.cellSize=Math.max(4,Math.floor(Math.min(m,k)));const p=this.cellSize*this.grid.width,b=this.cellSize*this.grid.height;this.offsetX=Math.floor((e-p)/2),this.offsetY=Math.floor((a-b)/2);const h=this.cellSize,y=this.offsetX,g=this.offsetY,v=h>=14?1.5:h>=8?1:0,C=h>=18?4:h>=11?2.5:0,S=this.visualState,f=S?.algorithm==="jps",x=Math.max(1,this.grid.width+this.grid.height);for(let z=0;z<this.grid.height;z++){const A=g+z*h;for(let $=0;$<this.grid.width;$++){const j=y+$*h,w=z*this.grid.width+$,E=j+v*.5,D=A+v*.5,M=h-v,B=h-v;if(!this.grid.isWalkable($,z)){n.fillStyle=o,le(n,E,D,M,B,C);continue}const L=this.grid.getWeight($,z);if(L>1?n.fillStyle=u==="dark"?"#3b2e1b":"#fef3c7":n.fillStyle=d,le(n,E,D,M,B,C),S&&f&&this.options.showJpsOverlays&&S.scannedSet.has(w)&&(n.fillStyle=u==="dark"?"rgba(56, 189, 248, 0.16)":"rgba(14, 165, 233, 0.16)",le(n,E,D,M,B,C),h>=10&&(n.fillStyle="rgba(56, 189, 248, 0.72)",n.beginPath(),n.arc(j+h/2,A+h/2,Math.max(1.5,h*.085),0,Math.PI*2),n.fill())),S&&S.closedSet.has(w)){const H=S.liveG.get(w)??0,I=Math.min(1,H/x),O=u==="dark"?.36+.36*(1-I*.5):.3+.32*(1-I*.5);n.fillStyle=`rgba(59, 130, 246, ${O.toFixed(2)})`,le(n,E,D,M,B,C)}else S&&S.openSet.has(w)&&(n.fillStyle=u==="dark"?"rgba(234, 179, 8, 0.62)":"rgba(234, 179, 8, 0.6)",le(n,E,D,M,B,C));L>1&&h>=16&&(n.fillStyle=u==="dark"?"#fbbf24":"#b45309",n.font=`700 ${Math.max(9,Math.floor(h*.3))}px system-ui, sans-serif`,n.textAlign="right",n.textBaseline="top",n.fillText(`×${L}`,j+h-3,A+3))}}if(S&&f&&this.options.showJpsOverlays){if(h>=10){for(const z of S.prunedSet){const A=this.grid.coordOf(z),$=y+A.x*h,j=g+A.y*h,w=Math.max(3,h*.3);n.strokeStyle="rgba(148, 163, 184, 0.78)",n.lineWidth=1.6,n.beginPath(),n.moveTo($+w,j+w),n.lineTo($+h-w,j+h-w),n.moveTo($+h-w,j+w),n.lineTo($+w,j+h-w),n.stroke()}for(const z of S.forcedSet){const A=this.grid.coordOf(z),$=y+A.x*h,j=g+A.y*h;n.save(),n.strokeStyle="#f97316",n.lineWidth=2,n.setLineDash([3,2]),n.strokeRect($+2.5,j+2.5,h-5,h-5),n.restore()}}for(const z of S.jumpPointSet){const A=this.grid.coordOf(z),$=y+A.x*h+h/2,j=g+A.y*h+h/2,w=Math.max(3.5,h*.32),E=this.options.highlightedJumpPoint&&this.options.highlightedJumpPoint.x===A.x&&this.options.highlightedJumpPoint.y===A.y;n.save(),n.shadowColor="rgba(249, 115, 22, 0.65)",n.shadowBlur=E?12:6,n.fillStyle=E?"#ffffff":"#f97316",n.strokeStyle=E?"#f97316":"#fff7ed",n.lineWidth=E?2.6:1.5,n.beginPath(),n.moveTo($,j-w),n.lineTo($+w,j),n.lineTo($,j+w),n.lineTo($-w,j),n.closePath(),n.fill(),n.stroke(),n.restore()}}if(S&&S.showPath&&S.path.length>0){for(const z of S.path)n.fillStyle="rgba(34, 197, 94, 0.28)",le(n,y+z.x*h+v*.5,g+z.y*h+v*.5,h-v,h-v,C);n.save(),n.shadowColor="rgba(34, 197, 94, 0.72)",n.shadowBlur=10,n.strokeStyle="#22c55e",n.lineWidth=Math.max(3,h*.24),n.lineCap="round",n.lineJoin="round",n.beginPath(),S.path.forEach((z,A)=>{const $=y+z.x*h+h/2,j=g+z.y*h+h/2;A===0?n.moveTo($,j):n.lineTo($,j)}),n.stroke(),n.restore()}if(S&&S.activeCell&&!S.finished){const z=S.activeCell;S.activeFrom&&(n.save(),n.strokeStyle=f?"#f97316":"#facc15",n.lineWidth=2.2,n.beginPath(),n.moveTo(y+S.activeFrom.x*h+h/2,g+S.activeFrom.y*h+h/2),n.lineTo(y+z.x*h+h/2,g+z.y*h+h/2),n.stroke(),n.restore()),n.strokeStyle="#ffffff",n.lineWidth=2,n.strokeRect(y+z.x*h+2,g+z.y*h+2,h-4,h-4)}if(this.drawEndpoint(n,this.grid.start,"#16a34a","S",y,g,h,v,C),this.drawEndpoint(n,this.grid.goal,"#dc2626","G",y,g,h,v,C),this.options.showCosts&&h>=34&&S){n.save();const z=Math.max(8.5,Math.floor(h*.21));n.font=`600 ${z}px ui-monospace, Consolas, monospace`,n.textAlign="center",n.textBaseline="middle";const A=S.algorithm!=="dijkstra",$=u==="dark"?"#f8fafc":"#0f172a";for(const[j,w]of S.liveG.entries()){const E=this.grid.coordOf(j);if(E.x===this.grid.start.x&&E.y===this.grid.start.y||E.x===this.grid.goal.x&&E.y===this.grid.goal.y)continue;const D=y+E.x*h+h/2,M=g+E.y*h+h/2;if(n.fillStyle=$,!A)n.fillText(`g:${w.toFixed(1)}`,D,M);else{const B=S.liveF.get(j)??w,L=S.liveH.get(j)??0;n.fillText(`f:${B.toFixed(1)}`,D,M-h*.22),n.fillText(`g:${w.toFixed(1)}`,D,M+h*.04),n.fillText(`h:${L.toFixed(1)}`,D,M+h*.28)}}n.restore()}S&&!S.compatible&&(n.fillStyle=u==="dark"?"rgba(8, 14, 26, 0.86)":"rgba(248, 250, 252, 0.9)",n.fillRect(0,0,e,a),n.fillStyle="#f97316",n.font="800 15px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("JPS BU HARİTA AYARI İLE UYUMSUZ",e/2,a/2-12),n.fillStyle=u==="dark"?"#e2e8f0":"#334155",n.font="500 12.5px system-ui, sans-serif",n.fillText("Yalnızca 8 yönlü, eşit maliyetli ızgaralarda çalışır.",e/2,a/2+12))}drawEndpoint(e,a,i,r,l,n,u,c,d){const o=l+a.x*u,s=n+a.y*u;e.save(),e.shadowColor=i,e.shadowBlur=8,e.fillStyle=i,le(e,o+c*.5,s+c*.5,u-c,u-c,d),e.restore(),u>=12&&(e.fillStyle="#ffffff",e.font=`800 ${Math.max(10,Math.floor(u*.5))}px system-ui, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText(r,o+u/2,s+u/2+.5))}}const Da={dijkstra:{name:"Dijkstra (1959)",badgeClass:"algo-badge-dijkstra"},astar:{name:"A* (1968)",badgeClass:"algo-badge-astar"},jps:{name:"Jump Point Search (2011)",badgeClass:"algo-badge-jps"}};class _{controller;renderer;root;config;editTool="wall";showCosts;showCodeDrawer=!1;showEditDrawer=!1;selectedJumpPoint=null;unsubscribe;constructor(e,a){this.root=e,this.config=a,this.showCosts=a.defaultShowCosts??!1,this.editTool=a.algorithm==="jps"?"inspect":"wall",this.controller=new Ca(a.algorithm,a.grid,a.heuristic),this.controller.setSpeed(a.speed??(a.algorithm==="jps"?18:28));const i=Da[a.algorithm],r=a.showNarration??!1,l=a.showPseudocode??!1,n=a.showEditTools??!0,u=a.algorithm==="jps",c=a.compact??!1;e.innerHTML=`
      <div class="sim-widget ${c?"sim-widget-compact":"sim-widget-stage"}">
        <div class="sim-header">
          <div class="sim-title-row">
            <span class="algo-badge ${i.badgeClass}">${a.titleTr??i.name}</span>
            <span class="sim-status-pill" data-role="status-pill">Hazır</span>
          </div>

          <div class="sim-metrics-inline" data-role="metrics"></div>

          <div class="sim-controls" data-role="controls">
            <button type="button" class="btn btn-primary btn-sm" data-act="play" title="Başlat / Duraklat">▶ Başlat</button>
            <button type="button" class="btn btn-sm" data-act="back" title="Önceki adım">◀</button>
            <button type="button" class="btn btn-sm" data-act="step" title="Tek adım ilerle">Adım ▶</button>
            <button type="button" class="btn btn-sm" data-act="end" title="Sonuca atla">⏭ Son</button>
            <button type="button" class="btn btn-sm" data-act="reset" title="Aramayı sıfırla">↺</button>
            <label class="sim-speed-label" title="Animasyon hızı">
              <input type="range" min="2" max="140" value="${this.controller.getSpeed()}" data-act="speed" />
            </label>
            ${n?'<button type="button" class="btn btn-sm" data-act="toggle-edit" title="Haritayı düzenle">✏️ Düzenle</button>':""}
            ${l?'<button type="button" class="btn btn-sm" data-act="toggle-code" title="Canlı sözde kodu göster/gizle">&lt;/&gt; Kod</button>':""}
          </div>
        </div>

        ${n?`<div class="sim-toolbar hidden" data-role="edit-toolbar">
                <div class="sim-tool-group" role="group" aria-label="Harita araçları">
                  <button type="button" class="btn btn-xs active" data-tool="wall">🧱 Engel Çiz</button>
                  <button type="button" class="btn btn-xs" data-tool="start">🟢 Başlangıç</button>
                  <button type="button" class="btn btn-xs" data-tool="goal">🔴 Hedef</button>
                  ${u?'<button type="button" class="btn btn-xs" data-tool="inspect">🔍 Sıçrama İncele</button>':""}
                </div>
                <div class="sim-tool-group">
                  ${a.showCostToggle?`<label class="sim-check"><input type="checkbox" data-act="toggle-costs" ${this.showCosts?"checked":""} /> Maliyetler (g/h/f)</label>`:""}
                  <button type="button" class="btn btn-xs" data-act="clear-walls">Engelleri Temizle</button>
                  ${a.onResetToDefault?'<button type="button" class="btn btn-xs" data-act="restore-default">Varsayılan Harita</button>':""}
                </div>
              </div>`:""}

        <div class="sim-body" data-role="sim-body">
          <div class="sim-canvas-col">
            <div class="sim-canvas-wrap">
              <canvas class="sim-canvas" data-role="canvas"></canvas>
            </div>

            ${r?`<div class="sim-subtitle-bar" data-role="narration">
                    <span class="narration-badge" data-role="narr-badge">Hazır</span>
                    <span class="sim-subtitle-text" data-role="narr-detail"></span>
                    <span class="narration-step" data-role="narr-step">0 / 0</span>
                  </div>`:""}

            ${u&&!c?`<div class="jp-toast hidden" data-role="jp-inspector">
                    <span class="jp-toast-tag">◆ Sıçrama Noktası</span>
                    <span data-role="jp-body"></span>
                  </div>`:""}

            ${Ea(u)}
          </div>

          ${l?`<div class="sim-code-drawer hidden" data-role="code-drawer">
                  <div class="pseudo-card" data-role="pseudo">
                    <div class="pseudo-title">${re[a.algorithm].titleTr}</div>
                    <div class="pseudo-lines">
                      ${re[a.algorithm].lines.map((o,s)=>`<div class="pseudo-line" data-line="${s+1}"><code>${Fe(o)}</code></div>`).join("")}
                    </div>
                  </div>
                </div>`:""}
        </div>
      </div>
    `;const d=e.querySelector('[data-role="canvas"]');this.renderer=new Ma(d,a.grid,{showCosts:this.showCosts,showJpsOverlays:u,interactive:n,editTool:this.editTool,onGridModified:()=>{this.selectedJumpPoint=null,this.renderer.updateOptions({highlightedJumpPoint:null}),this.controller.recompute(),this.config.onGridChange?.(this.controller.getGrid())},onCellClick:o=>{if(u){const s=this.controller.getJumpPointInfo(o.x,o.y);s&&(this.selectedJumpPoint=s,this.renderer.updateOptions({highlightedJumpPoint:o}),this.renderJumpInspector(s))}}}),u&&this.renderer.updateOptions({editTool:"inspect"}),this.bindControls(),this.unsubscribe=this.controller.subscribe(o=>this.handleStateUpdate(o))}bindControls(){const e=a=>this.root.querySelector(a);e('[data-act="play"]')?.addEventListener("click",()=>this.controller.togglePlay()),e('[data-act="step"]')?.addEventListener("click",()=>this.controller.stepForward()),e('[data-act="back"]')?.addEventListener("click",()=>this.controller.stepBackward()),e('[data-act="end"]')?.addEventListener("click",()=>this.controller.jumpToEnd()),e('[data-act="reset"]')?.addEventListener("click",()=>this.controller.reset()),e('[data-act="speed"]')?.addEventListener("input",a=>{const i=Number(a.target.value);this.controller.setSpeed(i)}),e('[data-act="toggle-code"]')?.addEventListener("click",a=>{this.showCodeDrawer=!this.showCodeDrawer,a.currentTarget.classList.toggle("active",this.showCodeDrawer),e('[data-role="code-drawer"]')?.classList.toggle("hidden",!this.showCodeDrawer),e('[data-role="sim-body"]')?.classList.toggle("sim-body-with-code",this.showCodeDrawer)}),e('[data-act="toggle-edit"]')?.addEventListener("click",a=>{if(this.showEditDrawer=!this.showEditDrawer,a.currentTarget.classList.toggle("active",this.showEditDrawer),e('[data-role="edit-toolbar"]')?.classList.toggle("hidden",!this.showEditDrawer),this.config.algorithm==="jps"){const i=this.showEditDrawer?"wall":"inspect";this.editTool=i,this.renderer.updateOptions({editTool:i}),this.root.querySelectorAll("[data-tool]").forEach(r=>{r.classList.toggle("active",r.dataset.tool===i)})}}),e('[data-act="toggle-costs"]')?.addEventListener("change",a=>{this.showCosts=a.target.checked,this.renderer.updateOptions({showCosts:this.showCosts})}),e('[data-act="clear-walls"]')?.addEventListener("click",()=>{this.controller.getGrid().clearObstacles(),this.selectedJumpPoint=null,this.renderer.updateOptions({highlightedJumpPoint:null}),this.controller.recompute(),this.config.onGridChange?.(this.controller.getGrid())}),e('[data-act="restore-default"]')?.addEventListener("click",()=>{if(!this.config.onResetToDefault)return;const a=this.config.onResetToDefault();this.setGrid(a),this.config.onGridChange?.(a)}),this.root.querySelectorAll("[data-tool]").forEach(a=>{a.addEventListener("click",()=>{const i=a.dataset.tool;this.editTool=i,this.renderer.updateOptions({editTool:i}),this.root.querySelectorAll("[data-tool]").forEach(r=>{r.classList.toggle("active",r===a)})})})}setGrid(e){this.selectedJumpPoint=null,this.renderer.updateOptions({highlightedJumpPoint:null}),this.renderer.setGrid(e),this.controller.recompute(e)}setHeuristic(e){this.controller.setHeuristic(e)}renderJumpInspector(e){const a=this.root.querySelector('[data-role="jp-inspector"]'),i=this.root.querySelector('[data-role="jp-body"]');if(!a||!i)return;if(!e){a.classList.add("hidden");return}const r=e.reason==="goal"?"Hedef Düğüm":e.reason==="forced"?"Zorunlu Komşu":"Çapraz Alt-Sıçrama";i.innerHTML=`<strong>(${e.x}, ${e.y}) · ${r}:</strong> ${Fe(e.explanationTr)}`,a.classList.remove("hidden")}handleStateUpdate(e){this.renderer.setState(e);const a=this.root.querySelector('[data-act="play"]');a&&(a.textContent=e.playing?"⏸ Duraklat":e.cursor>=0&&!e.finished?"▶ Devam":"▶ Başlat");const i=this.root.querySelector('[data-role="status-pill"]');i&&(e.compatible?e.playing?(i.textContent="Çalışıyor",i.className="sim-status-pill pill-run"):e.showPath?(i.textContent="Yol Bulundu",i.className="sim-status-pill pill-ok"):e.finished&&!e.result.found&&e.cursor>=0?(i.textContent="Yol Yok",i.className="sim-status-pill pill-err"):(i.textContent="Hazır",i.className="sim-status-pill"):(i.textContent="Uyumsuz",i.className="sim-status-pill pill-warn"));const r=this.root.querySelector('[data-role="metrics"]');if(r){const d=e.result,o=d.compatible?e.showPath?d.pathCost.toFixed(2):e.finished&&!d.found?"Yok":"…":"—",s=d.compatible?se(d.elapsedMs):"—",m=e.cursor<0?0:e.expandedSoFar,k=e.cursor<0?0:e.scannedSoFar;r.innerHTML=`
        <span class="stat-pill"><span>Genişletilen</span><strong>${m}</strong></span>
        <span class="stat-pill"><span>${e.algorithm==="jps"?"Taranan":"Kontrol"}</span><strong>${k}</strong></span>
        <span class="stat-pill"><span>Maliyet</span><strong>${o}</strong></span>
        <span class="stat-pill" title="Animasyonsuz saf algoritma süresi"><span>Süre</span><strong>${s}</strong></span>
      `}const l=this.root.querySelector('[data-role="narr-badge"]'),n=this.root.querySelector('[data-role="narr-step"]'),u=this.root.querySelector('[data-role="narr-detail"]');l&&u&&n&&(l.textContent=e.narration.badgeTr,n.textContent=`${Math.max(0,e.cursor+1)} / ${e.totalEvents}`,u.textContent=`${e.narration.headlineTr} — ${e.narration.detailTr}`),e.currentEvent?.type==="jump_point_found"&&e.currentEvent.jumpInfo?this.renderJumpInspector(e.currentEvent.jumpInfo):!this.selectedJumpPoint&&e.cursor<0&&this.renderJumpInspector(null);const c=this.root.querySelector('[data-role="pseudo"]');if(c){const d=e.narration.pseudocodeLine;c.querySelectorAll(".pseudo-line").forEach(o=>{o.classList.toggle("active",Number(o.dataset.line)===d)})}}destroy(){this.unsubscribe(),this.controller.destroy(),this.renderer.destroy()}}function Fe(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function He(t,e,a,i){const r=`
    <div class="drawer-section">
      <h4>Künye</h4>
      <p><strong>${a.authors} (${a.year}).</strong> <em>${a.originalTitle}</em>. ${a.venue}, ${a.pages}.<br />
      <em>${a.turkishTitle}</em></p>
      <p>DOI: <code>${a.doi}</code></p>
    </div>
    <div class="drawer-section">
      <h4>Makalenin Amacı</h4>
      <p>${a.purposeTr}</p>
    </div>
    <div class="drawer-section">
      <h4>Önerilen Algoritmik Yaklaşım</h4>
      <p>${a.approachTr}</p>
    </div>
    <div class="drawer-section">
      <h4>Temel Bilimsel Katkısı</h4>
      <p>${a.contributionTr}</p>
    </div>
    <div class="drawer-section">
      <h4>Sonuçları</h4>
      <p>${a.resultsTr}</p>
    </div>
    <div class="drawer-section">
      <h4>Sınırlılıkları</h4>
      <p>${a.limitationsTr}</p>
    </div>
    <div class="drawer-section">
      <h4>Doğrulanmış Makale Referansları</h4>
      <ul class="ref-list">${a.keyCitationsTr.map(l=>`<li>${l}</li>`).join("")}</ul>
    </div>
  `;return e.setHeaderAction('<button type="button" class="btn btn-ghost btn-sm">+ Makale Detayları</button>',()=>e.openDetail(`${a.shortCitation} — Akademik Künye ve Detaylar`,r)),t.innerHTML=`
    <div class="keynote-paper-layout">
      <div class="kp-cover-col">
        <a href="${a.officialUrl}" target="_blank" rel="noopener noreferrer" class="kp-pdf-frame" title="Resmî yayın sayfasını aç (${a.officialPublisher})">
          <img src="${a.previewImage}" alt="${a.originalTitle} ilk sayfa önizlemesi" class="kp-pdf-img" />
          <span class="kp-pdf-pill" style="background:${a.accentColor}">🔗 ${a.officialPublisher}’da Aç</span>
        </a>
        <div class="kp-links-row">
          <a href="${a.doiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">DOI: <code>${a.doi}</code></a>
        </div>
      </div>

      <div class="kp-content-col">
        <div class="kp-year-row">
          <span class="kp-year-pill" style="color:${a.accentColor}; border-color:${a.accentColor}44; background:${a.accentColor}16">${a.year}</span>
          <span class="kp-venue">${a.venue}, ${a.pages}</span>
        </div>

        <h3 class="kp-en-title">${a.originalTitle}</h3>
        <div class="kp-tr-title">${a.turkishTitle} — <strong>${a.authors}</strong></div>

        <div class="kp-hero-slot">
          ${i.heroHtml}
        </div>

        <ul class="kp-bullets">
          ${i.bullets.map(l=>`
            <li>
              <span class="kp-bullet-dot" style="background:${a.accentColor}"></span>
              <div><strong>${l.label}:</strong> ${l.text}</div>
            </li>`).join("")}
        </ul>
      </div>
    </div>
  `,()=>{}}const Pa=[{number:6,chapterIndex:2,chapterTitle:"Bölüm 2 — Dijkstra",title:"1959: İlk Akademik Makale",accent:"dijkstra",mount(t,e){return He(t,e,ae.dijkstra,{heroHtml:`
          <div class="kn-problem-duo">
            <div class="kn-prob-box muted">
              <span>Problem 1 · s. 269</span>
              <strong>Minimum Kapsayan Ağaç</strong>
            </div>
            <div class="kn-prob-box focus-dijkstra">
              <span>Problem 2 · s. 270 (Odak)</span>
              <strong>P → Q En Düşük Maliyetli Yol</strong>
            </div>
          </div>
        `,bullets:[{label:"Temel Soru",text:"Başlangıçtan hedefe giden en ucuz yolu şansa bırakmadan kesin nasıl buluruz?"},{label:"Basit Fikir",text:"Suya atılan taşın dalgası gibi: önce en yakın yerleri kesinleştir, sonra uzağa açıl (s. 270)."},{label:"Katkısı",text:"Negatif yol ücreti olmadığı sürece her haritada kesin en ucuz yolu garanti eder."}]})}},{number:7,chapterIndex:2,chapterTitle:"Bölüm 2 — Dijkstra",title:"Dijkstra’nın Temel Düşüncesi",accent:"dijkstra",mount(t){const e=da(),a=oa(e);let i=0,r=null;t.innerHTML=`
        <div class="kn-split kn-split-62-38">
          <div class="kn-visual-stage">
            <div class="kn-visual-bar">
              <div class="inline-btn-group">
                <button type="button" class="btn btn-primary btn-sm" data-act="play">▶ Oynat</button>
                <button type="button" class="btn btn-sm" data-act="prev">◀</button>
                <button type="button" class="btn btn-sm" data-act="next">Sonraki ▶</button>
                <button type="button" class="btn btn-sm" data-act="reset">↺</button>
              </div>
              <span class="kn-step-pill" data-role="step-counter"></span>
            </div>
            <div data-role="graph-box" class="kn-svg-grow"></div>
            <div class="sim-subtitle-bar">
              <span class="narration-badge" data-role="step-title"></span>
              <span class="sim-subtitle-text" data-role="step-desc"></span>
            </div>
          </div>

          <div class="kn-col kn-center-v">
            <div class="kn-glass-panel">
              <div class="kn-panel-kicker">Canlı Maliyet Tablosu</div>
              <table class="academic-table" data-role="cost-table">
                <thead>
                  <tr>
                    <th>Düğüm</th>
                    <th>Küme</th>
                    <th>g(v)</th>
                    <th>Önceki</th>
                  </tr>
                </thead>
                <tbody data-role="table-body"></tbody>
              </table>
            </div>

            <div class="kn-mini-steps">
              <span><strong>1.</strong> Başlangıç = 0, bilinmeyen yerler = ∞</span>
              <span><strong>2.</strong> En ucuz noktaya git ve mesafesini kesinleştir</span>
              <span><strong>3.</strong> Daha ucuz kestirme bulursan eski sayıyı güncelle (relax)</span>
            </div>
          </div>
        </div>
      `;const l=t.querySelector('[data-role="graph-box"]'),n=t.querySelector('[data-role="table-body"]'),u=t.querySelector('[data-role="step-title"]'),c=t.querySelector('[data-role="step-counter"]'),d=t.querySelector('[data-role="step-desc"]'),o=t.querySelector('[data-act="play"]'),s=()=>{r!==null&&(window.clearInterval(r),r=null,o.textContent="▶ Oynat")},m=()=>{const k=a[i];Me(l,e,{dijkstraStep:k}),u.textContent=k.titleTr,c.textContent=`Adım ${i+1} / ${a.length}`,d.textContent=k.explanationTr;const p=new Set(k.settled),b=new Set(k.frontier);n.innerHTML=e.nodes.map(h=>{const y=k.distances[h.id],g=Number.isFinite(y)?String(y):"∞",v=k.predecessors[h.id]??"—",C=p.has(h.id)?'<span class="set-pill set-a">A · Kesin</span>':b.has(h.id)?'<span class="set-pill set-b">B · Sınır</span>':'<span class="set-pill set-c">C</span>';return`<tr class="${k.activeNodeId===h.id?"row-active":""}">
              <td><strong>${h.id}</strong></td>
              <td>${C}</td>
              <td><code>${g}</code></td>
              <td><code>${v}</code></td>
            </tr>`}).join("")};return o.addEventListener("click",()=>{if(r!==null){s();return}i>=a.length-1&&(i=0),o.textContent="⏸ Duraklat",r=window.setInterval(()=>{i<a.length-1?(i++,m()):s()},1250)}),t.querySelector('[data-act="prev"]')?.addEventListener("click",()=>{s(),i>0&&(i--,m())}),t.querySelector('[data-act="next"]')?.addEventListener("click",()=>{s(),i<a.length-1&&(i++,m())}),t.querySelector('[data-act="reset"]')?.addEventListener("click",()=>{s(),i=0,m()}),m(),()=>s()}},{number:8,chapterIndex:2,chapterTitle:"Bölüm 2 — Dijkstra",title:"Dijkstra Canlı Uygulaması",accent:"dijkstra",mount(t,e){let a=!1;const i=()=>a?Ze():Y("teaching");t.innerHTML='<div class="sim-host" data-role="sim-host"></div>';const r=t.querySelector('[data-role="sim-host"]'),l=new _(r,{algorithm:"dijkstra",grid:i(),showNarration:!0,showPseudocode:!0,showEditTools:!0,showCostToggle:!0,defaultShowCosts:!1,speed:36,onResetToDefault:()=>i()});return e.setHeaderAction('<button type="button" class="btn btn-ghost btn-sm" data-act="toggle-size">🔍 Maliyetli Küçük Harita</button>',()=>{a=!a;const n=document.querySelector('[data-act="toggle-size"]');n&&(n.textContent=a?"🗺 Standart Harita":"🔍 Maliyetli Küçük Harita"),l.setGrid(i()),l.renderer.updateOptions({showCosts:a})}),()=>l.destroy()}},{number:9,chapterIndex:2,chapterTitle:"Bölüm 2 — Dijkstra",title:"Dijkstra: Güçlü Yönler ve Sınır",accent:"dijkstra",mount(t){return t.innerHTML=`
        <div class="kn-centered-stack">
          <div class="kn-duo-eval">
            <div class="kn-eval-col good">
              <div class="kn-eval-tag">✓ Neyi İyi Yapıyor?</div>
              <ul>
                <li>Negatif kenar yoksa <strong>en ucuz yolu %100 kesin bulur</strong></li>
                <li>Hedefin nerede olduğunu bilmesine gerek yoktur</li>
                <li>Harita, şehir yolu, internet ağı gibi tüm graflarda çalışır</li>
              </ul>
            </div>

            <div class="kn-eval-col limit">
              <div class="kn-eval-tag">△ Neyi Eksik Yapıyor?</div>
              <ul>
                <li><strong>Pusulası yoktur:</strong> hedef sağdayken sola da eşit şekilde bakar</li>
                <li>Büyük haritalarda gereksiz yere çok fazla noktayı dener</li>
                <li>Negatif maliyetli kenarlarda doğru çalışmaz</li>
              </ul>
            </div>
          </div>

          <div class="kn-bridge-quote bridge-astar">
            <span>Sıradaki Adım · 1968</span>
            <p>“Hedefin hangi yönde olduğunu bilseydik arama daha verimli olabilir miydi?”</p>
          </div>
        </div>
      `,()=>{}}}],Ba=[{number:10,chapterIndex:3,chapterTitle:"Bölüm 3 — A*",title:"1968: İkinci Akademik Makale",accent:"astar",mount(t,e){return He(t,e,ae.astar,{heroHtml:`
          <div class="kn-equation-hero">
            <div class="kn-eq-chip">Matematiksel Arama</div>
            <span class="kn-eq-op">+</span>
            <div class="kn-eq-chip">Sezgisel Alan Bilgisi</div>
            <span class="kn-eq-op">=</span>
            <div class="kn-eq-chip accent-astar">A* (Optimal &amp; Odaklı)</div>
          </div>
        `,bullets:[{label:"Büyük Fikir",text:"Dijkstra’ya hedefi gösteren bir “pusula” (sezgisel tahmin) ekler (s. 100–101)."},{label:"Altın Kural",text:"Tahmin gerçek mesafeyi abartmadıkça (kuş uçuşu gibi) en ucuz yol garantisi bozulmaz (Teorem 1)."},{label:"Sonuç",text:"Hem en kısa yolu korur hem de hedefe ters yönleri boşuna aramaz (Teorem 2–3)."}]})}},{number:11,chapterIndex:3,chapterTitle:"Bölüm 3 — A*",title:"Heuristic (Sezgisel Tahmin) Nedir?",accent:"astar",mount(t){let i={x:2,y:6};const r={x:10,y:1};t.innerHTML=`
        <div class="kn-split kn-split-58-42">
          <div class="kn-visual-stage">
            <div class="kn-visual-bar">
              <span class="kn-visual-label">Hedefe uzaklığı ölçmek için bir hücreye tıklayın</span>
              <span class="kn-step-pill">Kara yolu ≥ Kuş uçuşu (s. 101)</span>
            </div>
            <div data-role="heur-svg" class="kn-svg-grow"></div>
          </div>

          <div class="kn-col kn-center-v" data-role="heur-cards"></div>
        </div>
      `;const l=t.querySelector('[data-role="heur-svg"]'),n=t.querySelector('[data-role="heur-cards"]'),u=()=>{const d=f=>f*46+6+23,o=f=>f*46+6+23,s=Math.abs(r.x-i.x),m=Math.abs(r.y-i.y),k=Math.min(s,m),p=Math.sign(r.x-i.x),b=Math.sign(r.y-i.y),h=i.x+p*k,y=i.y+b*k,g=oe("manhattan",i.x,i.y,r.x,r.y),v=oe("euclidean",i.x,i.y,r.x,r.y),C=oe("octile",i.x,i.y,r.x,r.y);let S="";for(let f=0;f<8;f++)for(let x=0;x<12;x++){const z=x===i.x&&f===i.y,A=x===r.x&&f===r.y,$=z?"#9333ea":A?"#dc2626":"var(--surface-cell)";S+=`<rect class="heur-cell" data-x="${x}" data-y="${f}" x="${x*46+8}" y="${f*46+8}" width="42" height="42" rx="6" fill="${$}" style="cursor:pointer;" />`,z&&(S+=`<text x="${d(x)}" y="${o(f)+1}" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="16" font-weight="800" pointer-events="none">n</text>`),A&&(S+=`<text x="${d(x)}" y="${o(f)+1}" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="16" font-weight="800" pointer-events="none">G</text>`)}l.innerHTML=`
          <svg viewBox="0 0 566 382" class="heur-svg">
            ${S}
            <polyline points="${d(i.x)},${o(i.y)} ${d(r.x)},${o(i.y)} ${d(r.x)},${o(r.y)}"
              fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-dasharray="7 5" pointer-events="none" />
            <polyline points="${d(i.x)},${o(i.y)} ${d(h)},${o(y)} ${d(r.x)},${o(r.y)}"
              fill="none" stroke="#22c55e" stroke-width="4" pointer-events="none" />
            <line x1="${d(i.x)}" y1="${o(i.y)}" x2="${d(r.x)}" y2="${o(r.y)}"
              stroke="#38bdf8" stroke-width="3.5" pointer-events="none" />
          </svg>
        `,l.querySelectorAll(".heur-cell").forEach(f=>{f.addEventListener("click",()=>{const x=Number(f.dataset.x),z=Number(f.dataset.y);(x!==r.x||z!==r.y)&&(i={x,y:z},u())})}),n.innerHTML=`
          <div class="kn-heur-row" style="border-left:4px solid #f59e0b">
            <div class="kn-hr-top"><strong>Manhattan</strong><span class="kn-big-num" style="color:#f59e0b">${g.toFixed(2)}</span></div>
            <div class="kn-hr-sub">4 yönlü hareket için uygun · <code>|Δx| + |Δy|</code></div>
          </div>
          <div class="kn-heur-row" style="border-left:4px solid #38bdf8">
            <div class="kn-hr-top"><strong>Öklid (Kuş Uçuşu)</strong><span class="kn-big-num" style="color:#38bdf8">${v.toFixed(2)}</span></div>
            <div class="kn-hr-sub">Gerçek mesafenin güvenli alt sınırı · <code>√(Δx²+Δy²)</code></div>
          </div>
          <div class="kn-heur-row" style="border-left:4px solid #22c55e">
            <div class="kn-hr-top"><strong>Octile (8-Yön Tercihi)</strong><span class="kn-big-num" style="color:#22c55e">${C.toFixed(2)}</span></div>
            <div class="kn-hr-sub">8 yönlü (1 ve √2) için en keskin tutarlı tahmin</div>
          </div>
        `};return u(),()=>{}}},{number:12,chapterIndex:3,chapterTitle:"Bölüm 3 — A*",title:"A* Formülü",accent:"astar",mount(t,e){let a=4,i=6;const r=[{id:"A",label:"Aday A (Düzenlenebilir)",g:4,h:6},{id:"B",label:"Aday B (Hedefe yakın)",g:7,h:2},{id:"C",label:"Aday C (Ters yönde)",g:2,h:10}];e.setHeaderAction('<button type="button" class="btn btn-ghost btn-sm">+ 1968 Notasyon Notu</button>',()=>e.openDetail("Orijinal 1968 Makalesindeki Notasyon",`<div class="drawer-section">
              <p>Hart, Nilsson ve Raphael (1968, Denklem 2, s. 102) gerçek değerlerle algoritma tahminlerini ayırmak için <code>f̂(n) = ĝ(n) + ĥ(n)</code> gösterimini kullanır. Modern literatürde kısaca <code>f(n) = g(n) + h(n)</code> yazılır.</p>
            </div>`)),t.innerHTML=`
        <div class="kn-formula-layout">
          <div class="kn-hero-formula">
            <div class="giant-formula">
              <span class="f-sym">f(n)</span> = <span class="g-sym">g(n)</span> + <span class="h-sym">h(n)</span>
            </div>
            <div class="kn-f-defs">
              <span><strong class="g-sym">g(n)</strong> Şimdiye kadar geldiğin yol</span>
              <span><strong class="h-sym">h(n)</strong> Hedefe kalan tahmin (pusula)</span>
              <span><strong class="f-sym">f(n)</strong> Bu yolun tahmini toplam bedeli</span>
            </div>
          </div>

          <div class="kn-split">
            <div class="kn-glass-panel kn-center-v">
              <div class="kn-panel-kicker">Canlı Hesaplama · Aday A</div>
              <div class="slider-calc">
                <label>
                  <span><strong class="g-sym">g(A)</strong> Bilinen</span>
                  <input type="range" min="0" max="15" value="4" data-slider="g" />
                  <code data-out="g">4</code>
                </label>
                <label>
                  <span><strong class="h-sym">h(A)</strong> Tahmini</span>
                  <input type="range" min="0" max="15" value="6" data-slider="h" />
                  <code data-out="h">6</code>
                </label>
              </div>
              <div class="calc-result-banner" data-role="calc-banner"></div>
            </div>

            <div class="kn-glass-panel">
              <div class="kn-panel-kicker">A* En Küçük f(n) Değerini Seçer</div>
              <div class="candidate-cards" data-role="candidates"></div>
            </div>
          </div>
        </div>
      `;const l=t.querySelector('[data-slider="g"]'),n=t.querySelector('[data-slider="h"]'),u=t.querySelector('[data-out="g"]'),c=t.querySelector('[data-out="h"]'),d=t.querySelector('[data-role="calc-banner"]'),o=t.querySelector('[data-role="candidates"]'),s=()=>{r[0].g=a,r[0].h=i,u.textContent=String(a),c.textContent=String(i),d.innerHTML=`<span class="g-sym">${a}</span> + <span class="h-sym">${i}</span> = <strong class="f-sym">${a+i}</strong>`;let m=0,k=1/0,p=1/0;r.forEach((b,h)=>{const y=b.g+b.h;(y<k||y===k&&b.h<p)&&(k=y,p=b.h,m=h)}),o.innerHTML=r.map((b,h)=>{const y=b.g+b.h,g=h===m,v=Math.min(100,b.g/24*100),C=Math.min(100-v,b.h/24*100);return`
              <div class="cand-card ${g?"cand-winner":""}">
                <div class="cand-head">
                  <strong>${b.label}</strong>
                  ${g?'<span class="winner-badge">Seçilir</span>':`<code>f = ${y}</code>`}
                </div>
                <div class="cand-bar">
                  <div class="cand-bar-g" style="width:${v}%">g=${b.g}</div>
                  <div class="cand-bar-h" style="width:${C}%">h=${b.h}</div>
                </div>
              </div>`}).join("")};return l.addEventListener("input",()=>{a=Number(l.value),s()}),n.addEventListener("input",()=>{i=Number(n.value),s()}),s(),()=>{}}},{number:13,chapterIndex:3,chapterTitle:"Bölüm 3 — A*",title:"A* Canlı Uygulaması",accent:"astar",mount(t,e){let a=!1;const i=()=>a?Ze():Y("teaching");t.innerHTML='<div class="sim-host" data-role="sim-host"></div>';const r=t.querySelector('[data-role="sim-host"]'),l=new _(r,{algorithm:"astar",grid:i(),heuristic:"octile",showNarration:!0,showPseudocode:!0,showEditTools:!0,showCostToggle:!0,defaultShowCosts:!1,speed:30,onResetToDefault:()=>i()});return e.setHeaderAction('<button type="button" class="btn btn-ghost btn-sm" data-act="toggle-size-a">🔍 g, h, f Küçük Harita</button>',()=>{a=!a;const n=document.querySelector('[data-act="toggle-size-a"]');n&&(n.textContent=a?"🗺 Standart Harita":"🔍 g, h, f Küçük Harita"),l.setGrid(i()),l.renderer.updateOptions({showCosts:a})}),()=>l.destroy()}},{number:14,chapterIndex:3,chapterTitle:"Bölüm 3 — A*",title:"Dijkstra ve A* İlişkisi",accent:"astar",mount(t){const e=Y("teaching",{width:22,height:13});let a="octile";t.innerHTML=`
        <div class="compare-slide">
          <div class="sync-toolbar">
            <div class="inline-btn-group">
              <button type="button" class="btn btn-primary btn-sm" data-act="both-play">▶ İkisini Başlat</button>
              <button type="button" class="btn btn-sm" data-act="both-end">⏭ Son</button>
              <button type="button" class="btn btn-sm" data-act="both-reset">↺ Sıfırla</button>
            </div>
            <label class="toggle-chip" title="Hart, Nilsson & Raphael (1968), s. 106">
              <input type="checkbox" data-act="zero-h" />
              <span><strong>Pusulayı kapat: h(n) = 0</strong> → A* birebir Dijkstra olur</span>
            </label>
          </div>

          <div class="dual-sim-grid">
            <div data-role="sim-dijkstra"></div>
            <div data-role="sim-astar"></div>
          </div>

          <div class="kn-bottom-takeaway">
            <strong>Kısaca:</strong> A* aslında <strong>pusulalı Dijkstra</strong>’dır. Pusulayı kapatırsan (<code>h = 0</code>) ikisi birebir aynı adımları atar. Tahmin gerçek mesafeyi aşmadıkça en kısa yol daima korunur.
          </div>
        </div>
      `;const i=new _(t.querySelector('[data-role="sim-dijkstra"]'),{algorithm:"dijkstra",grid:e.clone(),titleTr:"Dijkstra (h = 0)",showEditTools:!1,compact:!0,speed:48}),r=new _(t.querySelector('[data-role="sim-astar"]'),{algorithm:"astar",grid:e.clone(),heuristic:a,titleTr:"A* (Octile)",showEditTools:!1,compact:!0,speed:48});return t.querySelector('[data-act="both-play"]')?.addEventListener("click",()=>{i.controller.play(),r.controller.play()}),t.querySelector('[data-act="both-end"]')?.addEventListener("click",()=>{i.controller.jumpToEnd(),r.controller.jumpToEnd()}),t.querySelector('[data-act="both-reset"]')?.addEventListener("click",()=>{i.controller.reset(),r.controller.reset()}),t.querySelector('[data-act="zero-h"]')?.addEventListener("change",l=>{const n=l.target.checked;a=n?"zero":"octile";const u=t.querySelector('[data-role="sim-astar"] .algo-badge');u&&(u.textContent=n?"A* (h = 0 · Özdeş)":"A* (Octile)"),r.setHeuristic(a),i.controller.reset(),r.controller.reset()}),()=>{i.destroy(),r.destroy()}}}];function La(){const e=(a,i,r,l,n,u)=>{const d=[[0,0,"1"],[1,0,"2"],[2,0,"3"],[0,1,"4"],[1,1,"x"],[2,1,"5"],[0,2,"6"],[1,2,"7"],[2,2,"8"]].map(([S,f,x])=>{const z=a+S*38,A=i+f*38,$=n[x]??"grey";let j="#64748b44",w="var(--text-muted)",E="var(--border-subtle)",D=1.2;return $==="obstacle"?(j="#1e293b",w="#64748b",E="#475569"):$==="current"?(j="rgba(59, 130, 246, 0.25)",w="#60a5fa",E="#3b82f6",D=2):$==="natural"?(j="rgba(34, 197, 94, 0.22)",w="#22c55e",E="#22c55e",D=1.8):$==="forced"?(j="rgba(249, 115, 22, 0.28)",w="#f97316",E="#f97316",D=2.2):$==="parent"&&(j="rgba(148, 163, 184, 0.25)",w="var(--text-primary)"),`
          <rect x="${z}" y="${A}" width="38" height="38" fill="${j}" stroke="${E}" stroke-width="${D}" rx="4" />
          ${$!=="obstacle"?`<text x="${z+38/2}" y="${A+38/2+1}" text-anchor="middle" dominant-baseline="middle"
                  fill="${w}" font-size="13" font-weight="800">${x}</text>`:`<text x="${z+38/2}" y="${A+38/2+1}" text-anchor="middle" dominant-baseline="middle"
                  fill="#94a3b8" font-size="10" font-weight="700">ENGEL</text>`}`}).join(""),o=a+u[0]*38+38/2,s=i+u[1]*38+38/2,m=a+38+38/2,k=i+38+38/2,p=m-o,b=k-s,h=Math.hypot(p,b)||1,y=o+p/h*11,g=s+b/h*11,v=m-p/h*13,C=k-b/h*13;return`
      <g>
        ${d}
        <line x1="${y}" y1="${g}" x2="${v}" y2="${C}" stroke="#facc15" stroke-width="2.5" marker-end="url(#jpsArrow)" />
        <text x="${a+57}" y="${i+114+17}" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">${r}</text>
        <text x="${a+57}" y="${i+114+32}" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5">${l}</text>
      </g>`};return`
  <svg viewBox="0 0 600 170" class="jps-diagram-svg" role="img" aria-label="Harabor ve Grastien 2011 Şekil 2 budama kuralları">
    <defs>
      <marker id="jpsArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#facc15" />
      </marker>
    </defs>
    ${e(14,10,"(a) Düz — Doğal","Yalnızca 5 kalır",{x:"current",4:"parent",5:"natural"},[0,1])}
    ${e(162,10,"(b) Düz — Zorunlu","2 engel → 3 zorunlu",{x:"current",4:"parent",2:"obstacle",5:"natural",3:"forced"},[0,1])}
    ${e(310,10,"(c) Çapraz — Doğal","2, 3 ve 5 kalır",{x:"current",6:"parent",2:"natural",3:"natural",5:"natural"},[0,2])}
    ${e(458,10,"(d) Çapraz — Zorunlu","4 engel → 1 zorunlu",{x:"current",6:"parent",4:"obstacle",2:"natural",3:"natural",5:"natural",1:"forced"},[0,2])}
  </svg>`}function Ha(){const e=(E,D,M,B,L,H,I)=>{const O=new Set(L.map(([N,P])=>`${N},${P}`));let G="";for(let N=0;N<B;N++)for(let P=0;P<M;P++){const J=E+P*28,ne=D+N*28,Z=O.has(`${P},${N}`);G+=`<rect x="${J}" y="${ne}" width="28" height="28"
          fill="${Z?"#1e293b":"var(--surface-elevated)"}"
          stroke="var(--border-subtle)" stroke-width="1" />`}return`
      <g>
        ${G}
        ${I}
        <text x="${E+M*28/2}" y="${D+B*28+18}" text-anchor="middle"
          fill="var(--text-primary)" font-size="11.5" font-weight="700">${H}</text>
      </g>`},a=(E,D,M,B)=>[E+M*28+14,D+B*28+14],[l,n]=a(16,10,0,2),[u,c]=a(16,10,1,2),[d,o]=a(16,10,5,2),[s,m]=a(16,10,6,1),k=`
    <rect x="72" y="66" width="84" height="28" fill="rgba(56,189,248,0.18)" />
    <line x1="${l}" y1="${n}" x2="${u}" y2="${c}" stroke="#94a3b8" stroke-width="2" />
    <line x1="${u}" y1="${c}" x2="${d-10}" y2="${o}" stroke="#f97316" stroke-width="2.5" marker-end="url(#jpsOrangeArrow)" />
    <line x1="${d}" y1="${o}" x2="${s-7}" y2="${m+7}" stroke="#22c55e" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#jpsGreenArrow)" />
    <circle cx="${u}" cy="${c}" r="6" fill="#3b82f6" />
    <polygon points="${d},${o-9} ${d+9},${o} ${d},${o+9} ${d-9},${o}" fill="#f97316" stroke="#fff" stroke-width="1.5" />
    <circle cx="${s}" cy="${m}" r="6" fill="#22c55e" />
    <text x="${l}" y="${n-11}" text-anchor="middle" fill="var(--text-secondary)" font-size="10" font-weight="700">p(x)</text>
    <text x="${u}" y="${c-11}" text-anchor="middle" fill="#60a5fa" font-size="11" font-weight="800">x</text>
    <text x="${d}" y="${o+20}" text-anchor="middle" fill="#f97316" font-size="11" font-weight="800">y (JP)</text>
    <text x="${s}" y="${m-10}" text-anchor="middle" fill="#22c55e" font-size="10.5" font-weight="800">z (zorunlu)</text>
  `,p=344,b=10,[h,y]=a(p,b,0,4),[g,v]=a(p,b,1,3),[C,S]=a(p,b,2,2),[f,x]=a(p,b,3,1),[z,A]=a(p,b,5,1),[$,j]=a(p,b,2,0),w=`
    <line x1="${h}" y1="${y}" x2="${g}" y2="${v}" stroke="#94a3b8" stroke-width="2" />
    <line x1="${g}" y1="${v}" x2="${f-8}" y2="${x+8}" stroke="#f97316" stroke-width="2.5" marker-end="url(#jpsOrangeArrow)" />
    <line x1="${C}" y1="${S}" x2="${$}" y2="${j+6}" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3" />
    <line x1="${f}" y1="${x}" x2="${z-10}" y2="${A}" stroke="#22c55e" stroke-width="2.2" marker-end="url(#jpsGreenArrow)" />
    <circle cx="${g}" cy="${v}" r="6" fill="#3b82f6" />
    <polygon points="${f},${x-9} ${f+9},${x} ${f},${x+9} ${f-9},${x}" fill="#f97316" stroke="#fff" stroke-width="1.5" />
    <polygon points="${z},${A-8} ${z+8},${A} ${z},${A+8} ${z-8},${A}" fill="#22c55e" stroke="#fff" stroke-width="1.3" />
    <text x="${g}" y="${v+18}" text-anchor="middle" fill="#60a5fa" font-size="11" font-weight="800">x</text>
    <text x="${f-12}" y="${x-10}" text-anchor="middle" fill="#f97316" font-size="11" font-weight="800">y (JP)</text>
    <text x="${z}" y="${A+19}" text-anchor="middle" fill="#22c55e" font-size="10.5" font-weight="800">z (alt JP)</text>
  `;return`
  <svg viewBox="0 0 590 178" class="jps-diagram-svg" role="img" aria-label="Harabor ve Grastien 2011 Şekil 1 düz ve çapraz sıçrama noktaları">
    <defs>
      <marker id="jpsOrangeArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#f97316" />
      </marker>
      <marker id="jpsGreenArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#22c55e" />
      </marker>
    </defs>
    ${e(16,10,8,5,[[5,1]],"(a) Düz Sıçrama: zorunlu z → y (JP)",k)}
    ${e(p,b,8,5,[[5,0]],"(b) Çapraz Sıçrama: alt tarama z → y (JP)",w)}
  </svg>`}const Ia=[{number:15,chapterIndex:4,chapterTitle:"Bölüm 4 — Jump Point Search",title:"2011: Üçüncü Akademik Makale",accent:"jps",mount(t,e){return He(t,e,ae.jps,{heroHtml:`
          <div class="kn-stat-trio">
            <div class="kn-st-item"><strong>0</strong><span>Ön İşleme</span></div>
            <div class="kn-st-item"><strong>0</strong><span>Ek Bellek</span></div>
            <div class="kn-st-item accent-jps"><strong>%100</strong><span>Optimal (Teorem 1)</span></div>
          </div>
        `,bullets:[{label:"Sorun",text:"Açık bir ızgarada A* bile birbirinin aynısı onlarca boş kareyi tek tek kontrol eder."},{label:"Basit Çözüm",text:"Boş koridorda her adımda durma; bir duvar köşesine veya hedefe gelene kadar ileri sıçra."},{label:"Sınırı",text:"Sadece oyun/robotikteki eşit maliyetli 8 yönlü ızgara haritalarda çalışır; ön işleme gerektirmez."}]})}},{number:16,chapterIndex:4,chapterTitle:"Bölüm 4 — Jump Point Search",title:"Yol Simetrisi Nedir?",accent:"jps",mount(t){const i=[{id:"diag-first",name:"Önce Çapraz, Sonra Düz",color:"#f97316",pts:[[1,3],[2,2],[3,1],[4,0],[5,0],[6,0],[7,0],[8,0]]},{id:"straight-first",name:"Önce Düz, Sonra Çapraz",color:"#3b82f6",pts:[[1,3],[2,3],[3,3],[4,3],[5,3],[6,2],[7,1],[8,0]]},{id:"mix-1",name:"Düz – Çapraz – Düz",color:"#a855f7",pts:[[1,3],[2,3],[3,3],[4,2],[5,1],[6,1],[7,1],[8,0]]},{id:"mix-2",name:"Alternatif Zikzak",color:"#22c55e",pts:[[1,3],[2,2],[3,2],[4,2],[5,1],[6,1],[7,1],[8,0]]}];let r="diag-first",l=!1;t.innerHTML=`
        <div class="kn-split kn-split-60-40">
          <div class="kn-visual-stage">
            <div class="kn-visual-bar">
              <span class="kn-visual-label">3 çapraz + 4 düz = <strong class="c-path">${(4+3*Math.SQRT2).toFixed(2)}</strong></span>
              <button type="button" class="btn btn-primary btn-sm" data-act="show-all">Hepsini Göster</button>
            </div>
            <div data-role="sym-svg" class="kn-svg-grow"></div>
          </div>

          <div class="kn-col kn-center-v">
            <div class="kn-big-stat-callout">
              <strong>35 Farklı Yol = Aynı Uzunluk</strong>
              <span>Boş bir alanda önce sağa sonra çapraz gitmekle zikzak gitmek aynı mesafedir; hepsini tek tek denemek boşa emektir.</span>
            </div>

            <div class="sym-route-picker" data-role="route-picker"></div>
          </div>
        </div>
      `;const n=t.querySelector('[data-role="sym-svg"]'),u=t.querySelector('[data-role="route-picker"]'),c=t.querySelector('[data-act="show-all"]'),d=()=>{const s=h=>h*54+8+27,m=h=>h*54+8+27;let k="";for(let h=0;h<5;h++)for(let y=0;y<9;y++){const g=y===1&&h===3,v=y===8&&h===0,C=g?"#16a34a":v?"#dc2626":"var(--surface-cell)";k+=`<rect x="${y*54+10}" y="${h*54+10}" width="50" height="50" rx="7" fill="${C}" />`,g&&(k+=`<text x="${s(y)}" y="${m(h)+1}" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-weight="800" font-size="18">S</text>`),v&&(k+=`<text x="${s(y)}" y="${m(h)+1}" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-weight="800" font-size="18">G</text>`)}const b=(l?i:i.filter(h=>h.id===r)).map((h,y)=>{const g=l?(y-1.5)*4:0;return`<polyline points="${h.pts.map(([C,S])=>`${s(C)+g},${m(S)+g}`).join(" ")}" fill="none" stroke="${h.color}" stroke-width="${l?4:6}" stroke-linecap="round" stroke-linejoin="round" opacity="${l?.9:1}" />`}).join("");n.innerHTML=`<svg viewBox="0 0 502 286" class="sym-svg">${k}${b}</svg>`,u.innerHTML=i.map(h=>`
            <button type="button" class="sym-route-btn ${!l&&r===h.id?"active":""}" data-rid="${h.id}">
              <span class="sym-dot" style="background:${h.color}"></span>
              <strong>${h.name}</strong>
              <code>${(4+3*Math.SQRT2).toFixed(2)}</code>
            </button>`).join(""),u.querySelectorAll("[data-rid]").forEach(h=>{h.addEventListener("click",()=>{l=!1,c.textContent="Hepsini Göster",r=h.dataset.rid,d()})})};return c.addEventListener("click",()=>{l=!l,c.textContent=l?"Tek Rota Seç":"Hepsini Göster",d()}),d(),()=>{}}},{number:17,chapterIndex:4,chapterTitle:"Bölüm 4 — Jump Point Search",title:"Budama ve Sıçrama Noktaları",accent:"jps",mount(t){let e="fig2";t.innerHTML=`
        <div class="jps-theory-slide">
          <div class="kn-chip-row-4">
            <div class="kn-mini-pill" style="border-left:3px solid #22c55e"><strong>Doğal Komşu</strong> · Önün açıksa dümdüz devam</div>
            <div class="kn-mini-pill" style="border-left:3px solid #f97316"><strong>Zorunlu Komşu</strong> · Duvar bitti, artık dönebilirsin</div>
            <div class="kn-mini-pill" style="border-left:3px solid #3b82f6"><strong>Sıçrama Noktası</strong> · Karar vereceğin kavşak</div>
            <div class="kn-mini-pill" style="border-left:3px solid #eab308"><strong>Tarama ≠ Durma</strong> · Ara kareleri geçer, listede tutmaz</div>
          </div>

          <div class="kn-visual-stage kn-stage-grow">
            <div class="kn-visual-bar">
              <div class="inline-btn-group">
                <button type="button" class="btn btn-primary btn-sm" data-tab="fig2">Şekil 2 · Komşu Budama</button>
                <button type="button" class="btn btn-sm" data-tab="fig1">Şekil 1 · Düz &amp; Çapraz Sıçrama</button>
              </div>
              <span class="cite-pill">Kaynak: Harabor &amp; Grastien (2011), AAAI-11, s. 2</span>
            </div>
            <div data-role="diagram-host" class="kn-diagram-center"></div>
            <div class="diagram-caption" data-role="diagram-caption"></div>
          </div>

          <div class="kn-bottom-takeaway takeaway-warn">
            <strong>Kritik Not:</strong> JPS ara hücreleri hiç kontrol etmeden ışınlanmaz; sıçrama döngüsünde tarar, temel kazanç bunları <strong>ayrı düğümler olarak genişletmemesidir</strong>.
          </div>
        </div>
      `;const a=t.querySelector('[data-role="diagram-host"]'),i=t.querySelector('[data-role="diagram-caption"]'),r=()=>{t.querySelectorAll("[data-tab]").forEach(l=>{l.classList.toggle("btn-primary",l.dataset.tab===e)}),e==="fig2"?(a.innerHTML=La(),i.innerHTML="<strong>Gri:</strong> budanan simetrik komşular · <strong>Yeşil:</strong> doğal komşu · <strong>Turuncu:</strong> engel köşesi yüzünden zorunlu (forced) komşu."):(a.innerHTML=Ha(),i.innerHTML="<strong>(a)</strong> Düz taramada engel köşesi zorunlu komşu z oluşturunca y sıçrama noktası olur · <strong>(b)</strong> Çapraz ilerlerken yatay alt tarama z bulunca y sıçrama noktası olur.")};return t.querySelectorAll("[data-tab]").forEach(l=>{l.addEventListener("click",()=>{e=l.dataset.tab,r()})}),r(),()=>{}}},{number:18,chapterIndex:4,chapterTitle:"Bölüm 4 — Jump Point Search",title:"JPS Canlı Uygulaması",accent:"jps",mount(t){const e=()=>Y("teaching");t.innerHTML='<div class="sim-host" data-role="sim-host"></div>';const a=t.querySelector('[data-role="sim-host"]'),i=new _(a,{algorithm:"jps",grid:e(),heuristic:"octile",showNarration:!0,showPseudocode:!0,showEditTools:!0,showCostToggle:!1,speed:26,onResetToDefault:()=>e()});return()=>i.destroy()}},{number:19,chapterIndex:4,chapterTitle:"Bölüm 4 — Jump Point Search",title:"JPS Ne Kazandırıyor?",accent:"jps",mount(t){const e=Y("teaching",{width:24,height:13});t.innerHTML=`
        <div class="compare-slide">
          <div class="sync-toolbar">
            <div class="inline-btn-group">
              <button type="button" class="btn btn-primary btn-sm" data-act="play-both">▶ A* ve JPS’yi Başlat</button>
              <button type="button" class="btn btn-sm" data-act="end-both">⏭ Son</button>
              <button type="button" class="btn btn-sm" data-act="reset-both">↺ Sıfırla</button>
            </div>
            <span class="kn-step-pill">Aynı Optimal Maliyet · Ön İşleme Yok · Eş-Maliyetli Izgaraya Özel</span>
          </div>

          <div class="dual-sim-grid">
            <div data-role="sim-astar"></div>
            <div data-role="sim-jps"></div>
          </div>

          <div class="kn-bottom-takeaway">
            <strong>Dürüst Kapsam:</strong> JPS genel ağırlıklı graflara doğrudan uygulanamaz ve her haritada (ör. dar labirentte) en hızlı olması garanti değildir; ancak standart 8-yönlü ızgaralarda düğüm genişletmesini dramatik biçimde azaltır.
          </div>
        </div>
      `;const a=new _(t.querySelector('[data-role="sim-astar"]'),{algorithm:"astar",grid:e.clone(),heuristic:"octile",showEditTools:!1,compact:!0,speed:45}),i=new _(t.querySelector('[data-role="sim-jps"]'),{algorithm:"jps",grid:e.clone(),heuristic:"octile",showEditTools:!1,compact:!0,speed:45});return t.querySelector('[data-act="play-both"]')?.addEventListener("click",()=>{a.controller.play(),i.controller.play()}),t.querySelector('[data-act="end-both"]')?.addEventListener("click",()=>{a.controller.jumpToEnd(),i.controller.jumpToEnd()}),t.querySelector('[data-act="reset-both"]')?.addEventListener("click",()=>{a.controller.reset(),i.controller.reset()}),()=>{a.destroy(),i.destroy()}}}];function Je(t){const{title:e,metricBadge:a,sourceNote:i,items:r,logScale:l=!1,unitSuffix:n=""}=t,u=660,c=r[0]?.values.length??1,d=15,o=4,s=c*(d+o)+14,m=56,k=14,p=128,h=u-p-76,y=m+r.length*s+k;let g=1;for(const x of r)for(const z of x.values)Number.isFinite(z.value)&&z.value>g&&(g=z.value);const v=x=>!Number.isFinite(x)||x<=0?0:l?Math.log10(1+x)/Math.log10(1+g)*h:x/g*h,S=(r[0]?.values??[]).map((x,z)=>{const A=p+z*140;return`
        <rect x="${A}" y="32" width="12" height="12" rx="3" fill="${x.color}" />
        <text x="${A+17}" y="42" fill="var(--text-secondary)" font-size="11.5" font-weight="600">${x.series}</text>`}).join(""),f=r.map((x,z)=>{const A=m+z*s,$=x.values.map((w,E)=>{const D=A+E*(d+o),M=Math.max(3,v(w.value)),B=w.format?w.format(w.value):`${w.value.toFixed(2)}${n}`;return`
            <rect x="${p}" y="${D}" width="${M}" height="${d}" rx="4" fill="${w.color}" opacity="0.92" />
            <text x="${p+M+6}" y="${D+d/2+1}" dominant-baseline="middle"
              fill="var(--text-primary)" font-size="11" font-weight="700"
              font-family="ui-monospace, Consolas, monospace">${B}</text>`}).join(""),j=A+(c*(d+o)-o)/2;return`
        <g>
          <text x="${p-10}" y="${j}" text-anchor="end" dominant-baseline="middle"
            fill="var(--text-primary)" font-size="12" font-weight="700">${x.label}</text>
          ${$}
        </g>`}).join("");return`
    <div class="chart-wrap">
      <svg viewBox="0 0 ${u} ${y}" class="chart-svg" role="img" aria-label="${e}">
        <text x="12" y="20" fill="var(--text-primary)" font-size="13.5" font-weight="800">${e}</text>
        <rect x="${u-220}" y="6" width="208" height="20" rx="10" fill="var(--surface-elevated)" stroke="var(--border-subtle)" />
        <text x="${u-116}" y="19" text-anchor="middle" fill="var(--accent-jps)" font-size="10.5" font-weight="700">${a}</text>
        ${S}
        <line x1="${p}" y1="${m-4}" x2="${p}" y2="${y-k}" stroke="var(--border-strong)" stroke-width="1.2" />
        ${f}
      </svg>
      <p class="table-footnote">${i}${l?" (Görsel netlik için log₁₀ ölçekli çubuklar; etiketler gerçek değerlerdir.)":""}</p>
    </div>`}function We(){return[{id:"open",name:"Açık Alan",w:48,h:32,seed:101},{id:"corridor",name:"Uzun Koridor",w:50,h:30,seed:202},{id:"single-obstacle",name:"Tek Büyük Engel (U)",w:48,h:32,seed:303},{id:"rooms",name:"Odalar ve Kapılar",w:49,h:31,seed:404},{id:"maze",name:"Labirent",w:45,h:29,seed:505},{id:"random",name:"Rastgele (%22 Engel)",w:48,h:32,seed:606}].map(e=>{const a=Y(e.id,{width:e.w,height:e.h,seed:e.seed,movementModel:"8-dir",cornerPolicy:"never"}),i=te("dijkstra",a,{warmupRuns:2,iterations:5}),r=te("astar",a,{warmupRuns:2,iterations:5,heuristic:"octile"}),l=te("jps",a,{warmupRuns:2,iterations:5,heuristic:"octile"});return{scenarioName:e.name,gridSize:`${e.w}×${e.h}`,dijkstraExpanded:i.expandedNodes,astarExpanded:r.expandedNodes,jpsExpanded:l.expandedNodes,jpsScanned:l.scannedCells,dijkstraMs:i.medianMs,astarMs:r.medianMs,jpsMs:l.medianMs,optimalCost:i.found?i.pathCost.toFixed(2):"Yok"}})}let ce=null;const Ga=[{number:20,chapterIndex:5,chapterTitle:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Üç Algoritmayı Karşılaştıralım",accent:"neutral",mount(t){const e=Y("teaching",{width:24,height:14});t.innerHTML=`
        <div class="triple-slide">
          <div class="sync-toolbar">
            <div class="inline-btn-group">
              <button type="button" class="btn btn-primary btn-sm" data-act="all-play">▶ Üçünü Başlat</button>
              <button type="button" class="btn btn-sm" data-act="all-pause">⏸ Duraklat</button>
              <button type="button" class="btn btn-sm" data-act="all-end">⏭ Son</button>
              <button type="button" class="btn btn-sm" data-act="all-reset">↺ Sıfırla</button>
            </div>
            <span class="kn-step-pill">Aynı harita · Aynı 8-yönlü hareket (1 / √2) · Aynı köşe politikası</span>
          </div>

          <div class="triple-sim-grid">
            <div data-role="w-dijkstra"></div>
            <div data-role="w-astar"></div>
            <div data-role="w-jps"></div>
          </div>

          <div class="triple-table-wrap">
            <table class="academic-table compact-table">
              <thead>
                <tr>
                  <th>Algoritma</th>
                  <th>Genişletilen Düğüm</th>
                  <th>Kontrol / Taranan</th>
                  <th>Yol Maliyeti</th>
                  <th>Saf Süre</th>
                  <th>Durum</th>
                </tr>
              </thead>
              <tbody data-role="live-table"></tbody>
            </table>
          </div>
        </div>
      `;const a=new _(t.querySelector('[data-role="w-dijkstra"]'),{algorithm:"dijkstra",grid:e.clone(),showEditTools:!1,compact:!0,speed:65}),i=new _(t.querySelector('[data-role="w-astar"]'),{algorithm:"astar",grid:e.clone(),heuristic:"octile",showEditTools:!1,compact:!0,speed:65}),r=new _(t.querySelector('[data-role="w-jps"]'),{algorithm:"jps",grid:e.clone(),heuristic:"octile",showEditTools:!1,compact:!0,speed:65}),l=t.querySelector('[data-role="live-table"]'),n=()=>{const c=[{name:"Dijkstra (1959)",cls:"c-dijkstra",st:a.controller.getState()},{name:"A* (1968 · Octile)",cls:"c-astar",st:i.controller.getState()},{name:"Jump Point Search (2011)",cls:"c-jps",st:r.controller.getState()}];l.innerHTML=c.map(({name:d,cls:o,st:s})=>{const m=s.result,k=s.showPath?"✅ Bulundu":s.finished&&!m.found&&s.cursor>=0?"❌ Yol Yok":s.playing?"⏳ Çalışıyor":"Hazır",p=s.showPath?m.pathCost.toFixed(2):m.found?`${m.pathCost.toFixed(2)}`:"Yok";return`<tr>
              <td><strong class="${o}">${d}</strong></td>
              <td><code>${s.cursor<0?m.expandedNodes:s.expandedSoFar}</code></td>
              <td><code>${s.cursor<0?m.scannedCells:s.scannedSoFar}</code></td>
              <td><code>${p}</code></td>
              <td><code>${se(m.elapsedMs)}</code></td>
              <td>${k}</td>
            </tr>`}).join("")},u=[a.controller.subscribe(n),i.controller.subscribe(n),r.controller.subscribe(n)];return t.querySelector('[data-act="all-play"]')?.addEventListener("click",()=>{a.controller.play(),i.controller.play(),r.controller.play()}),t.querySelector('[data-act="all-pause"]')?.addEventListener("click",()=>{a.controller.pause(),i.controller.pause(),r.controller.pause()}),t.querySelector('[data-act="all-end"]')?.addEventListener("click",()=>{a.controller.jumpToEnd(),i.controller.jumpToEnd(),r.controller.jumpToEnd()}),t.querySelector('[data-act="all-reset"]')?.addEventListener("click",()=>{a.controller.reset(),i.controller.reset(),r.controller.reset()}),()=>{u.forEach(c=>c()),a.destroy(),i.destroy(),r.destroy()}}},{number:21,chapterIndex:5,chapterTitle:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Farklı Haritalarda Canlı Deney",accent:"neutral",mount(t,e){const a=Se.filter(k=>k.id!=="teaching");let i="open",r="never",l=Y(i,{width:26,height:15,cornerPolicy:r});e.setHeaderAction('<button type="button" class="btn btn-ghost btn-sm">🔬 Tam Laboratuvar</button>',()=>e.openLab()),t.innerHTML=`
        <div class="mini-lab-slide">
          <div class="preset-strip" data-role="preset-strip">
            ${a.map(k=>`<button type="button" class="btn btn-xs ${k.id===i?"btn-primary":""}" data-preset="${k.id}">${k.nameTr}</button>`).join("")}
          </div>

          <div class="kn-split kn-split-60-40">
            <div data-role="editable-sim" class="kn-flex-grow"></div>

            <div class="kn-col kn-center-v">
              <div class="kn-glass-panel">
                <div class="kn-visual-bar">
                  <span class="kn-panel-kicker">Canlı 3’lü Ölçüm</span>
                  <select class="kn-select" data-act="corner-policy" aria-label="Köşe politikası">
                    <option value="never">Köşe: Kesme Yasak</option>
                    <option value="aaai11">Köşe: AAAI-11</option>
                  </select>
                </div>
                <table class="academic-table compact-table mt-xs">
                  <thead>
                    <tr>
                      <th>Algoritma</th>
                      <th>Genişletilen</th>
                      <th>Taranan</th>
                      <th>Maliyet</th>
                      <th>Süre</th>
                    </tr>
                  </thead>
                  <tbody data-role="compare-tbody"></tbody>
                </table>
                <div class="inline-btn-group mt-sm">
                  <button type="button" class="btn btn-xs" data-show-algo="dijkstra">Dijkstra</button>
                  <button type="button" class="btn btn-xs" data-show-algo="astar">A*</button>
                  <button type="button" class="btn btn-primary btn-xs" data-show-algo="jps">JPS</button>
                </div>
              </div>

              <div class="kn-bottom-takeaway" data-role="lab-insight"></div>
            </div>
          </div>
        </div>
      `;const n=t.querySelector('[data-role="editable-sim"]'),u=t.querySelector('[data-role="compare-tbody"]'),c=t.querySelector('[data-role="lab-insight"]');let d="jps",o=null;const s=()=>{const k=te("dijkstra",l,{warmupRuns:1,iterations:5}),p=te("astar",l,{warmupRuns:1,iterations:5,heuristic:"octile"}),b=te("jps",l,{warmupRuns:1,iterations:5,heuristic:"octile"}),h=[{name:"Dijkstra",cls:"c-dijkstra",r:k},{name:"A*",cls:"c-astar",r:p},{name:"JPS",cls:"c-jps",r:b}];if(u.innerHTML=h.map(({name:y,cls:g,r:v})=>`<tr>
            <td><strong class="${g}">${y}</strong></td>
            <td><code>${v.expandedNodes}</code></td>
            <td><code>${v.scannedCells}</code></td>
            <td><code>${v.found?v.pathCost.toFixed(2):"Yok"}</code></td>
            <td><code>${se(v.medianMs)}</code></td>
          </tr>`).join(""),!k.found)c.innerHTML="<strong>Gözlem:</strong> Hedefe ulaşılamıyor; üç algoritma da yol olmadığını doğruladı.";else{const y=(k.expandedNodes/Math.max(1,p.expandedNodes)).toFixed(1),g=(p.expandedNodes/Math.max(1,b.expandedNodes)).toFixed(1);c.innerHTML=`<strong>Sonuç:</strong> Aynı optimal maliyet (<code>${k.pathCost.toFixed(2)}</code>) için A*, Dijkstra’dan <strong>${y}×</strong>; JPS, A*’tan <strong>${g}×</strong> daha az düğüm açtı.`}},m=()=>{o?.destroy(),o=new _(n,{algorithm:d,grid:l,heuristic:"octile",showEditTools:!0,compact:!0,speed:60,onResetToDefault:()=>(l=Y(i,{width:26,height:15,cornerPolicy:r}),s(),l),onGridChange:()=>s()}),o.controller.jumpToEnd(),s()};return t.querySelectorAll("[data-preset]").forEach(k=>{k.addEventListener("click",()=>{i=k.dataset.preset,l=Y(i,{width:26,height:15,cornerPolicy:r}),t.querySelectorAll("[data-preset]").forEach(p=>{p.classList.toggle("btn-primary",p===k)}),m()})}),t.querySelectorAll("[data-show-algo]").forEach(k=>{k.addEventListener("click",()=>{d=k.dataset.showAlgo,t.querySelectorAll("[data-show-algo]").forEach(p=>{p.classList.toggle("btn-primary",p===k)}),m()})}),t.querySelector('[data-act="corner-policy"]')?.addEventListener("change",k=>{r=k.target.value,l.cornerPolicy=r,m()}),m(),()=>o?.destroy()}},{number:22,chapterIndex:5,chapterTitle:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Makaledeki Gerçek Deney Sonuçları (AAAI-11)",accent:"jps",mount(t,e){e.setHeaderAction('<button type="button" class="btn btn-ghost btn-sm">+ 4 Deney Ortamı Detayı</button>',()=>e.openDetail("Harabor & Grastien (2011) — Deneysel Kurulum (s. 5)","<p><strong>Test Donanımı:</strong> 2.93 GHz Intel Core 2 Duo, 4 GB RAM, OSX 10.6.4 (HOG / MovingAI).</p>"+we.map(i=>`<div class="drawer-section">
                  <h4>${i.name} (${i.mapCount} · ${i.mapSize})</h4>
                  <p>${i.descriptionTr}</p>
                  <p><strong>Tablo 1 (Düğüm Oranı):</strong> JPS ${i.jpsNodeSpeedup.toFixed(2).replace(".",",")}× · HPA* ${i.hpaNodeSpeedup.toFixed(2).replace(".",",")}× · Swamps ${i.swampsNodeSpeedup.toFixed(2).replace(".",",")}×</p>
                  <p>${i.fig4TextSummaryTr}</p>
                </div>`).join("")));const a=Je({title:"Tablo 1: A*’a Göre Düğüm Genişletme Oranı",metricBadge:"Düğüm Oranı (Süre DEĞİL!)",sourceNote:"Kaynak: Harabor & Grastien (2011), AAAI-11, Tablo 1, s. 5.",logScale:!0,items:we.map(i=>({label:i.name,values:[{series:"JPS",value:i.jpsNodeSpeedup,color:"#f97316",format:r=>`${r.toFixed(2).replace(".",",")}×`},{series:"HPA*",value:i.hpaNodeSpeedup,color:"#a855f7",format:r=>`${r.toFixed(2).replace(".",",")}×`},{series:"Swamps",value:i.swampsNodeSpeedup,color:"#3b82f6",format:r=>`${r.toFixed(2).replace(".",",")}×`}]}))});return t.innerHTML=`
        <div class="paper-exp-slide">
          <div class="kn-stat-4hero">
            ${we.map(i=>`
              <div class="kn-s4-item">
                <span class="kn-s4-name">${i.name}</span>
                <strong class="c-jps">${i.jpsNodeSpeedup.toFixed(2).replace(".",",")}×</strong>
                <span class="kn-s4-sub">daha az düğüm · ${i.mapSize}</span>
              </div>`).join("")}
          </div>

          <div class="kn-split">
            <div class="kn-visual-stage">
              <span class="source-tag tag-paper">Makale Verisi · Tablo 1 (Düğüm Genişletme)</span>
              ${a}
            </div>

            <div class="kn-visual-stage">
              <span class="source-tag tag-paper">Makale Verisi · Şekil 4 (Arama Süresi Hızlanması, s. 6)</span>
              <div class="fig4-frame">
                <img src="${va}" alt="AAAI-11 Şekil 4 arama süresi hızlanması" class="fig4-img" />
              </div>
              <ul class="kn-compact-bullets">
                <li><strong>Baldur’s Gate &amp; Dragon Age (s. 5):</strong> JPS ~<strong>25–30×</strong>, Swamps ~<strong>3–5×</strong> daha hızlı.</li>
                <li><strong>Neden 215× değil ~25–30×?</strong> Her sıçrama genişletmesi ızgara taraması içerdiği için düğüm başı işlem daha uzundur.</li>
              </ul>
            </div>
          </div>
        </div>
      `,()=>{}}},{number:23,chapterIndex:5,chapterTitle:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Bizim Deneysel Sonuçlarımız",accent:"neutral",mount(t){ce||(ce=We()),t.innerHTML=`
        <div class="local-exp-slide">
          <div class="sync-toolbar">
            <div class="inline-btn-group">
              <span class="source-tag tag-local">Yerel Tarayıcı Deneyi · Makale Verisinden Ayrı</span>
              <span class="kn-step-pill">2 ısınma + 5 tekrar medyanı · Animasyonsuz saf süre</span>
            </div>
            <div class="inline-btn-group">
              <button type="button" class="btn btn-primary btn-sm" data-act="rerun">▶ Yeni Deney Çalıştır</button>
              <button type="button" class="btn btn-sm" data-act="csv">⬇ CSV İndir</button>
            </div>
          </div>

          <div class="kn-split kn-split-55-45">
            <div class="kn-visual-stage">
              <table class="academic-table compact-table">
                <thead>
                  <tr>
                    <th>Harita</th>
                    <th>Boyut</th>
                    <th>Dijkstra</th>
                    <th>A*</th>
                    <th>JPS (Tarama)</th>
                    <th>Medyan (D / A* / JPS)</th>
                  </tr>
                </thead>
                <tbody data-role="bench-tbody"></tbody>
              </table>
            </div>

            <div class="kn-visual-stage" data-role="bench-chart"></div>
          </div>
        </div>
      `;const e=t.querySelector('[data-role="bench-tbody"]'),a=t.querySelector('[data-role="bench-chart"]'),i=r=>{e.innerHTML=r.map(l=>`<tr>
            <td><strong>${l.scenarioName}</strong></td>
            <td><code>${l.gridSize}</code></td>
            <td><code class="c-dijkstra">${l.dijkstraExpanded}</code></td>
            <td><code class="c-astar">${l.astarExpanded}</code></td>
            <td><code class="c-jps">${l.jpsExpanded}</code> <span class="muted-xs">(${l.jpsScanned})</span></td>
            <td><code>${se(l.dijkstraMs)} / ${se(l.astarMs)} / ${se(l.jpsMs)}</code></td>
          </tr>`).join(""),a.innerHTML=Je({title:"Genişletilen Düğüm Sayısı (Düşük = İyi)",metricBadge:"Bu Tarayıcı (Canlı)",sourceNote:"8-yönlü, köşe kesme yasak, Octile. Tüm algoritmalar aynı optimal maliyeti üretmiştir.",logScale:!0,items:r.map(l=>({label:l.scenarioName,values:[{series:"Dijkstra",value:l.dijkstraExpanded,color:"#3b82f6",format:n=>String(Math.round(n))},{series:"A*",value:l.astarExpanded,color:"#9333ea",format:n=>String(Math.round(n))},{series:"JPS",value:l.jpsExpanded,color:"#f97316",format:n=>String(Math.round(n))}]}))})};return t.querySelector('[data-act="rerun"]')?.addEventListener("click",()=>{ce=We(),i(ce)}),t.querySelector('[data-act="csv"]')?.addEventListener("click",()=>{const r=ce??[],l="Senaryo,Boyut,OptimalMaliyet,DijkstraGenisletilen,AStarGenisletilen,JPSGenisletilen,JPSTaranan,DijkstraMedyanMs,AStarMedyanMs,JPSMedyanMs",n=r.map(o=>`"${o.scenarioName}",${o.gridSize},${o.optimalCost},${o.dijkstraExpanded},${o.astarExpanded},${o.jpsExpanded},${o.jpsScanned},${o.dijkstraMs.toFixed(4)},${o.astarMs.toFixed(4)},${o.jpsMs.toFixed(4)}`),u=new Blob([[l,...n].join(`
`)],{type:"text/csv;charset=utf-8;"}),c=URL.createObjectURL(u),d=document.createElement("a");d.href=c,d.download="pathfinding-lab-yerel-deney-sonuclari.csv",d.click(),URL.revokeObjectURL(c)}),i(ce),()=>{}}},{number:24,chapterIndex:5,chapterTitle:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Genel Değerlendirme",accent:"neutral",mount(t){return t.innerHTML=`
        <div class="kn-centered-stack">
          <div class="kn-visual-stage">
            <table class="academic-table eval-matrix">
              <thead>
                <tr>
                  <th>Algoritma</th>
                  <th>Yaklaşım</th>
                  <th>Graf Türü</th>
                  <th>Sezgisel</th>
                  <th>Optimal Koşul</th>
                  <th>Avantaj</th>
                  <th>Sınırlılık</th>
                  <th>Uygulama</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong class="c-dijkstra">Dijkstra (1959)</strong></td>
                  <td>Birikimli maliyet <code>g(n)</code></td>
                  <td>Tüm ağırlıklı graflar</td>
                  <td>Gerekmez</td>
                  <td><code>w ≥ 0</code></td>
                  <td>Genel ve kesin</td>
                  <td>Hedefe yönelmez</td>
                  <td>Ağ yönlendirme, genel graflar</td>
                </tr>
                <tr>
                  <td><strong class="c-astar">A* (1968)</strong></td>
                  <td><code>f(n) = g(n) + h(n)</code></td>
                  <td>Sezgisel tanımlı graflar</td>
                  <td>Gerekli</td>
                  <td>Kabul edilebilir / tutarlı <code>h</code></td>
                  <td>Hedefe odaklı, optimal</td>
                  <td>Bellek ve ızgara simetrisi</td>
                  <td>Navigasyon, oyun, robotik</td>
                </tr>
                <tr>
                  <td><strong class="c-jps">JPS (2011)</strong></td>
                  <td>Çevrimiçi budama + sıçrama</td>
                  <td>Eş-maliyetli 8-yönlü ızgara</td>
                  <td>Gerekli</td>
                  <td>Uniform 8-ızgara + tutarlı <code>h</code></td>
                  <td>Ön işlemesiz çok az düğüm</td>
                  <td>Genel ağırlıklı grafta yok</td>
                  <td>2B oyun ve robotik ızgaraları</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="kn-evolution-strip">
            <div class="kn-ev-step" style="border-top:3px solid #3b82f6"><strong>1. Dijkstra (1959)</strong><span>Pusulası yok · Her yöne bakar, en kısa yolu kesin bulur</span></div>
            <div class="kn-ev-arrow">→</div>
            <div class="kn-ev-step" style="border-top:3px solid #a855f7"><strong>2. A* (1968)</strong><span>Pusula takar · Hedefe yönelir, gereksiz yönleri eler</span></div>
            <div class="kn-ev-arrow">→</div>
            <div class="kn-ev-step" style="border-top:3px solid #f97316"><strong>3. JPS (2011)</strong><span>Boş yolda durmaz · Sadece önemli köşelere sıçrar</span></div>
          </div>

          <div class="kn-thesis-banner">
            İyi algoritma tasarımı, <strong>doğru cevabı bozmadan boşa yapılan işi azaltmaktır.</strong>
          </div>
        </div>
      `,()=>{}}},{number:25,chapterIndex:5,chapterTitle:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Akademik Kaynakça",accent:"neutral",mount(t){const e=[ae.dijkstra,ae.astar,ae.jps];return t.innerHTML=`
        <div class="kn-refs-page">
          <div class="kn-refs-3">
            ${e.map((a,i)=>`
              <div class="kn-ref-card" style="border-top:4px solid ${a.accentColor}">
                <div class="kn-ref-top">
                  <a href="${a.officialUrl}" target="_blank" rel="noopener noreferrer" title="${a.officialPublisher} sayfasını aç">
                    <img src="${a.previewImage}" alt="${a.shortCitation}" class="kn-ref-mini-thumb" />
                  </a>
                  <div>
                    <div class="kn-ref-year" style="color:${a.accentColor}">[${i+1}] · ${a.year}</div>
                    <div class="kn-ref-title">${a.originalTitle}</div>
                    <div class="kn-ref-tr">${a.turkishTitle}</div>
                  </div>
                </div>
                <div class="kn-ref-meta"><strong>${a.authors}</strong><br /><em>${a.venue}</em>, ${a.pages}</div>
                <div class="kn-ref-doi">DOI: <code>${a.doi}</code></div>
                <div class="inline-btn-group mt-xs">
                  <a href="${a.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">🔗 ${a.officialPublisher} Yayını</a>
                  <a href="${a.doiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">🌐 DOI Linki</a>
                </div>
              </div>`).join("")}
          </div>
          <p class="kn-footnote" style="text-align:center;">
            Sunumda yer alan tüm teorik iddialar ve literatür deney verileri yukarıdaki üç orijinal akademik makaleden sayfa ve teorem düzeyinde doğrulanmıştır.
          </p>
        </div>
      `,()=>{}}},{number:26,chapterIndex:5,chapterTitle:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Teşekkürler",accent:"neutral",mount(t,e){const a=e.getMeta();t.innerHTML=`
        <div class="thanks-slide">
          <canvas class="thanks-bg-canvas" data-role="thanks-canvas" aria-hidden="true"></canvas>
          <div class="thanks-vignette" aria-hidden="true"></div>
          <div class="thanks-content">
            <div class="thanks-kicker">PATHFINDING LAB · 1959 → 1968 → 2011</div>
            <h1 class="thanks-title">Teşekkürler.</h1>
            <p class="thanks-sub">Dinlediğiniz için teşekkür ederim — <strong>Sorularınız?</strong></p>

            <div class="thanks-journey">
              <div class="tj-pill tj-d">
                <span>1959</span>
                <strong>Dijkstra</strong>
                <em>Her yöne · Kesin</em>
              </div>
              <span class="tj-arrow">→</span>
              <div class="tj-pill tj-a">
                <span>1968</span>
                <strong>A*</strong>
                <em>Pusulalı · Odaklı</em>
              </div>
              <span class="tj-arrow">→</span>
              <div class="tj-pill tj-j">
                <span>2011</span>
                <strong>Jump Point Search</strong>
                <em>Köşelere Sıçra</em>
              </div>
            </div>

            <div class="thanks-credits">
              <strong>${he(a.presenter)}</strong>
              <span>·</span>
              <code>${he(a.studentId)}</code>
              <span>•</span>
              <span>${he(a.course)}</span>
              <span>•</span>
              <span>${he(a.university)}</span>
              <span>•</span>
              <span>${he(a.date)}</span>
            </div>

            <div class="thanks-actions">
              <button type="button" class="btn btn-primary" data-act="open-lab">🧪 Canlı Laboratuvar</button>
              <button type="button" class="btn" data-act="open-appendix">📚 Teknik Ek &amp; 22 Soru-Cevap</button>
              <button type="button" class="btn" data-act="go-refs">📄 Kaynakça</button>
              <button type="button" class="btn btn-ghost" data-act="go-start">↺ Başa Dön</button>
            </div>
          </div>
        </div>
      `,t.querySelector('[data-act="open-lab"]')?.addEventListener("click",()=>e.openLab()),t.querySelector('[data-act="open-appendix"]')?.addEventListener("click",()=>e.openAppendix()),t.querySelector('[data-act="go-refs"]')?.addEventListener("click",()=>e.goToSlide(25)),t.querySelector('[data-act="go-start"]')?.addEventListener("click",()=>e.goToSlide(1));const i=t.querySelector('[data-role="thanks-canvas"]'),r=i.getContext("2d"),l=Y("rooms",{width:32,height:18,seed:42}),n=ta(l,{heuristic:"octile",recordEvents:!1});let u=0,c=0;const d=()=>{if(!r)return;const o=Math.max(300,Math.floor(i.clientWidth||1920)),s=Math.max(200,Math.floor(i.clientHeight||1080));(i.width!==o||i.height!==s)&&(i.width=o,i.height=s),u=(u+.004)%1.35,r.clearRect(0,0,o,s);const m=Math.max(o/l.width,s/l.height),k=(o-m*l.width)/2,p=(s-m*l.height)/2;r.strokeStyle="rgba(148, 163, 184, 0.05)",r.lineWidth=1;for(let b=0;b<l.height;b++)for(let h=0;h<l.width;h++){const y=k+h*m,g=p+b*m;l.isWalkable(h,b)?r.strokeRect(y,g,m,m):(r.fillStyle="rgba(148, 163, 184, 0.08)",r.fillRect(y+2,g+2,m-4,m-4))}if(n.path.length>1){const b=Math.max(2,Math.floor(Math.min(1,u)*n.path.length));r.save(),r.shadowColor="rgba(34, 197, 94, 0.55)",r.shadowBlur=16,r.strokeStyle="rgba(34, 197, 94, 0.48)",r.lineWidth=3.5,r.lineCap="round",r.lineJoin="round",r.beginPath();for(let h=0;h<b;h++){const y=n.path[h],g=k+y.x*m+m/2,v=p+y.y*m+m/2;h===0?r.moveTo(g,v):r.lineTo(g,v)}if(r.stroke(),n.jumpPath){r.shadowColor="rgba(249, 115, 22, 0.7)",r.fillStyle="rgba(249, 115, 22, 0.72)";for(const h of n.jumpPath){const y=k+h.x*m+m/2,g=p+h.y*m+m/2;r.beginPath(),r.moveTo(y,g-6),r.lineTo(y+6,g),r.lineTo(y,g+6),r.lineTo(y-6,g),r.closePath(),r.fill()}}r.restore()}c=requestAnimationFrame(d)};return c=requestAnimationFrame(d),()=>cancelAnimationFrame(c)}}];function he(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}const F=[...pa,...Pa,...Ba,...Ia,...Ga],Na=[{index:1,title:"Bölüm 1 — Temel Kavramlar",startSlide:1,endSlide:5},{index:2,title:"Bölüm 2 — Dijkstra",startSlide:6,endSlide:9},{index:3,title:"Bölüm 3 — A*",startSlide:10,endSlide:14},{index:4,title:"Bölüm 4 — Jump Point Search",startSlide:15,endSlide:19},{index:5,title:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",startSlide:20,endSlide:26}],qa="pathfinding-lab-presenter-sync-v1",Ce="pathfinding-lab-sync-state";class ia{senderId=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`;channel=null;listeners=new Set;constructor(){if(typeof BroadcastChannel<"u")try{this.channel=new BroadcastChannel(qa),this.channel.onmessage=e=>{e.data&&e.data.senderId!==this.senderId&&this.notify(e.data)}}catch{this.channel=null}window.addEventListener("storage",this.handleStorage)}handleStorage=e=>{if(!(e.key!==Ce||!e.newValue))try{const a=JSON.parse(e.newValue);a&&a.senderId!==this.senderId&&this.notify(a)}catch{}};subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}sendSlideChange(e){const a={type:"slide_change",slideNumber:e,senderId:this.senderId,timestamp:Date.now()};this.post(a)}requestState(){const e={type:"request_state",senderId:this.senderId,timestamp:Date.now()};this.post(e)}readLastKnownSlide(){try{const e=localStorage.getItem(Ce);if(!e)return null;const a=JSON.parse(e);return typeof a.slideNumber=="number"?a.slideNumber:null}catch{return null}}post(e){try{this.channel?.postMessage(e)}catch{}try{localStorage.setItem(Ce,JSON.stringify(e))}catch{}}notify(e){for(const a of this.listeners)a(e)}destroy(){this.channel?.close(),window.removeEventListener("storage",this.handleStorage),this.listeners.clear()}}const Ye=[{termTr:"Düğüm",termEn:"Node / Vertex",definitionTr:"Graftaki bir konumu, kavşağı veya ızgara hücresini temsil eden temel birim."},{termTr:"Kenar",termEn:"Edge / Arc / Branch",definitionTr:"İki düğüm arasındaki geçiş bağlantısı."},{termTr:"Ağırlık / Maliyet",termEn:"Weight / Cost",definitionTr:"Bir kenardan geçmenin mesafe, süre veya enerji cinsinden bedeli."},{termTr:"Gevşetme",termEn:"Relaxation",definitionTr:"Bir komşu düğüme bilinen değerinden daha ucuz bir yol bulunduğunda maliyetini güncelleme işlemi."},{termTr:"Öncelik Kuyruğu",termEn:"Priority Queue",definitionTr:"Elemanları en düşük maliyet/öncelik sırasına göre veren veri yapısı (bu projede Binary Heap)."},{termTr:"Açık Küme",termEn:"Open Set (Dijkstra Küme B)",definitionTr:"Keşfedilmiş ancak henüz genişletilmemiş aday düğümler kümesi."},{termTr:"Kapalı Küme",termEn:"Closed Set (Dijkstra Küme A)",definitionTr:"Genişletmesi tamamlanmış düğümler kümesi."},{termTr:"Sezgisel Tahmin",termEn:"Heuristic — h(n)",definitionTr:"Mevcut düğümden hedefe kalan maliyetin alan bilgisine dayalı tahmini."},{termTr:"Kabul Edilebilir Sezgisel",termEn:"Admissible Heuristic",definitionTr:"Hedefe kalan gerçek en düşük maliyeti hiçbir zaman aşmayan sezgisel fonksiyon: h(n) ≤ h*(n)."},{termTr:"Tutarlı Sezgisel",termEn:"Consistent Heuristic",definitionTr:"Her geçişte h(m) ≤ c(m,n) + h(n) üçgen eşitsizliğini sağlayan, kapalı düğümlerin yeniden açılmasını gereksiz kılan sezgisel."},{termTr:"Yol Simetrisi",termEn:"Path Symmetry",definitionTr:"Izgara haritalarda aynı maliyetli ancak hareket sıralaması farklı çok sayıda eşdeğer yolun bulunması."},{termTr:"Zorunlu Komşu",termEn:"Forced Neighbor",definitionTr:"Bir engel nedeniyle mevcut düğüm üzerinden geçmeden optimal ulaşılamayan ve bu yüzden budanamayan komşu."},{termTr:"Sıçrama Noktası",termEn:"Jump Point",definitionTr:"Hedef olan, zorunlu komşusu bulunan veya çapraz ilerlerken düz alt-sıçrama keşfeden ve A* açık listesine eklenen kritik ızgara hücresi."}],fe=[{id:"q1",algorithmTag:"Genel",questionTr:"Bir grafta A rotası 2 adımda toplam 10 maliyet, B rotası 3 adımda toplam 7 maliyet üretiyorsa, en düşük maliyetli yol hangisidir?",options:["A rotası, çünkü daha az adımdan oluşur.","B rotası, çünkü toplam maliyeti (7) daha düşüktür.","İkisi de eşittir, çünkü düğüm sayıları yakındır.","Ağırlıklı graflarda yol maliyeti karşılaştırılamaz."],correctIndex:1,explanationTr:"Ağırlıklı graflarda amaç adım sayısını değil, kenar ağırlıklarının toplamını en aza indirmektir. 7 < 10 olduğundan B rotası optimaldir."},{id:"q2",algorithmTag:"Dijkstra",questionTr:"Dijkstra’nın 1959 makalesindeki Problem 2’ye göre bir sonraki adımda hangi düğüm kesinleştirilir?",options:["Hedefe kuş uçuşu en yakın düğüm","Başlangıca bilinen toplam maliyeti g(n) en küçük olan sınır düğümü","En az komşusu olan düğüm","En son keşfedilen düğüm"],correctIndex:1,explanationTr:"Dijkstra (1959, s. 270, Adım 2) sınır kümesindeki (Küme B) başlangıç düğümü P’ye mesafesi en küçük düğümü kesinleşenler kümesine (Küme A) aktarır."},{id:"q3",algorithmTag:"Dijkstra",questionTr:"Dijkstra algoritması hangi durumda optimal yol garantisini kaybeder?",options:["Graf yönlü olduğunda","İki eşit maliyetli yol bulunduğunda","Grafta negatif kenar ağırlığı bulunduğunda","Kenar ağırlıkları ondalıklı (ör. √2) olduğunda"],correctIndex:2,explanationTr:"Dijkstra negatif olmayan ağırlıklarda artan mesafe değişmezine dayanır. Negatif kenarlar kesinleştirilmiş bir düğüme sonradan daha ucuz yol yaratabilir."},{id:"q4",algorithmTag:"A*",questionTr:"Bir düğüm için g(n) = 5 ve h(n) = 7 ise A*’ın değerlendirme değeri f(n) nedir?",options:["2","5","7","12"],correctIndex:3,explanationTr:"Hart, Nilsson ve Raphael (1968, Denklem 2, s. 102) uyarınca f(n) = g(n) + h(n) = 5 + 7 = 12’dir."},{id:"q5",algorithmTag:"A*",questionTr:"A* algoritmasında tüm düğümler için h(n) = 0 seçilirse ne olur?",options:["Algoritma yol bulamaz.","Değerlendirme fonksiyonu f(n) = g(n) olur ve arama önceliği Dijkstra ile özdeşleşir.","Algoritma JPS’ye dönüşür.","Yalnızca 4 yönlü hareket çalışır."],correctIndex:1,explanationTr:"h(n) = 0 trivially tutarlıdır ve f(n) = g(n) olduğundan A*, Dijkstra ile aynı öncelik sırasını izler (Hart et al., 1968, s. 106)."},{id:"q6",algorithmTag:"A*",questionTr:"8 yönlü birim maliyetli (düz = 1, çapraz = √2) bir ızgarada hangi sezgisel fonksiyon kabul edilebilir (admissible) DEĞİLDİR?",options:["Octile mesafesi","Öklid (kuş uçuşu) mesafesi","Manhattan mesafesi","Sıfır sezgisel (h = 0)"],correctIndex:2,explanationTr:"Tek bir çapraz adımın gerçek maliyeti √2 ≈ 1,414’tür; Manhattan ise 2 tahmin ederek gerçek maliyeti aşar ve kabul edilebilirliği bozar."},{id:"q7",algorithmTag:"JPS",questionTr:"Jump Point Search algoritmasının temel kazancı nereden gelir?",options:["Ara hücrelere hiç erişmeden hafızadan doğrudan hedefe atlamasından","Simetrik komşuları budayıp ara hücreleri açık listeye eklemeden taramasından","Optimal yol yerine yaklaşık (suboptimal) bir yol döndürmesinden","Haritayı önceden hiyerarşik kümelere bölmesinden"],correctIndex:1,explanationTr:"JPS ara hücreleri doğrusal döngüde tarar ancak bunları Open Set’e ekleyip ayrı düğümler olarak genişletmez; ön işleme yapmaz ve optimaliteyi korur (Harabor & Grastien, 2011)."},{id:"q8",algorithmTag:"JPS",questionTr:"Harabor ve Grastien (2011) Tablo 1’deki Baldur’s Gate sonucu (215,36) neyi ölçmektedir?",options:["JPS’nin çalışma süresi hızlanma katsayısını","A*’a kıyasla düğüm genişletme sayısı iyileşme oranını","Bellek kullanımındaki azalma yüzdesini","Harita boyutunun metrekare cinsinden alanını"],correctIndex:1,explanationTr:"Tablo 1 düğüm genişletme oranını verir (215,36×). Arama süresi hızlanması ayrı olarak Şekil 4’te verilmiştir ve Baldur’s Gate’te yaklaşık 25–30× civarındadır."},{id:"q9",algorithmTag:"JPS",questionTr:"Aşağıdaki durumlardan hangisinde standart JPS (2011) doğrudan uygulanamaz?",options:["8 yönlü açık ızgara harita","8 yönlü odalar ve kapılar ızgarası","Farklı arazi maliyetleri (ör. yol=1, çamur=4) içeren ağırlıklı harita","Engelli 512×512 oyun ızgarası"],correctIndex:2,explanationTr:"Standart JPS yönsüz ve eş-maliyetli (uniform-cost) ızgaraların simetri özelliklerine dayanır; değişken arazi ağırlıklarında simetri budama kuralları geçersiz hale gelir."},{id:"q10",algorithmTag:"Genel",questionTr:"Tutarlı bir sezgisel fonksiyon kullanan A*’ta kapalı kümeye (Closed Set) giren bir düğümün yeniden açılmasına neden gerek yoktur?",options:["Çünkü üçgen eşitsizliği sayesinde kapalı düğüme ulaşıldığında g(n) değeri zaten kesin en küçük maliyettir (Lemma 2).","Çünkü A* yalnızca ağaçlarda çalışır.","Çünkü bellek tasarrufu için daha iyi yollar göz ardı edilir.","Çünkü h(n) daima 1’e eşittir."],correctIndex:0,explanationTr:"Hart, Nilsson ve Raphael (1968, Lemma 2, s. 104–105), tutarlılık koşulu altında kapalı bir düğümün ĝ(n) = g(n) kesin değerine ulaştığını kanıtlar."}];function Oa(t,e){let a="guides";const i=new Map;t.innerHTML=`
    <div class="learning-view">
      <div class="view-header">
        <div>
          <h2>📖 Öğrenme Modu — Kendi Kendine Çalışma Rehberi</h2>
          <p>Dijkstra, A* ve Jump Point Search algoritmalarını adım adım örnekler, sözde kodlar, Türkçe kavram sözlüğü ve etkileşimli sorularla pekiştirin.</p>
        </div>
        <div class="inline-btn-group">
          <button type="button" class="btn btn-primary btn-sm" data-ltab="guides">Algoritma Rehberi</button>
          <button type="button" class="btn btn-sm" data-ltab="glossary">Kavram Sözlüğü (${Ye.length})</button>
          <button type="button" class="btn btn-sm" data-ltab="quiz">Etkileşimli Test (${fe.length} Soru)</button>
          <button type="button" class="btn btn-sm" data-act="open-appendix">📚 Teknik Ek</button>
        </div>
      </div>

      <div class="learning-body" data-role="learning-body"></div>
    </div>
  `;const r=t.querySelector('[data-role="learning-body"]'),l=()=>{r.innerHTML=`
      <div class="guide-grid">
        <article class="guide-card" style="border-top:4px solid #3b82f6">
          <h3>1. Dijkstra Algoritması (1959)</h3>
          <p><strong>Temel Fikir:</strong> Başlangıç düğümünden itibaren en düşük birikimli maliyete (<code>g</code>) sahip düğümleri sırayla kesinleştirir. Negatif kenar ağırlığı yoksa hedef kesinleştiğinde optimal yol garantilidir.</p>
          <div class="math-example">
            <strong>Basit Sayısal Örnek:</strong> Başlangıç <code>P</code>’den <code>R1</code>’e doğrudan <code>4</code>, <code>R2</code>’ye <code>2</code> maliyeti olsun. <code>R2 → R1</code> kenarı <code>1</code> ise, <code>R2</code> seçildiğinde <code>g(R1) = min(4, 2 + 1) = 3</code> olarak gevşetilir.
          </div>
          <pre class="appendix-code">${re.dijkstra.lines.join(`
`)}</pre>
          <div class="mini-pros-cons">
            <div><strong>Artıları:</strong> Genel graflar, sezgisel gerektirmez, kesin optimal.</div>
            <div><strong>Eksileri:</strong> Hedefe yönelmez, büyük açık haritalarda çok düğüm genişletir.</div>
          </div>
        </article>

        <article class="guide-card" style="border-top:4px solid #9333ea">
          <h3>2. A* Algoritması (1968)</h3>
          <p><strong>Temel Fikir:</strong> Dijkstra’nın <code>g(n)</code> maliyetine hedefe tahmini kalan maliyet <code>h(n)</code> eklenir: <code>f(n) = g(n) + h(n)</code>. Tutarlı bir sezgisel (8-yön için Octile) kullanıldığında optimal yol korunurken çok daha az düğüm açılır.</p>
          <div class="math-example">
            <strong>Basit Sayısal Örnek:</strong> İki adaydan <code>A</code> için <code>g=4, h=6 ⇒ f=10</code>; <code>B</code> için <code>g=5, h=3 ⇒ f=8</code> olsun. <code>f(B) &lt; f(A)</code> olduğu için A* önce <code>B</code>’yi genişletir.
          </div>
          <pre class="appendix-code">${re.astar.lines.join(`
`)}</pre>
          <div class="mini-pros-cons">
            <div><strong>Artıları:</strong> Hedefe odaklanır, tutarlı <code>h</code> ile optimal ve minimum genişletme.</div>
            <div><strong>Eksileri:</strong> İyi sezgisel gerekir; ızgaralarda simetrik hücreleri tek tek açar.</div>
          </div>
        </article>

        <article class="guide-card" style="border-top:4px solid #f97316">
          <h3>3. Jump Point Search — JPS (2011)</h3>
          <p><strong>Temel Fikir:</strong> Eş-maliyetli 8-yönlü ızgaralarda simetrik komşuları çevrimiçi budar; ara hücreleri açık listeye eklemeden tarar ve yalnızca engel köşesi (zorunlu komşu), hedef veya çapraz alt-sıçrama noktalarını A* düğümü olarak genişletir.</p>
          <div class="math-example">
            <strong>Basit Sayısal Örnek:</strong> 10 hücrelik engelsiz bir yatay koridorda klasik A* aradaki 9 hücreyi de kuyruğa ekleyip genişletirken, JPS bu 9 hücreyi tek döngüde tarayıp yalnızca koridor sonundaki sıçrama noktasını (<code>g + 10</code>) kuyruğa ekler.
          </div>
          <pre class="appendix-code">${re.jps.lines.join(`
`)}</pre>
          <div class="mini-pros-cons">
            <div><strong>Artıları:</strong> Ön işleme ve ek bellek yok, optimal, açık ızgaralarda çok az düğüm.</div>
            <div><strong>Eksileri:</strong> Yalnızca eş-maliyetli 8-yönlü ızgaralara uygundur; dar labirentte avantajı azalır.</div>
          </div>
        </article>
      </div>
    `},n=()=>{r.innerHTML=`
      <div class="glossary-grid">
        ${Ye.map(d=>`
          <div class="glossary-card">
            <div class="gl-head">
              <strong>${d.termTr}</strong>
              <span class="gl-en">${d.termEn}</span>
            </div>
            <p>${d.definitionTr}</p>
          </div>`).join("")}
      </div>
    `},u=()=>{let d=0,o=0;fe.forEach(s=>{const m=i.get(s.id);m!==void 0&&(o++,m===s.correctIndex&&d++)}),r.innerHTML=`
      <div class="quiz-wrap">
        <div class="quiz-score-bar">
          <div>Yanıtlanan: <strong>${o} / ${fe.length}</strong> • Doğru: <strong class="c-path">${d}</strong></div>
          <button type="button" class="btn btn-xs" data-act="reset-quiz">↺ Testi Sıfırla</button>
        </div>

        <div class="quiz-list">
          ${fe.map((s,m)=>{const k=i.get(s.id),p=k!==void 0;return`
              <div class="quiz-card">
                <div class="quiz-q-head">
                  <span class="quiz-tag">${s.algorithmTag}</span>
                  <h4>${m+1}. ${s.questionTr}</h4>
                </div>
                <div class="quiz-options">
                  ${s.options.map((b,h)=>{let y="";return p&&(h===s.correctIndex?y="opt-correct":h===k&&(y="opt-wrong")),`<button type="button" class="quiz-opt ${y}" data-qid="${s.id}" data-oi="${h}">${String.fromCharCode(65+h)}) ${b}</button>`}).join("")}
                </div>
                ${p?`<div class="quiz-explain ${k===s.correctIndex?"exp-ok":"exp-warn"}">
                        <strong>${k===s.correctIndex?"✅ Doğru!":"❌ Tekrar inceleyin:"}</strong> ${s.explanationTr}
                      </div>`:""}
              </div>`}).join("")}
        </div>
      </div>
    `,r.querySelectorAll(".quiz-opt").forEach(s=>{s.addEventListener("click",()=>{i.set(s.dataset.qid,Number(s.dataset.oi)),u()})}),r.querySelector('[data-act="reset-quiz"]')?.addEventListener("click",()=>{i.clear(),u()})},c=()=>{t.querySelectorAll("[data-ltab]").forEach(d=>{d.classList.toggle("btn-primary",d.dataset.ltab===a)}),a==="guides"?l():a==="glossary"?n():u()};return t.querySelectorAll("[data-ltab]").forEach(d=>{d.addEventListener("click",()=>{a=d.dataset.ltab,c()})}),t.querySelector('[data-act="open-appendix"]')?.addEventListener("click",()=>e()),c(),()=>{}}function Ra(t){let e="rooms",a=28,i=16,r=202604,l="8-dir",n="never",u="octile",c="wall",d=Y(e,{width:a,height:i,seed:r,movementModel:l,cornerPolicy:n});t.innerHTML=`
    <div class="lab-view">
      <div class="lab-controls-panel">
        <div class="lab-row">
          <div class="lab-field">
            <label>Hazır Harita</label>
            <select data-ctrl="preset">
              ${Se.map(f=>`<option value="${f.id}" ${f.id===e?"selected":""}>${f.nameTr}</option>`).join("")}
            </select>
          </div>
          <div class="lab-field">
            <label>Boyut</label>
            <select data-ctrl="size">
              <option value="16x10">16 × 10 (Küçük / Maliyetler)</option>
              <option value="28x16" selected>28 × 16 (Orta)</option>
              <option value="40x24">40 × 24 (Geniş)</option>
              <option value="54x32">54 × 32 (Büyük)</option>
            </select>
          </div>
          <div class="lab-field">
            <label>Hareket Modeli</label>
            <select data-ctrl="movement">
              <option value="8-dir" selected>8 Yönlü (Düz=1, Çapraz=√2)</option>
              <option value="4-dir">4 Yönlü (Düz=1 — JPS Uyumsuz)</option>
            </select>
          </div>
          <div class="lab-field">
            <label>Köşe Politikası</label>
            <select data-ctrl="corner">
              <option value="never" selected>Köşe Kesme Yasak (Sıkı)</option>
              <option value="aaai11">AAAI-11 Orijinal</option>
            </select>
          </div>
          <div class="lab-field">
            <label>A* / JPS Sezgiseli</label>
            <select data-ctrl="heuristic">
              ${Object.values(ye).map(f=>`<option value="${f.id}" ${f.id===u?"selected":""}>${f.nameTr}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="lab-row lab-row-actions">
          <div class="inline-btn-group">
            <button type="button" class="btn btn-xs active" data-lab-tool="wall">🧱 Engel Çiz</button>
            <button type="button" class="btn btn-xs" data-lab-tool="start">🟢 Başlangıç</button>
            <button type="button" class="btn btn-xs" data-lab-tool="goal">🔴 Hedef</button>
            <button type="button" class="btn btn-xs" data-lab-tool="weight">🏔 Ağır Arazi (×3)</button>
            <button type="button" class="btn btn-xs" data-act="clear-walls">Engelleri Temizle</button>
            <button type="button" class="btn btn-xs" data-act="clear-weights">Ağırlıkları Temizle</button>
            <button type="button" class="btn btn-xs" data-act="new-random">🎲 Yeni Rastgele Harita</button>
          </div>

          <div class="inline-btn-group">
            <button type="button" class="btn btn-primary btn-sm" data-act="run-all">▶ Üçünü Başlat</button>
            <button type="button" class="btn btn-sm" data-act="pause-all">⏸ Duraklat</button>
            <button type="button" class="btn btn-sm" data-act="end-all">⏭ Sonuca Atla</button>
            <button type="button" class="btn btn-sm" data-act="reset-all">↺ Sıfırla</button>
            <button type="button" class="btn btn-sm" data-act="export-csv">⬇ CSV İndir</button>
          </div>
        </div>

        <div class="lab-warnings" data-role="warnings"></div>
      </div>

      <div class="lab-triple-grid">
        <div data-role="lab-d"></div>
        <div data-role="lab-a"></div>
        <div data-role="lab-j"></div>
      </div>

      <div class="visual-card lab-summary-card">
        <div class="visual-card-head">
          <h4>Tekrarlanabilir Medyan Performans Ölçümü (Animasyonsuz • 5 Tekrar)</h4>
          <span class="source-tag tag-local">Yerel Tarayıcı Deneyi</span>
        </div>
        <table class="academic-table compact-table">
          <thead>
            <tr>
              <th>Algoritma</th>
              <th>Uyumluluk</th>
              <th>Yol Bulundu</th>
              <th>Yol Maliyeti</th>
              <th>Genişletilen Düğüm</th>
              <th>Taranan / Kontrol</th>
              <th>Medyan Süre (ms)</th>
            </tr>
          </thead>
          <tbody data-role="lab-tbody"></tbody>
        </table>
      </div>
    </div>
  `;const o=t.querySelector('[data-role="warnings"]'),s=t.querySelector('[data-role="lab-tbody"]');let m=null,k=null,p=null,b=[];const h=()=>{const f=te("dijkstra",d,{warmupRuns:2,iterations:5}),x=te("astar",d,{warmupRuns:2,iterations:5,heuristic:u}),z=te("jps",d,{warmupRuns:2,iterations:5,heuristic:u});return[{name:"Dijkstra (1959)",cls:"c-dijkstra",r:f},{name:`A* (1968 — ${ye[u].nameTr})`,cls:"c-astar",r:x},{name:`JPS (2011 — ${ye[u].nameTr})`,cls:"c-jps",r:z}]},y=()=>{const f=[],x=d.checkJpsCompatibility();!x.compatible&&x.reason&&f.push(`⚠️ <strong>JPS Uyumsuz:</strong> ${x.reason}`),ma(u,l)||f.push(`⚠️ <strong>Kabul Edilemez Sezgisel Uyarısı:</strong> <code>${ye[u].nameTr}</code>, 8 yönlü hareket modelinde gerçek maliyeti aşabilir; bu nedenle A* optimal yolu garanti etmez!`),o.innerHTML=f.map(z=>`<div class="lab-warn-banner">${z}</div>`).join(""),b=h(),s.innerHTML=b.map(({name:z,cls:A,r:$})=>`<tr>
        <td><strong class="${A}">${z}</strong></td>
        <td>${$.compatible?"✅ Uyumlu":"⛔ Uyumsuz"}</td>
        <td>${$.compatible?$.found?"✅ Evet":"❌ Hayır":"—"}</td>
        <td><code>${$.compatible?$.found?$.pathCost.toFixed(3):"Yok":"—"}</code></td>
        <td><code>${$.compatible?$.expandedNodes:"—"}</code></td>
        <td><code>${$.compatible?$.scannedCells:"—"}</code></td>
        <td><code>${$.compatible?se($.medianMs):"—"}</code></td>
      </tr>`).join("")},g=f=>{d=f.clone(),m?.setGrid(d.clone()),k?.setGrid(d.clone()),p?.setGrid(d.clone()),v(),y()},v=()=>{m?.renderer.updateOptions({editTool:c,showCosts:a<=16}),k?.renderer.updateOptions({editTool:c,showCosts:a<=16}),p?.renderer.updateOptions({editTool:c,showCosts:a<=16})},C=()=>{m?.destroy(),k?.destroy(),p?.destroy(),m=new _(t.querySelector('[data-role="lab-d"]'),{algorithm:"dijkstra",grid:d.clone(),showEditTools:!1,defaultShowCosts:a<=16,compact:!0,speed:70,onGridChange:f=>g(f)}),k=new _(t.querySelector('[data-role="lab-a"]'),{algorithm:"astar",grid:d.clone(),heuristic:u,showEditTools:!1,defaultShowCosts:a<=16,compact:!0,speed:70,onGridChange:f=>g(f)}),p=new _(t.querySelector('[data-role="lab-j"]'),{algorithm:"jps",grid:d.clone(),heuristic:u,showEditTools:!1,defaultShowCosts:a<=16,compact:!0,speed:70,onGridChange:f=>g(f)}),m.renderer.updateOptions({interactive:!0,editTool:c}),k.renderer.updateOptions({interactive:!0,editTool:c}),p.renderer.updateOptions({interactive:!0,editTool:c}),y()},S=()=>{d=Y(e,{width:a,height:i,seed:r,movementModel:l,cornerPolicy:n}),C()};return t.querySelector('[data-ctrl="preset"]')?.addEventListener("change",f=>{e=f.target.value,S()}),t.querySelector('[data-ctrl="size"]')?.addEventListener("change",f=>{const[x,z]=f.target.value.split("x").map(Number);a=x,i=z,S()}),t.querySelector('[data-ctrl="movement"]')?.addEventListener("change",f=>{l=f.target.value,d.movementModel=l,C()}),t.querySelector('[data-ctrl="corner"]')?.addEventListener("change",f=>{n=f.target.value,d.cornerPolicy=n,C()}),t.querySelector('[data-ctrl="heuristic"]')?.addEventListener("change",f=>{u=f.target.value,C()}),t.querySelectorAll("[data-lab-tool]").forEach(f=>{f.addEventListener("click",()=>{c=f.dataset.labTool,t.querySelectorAll("[data-lab-tool]").forEach(x=>{x.classList.toggle("active",x===f)}),v()})}),t.querySelector('[data-act="clear-walls"]')?.addEventListener("click",()=>{d.clearObstacles(),C()}),t.querySelector('[data-act="clear-weights"]')?.addEventListener("click",()=>{d.clearWeights(),C()}),t.querySelector('[data-act="new-random"]')?.addEventListener("click",()=>{r+=17,e="random";const f=t.querySelector('[data-ctrl="preset"]');f&&(f.value="random"),S()}),t.querySelector('[data-act="run-all"]')?.addEventListener("click",()=>{m?.controller.play(),k?.controller.play(),p?.controller.play()}),t.querySelector('[data-act="pause-all"]')?.addEventListener("click",()=>{m?.controller.pause(),k?.controller.pause(),p?.controller.pause()}),t.querySelector('[data-act="end-all"]')?.addEventListener("click",()=>{m?.controller.jumpToEnd(),k?.controller.jumpToEnd(),p?.controller.jumpToEnd()}),t.querySelector('[data-act="reset-all"]')?.addEventListener("click",()=>{m?.controller.reset(),k?.controller.reset(),p?.controller.reset()}),t.querySelector('[data-act="export-csv"]')?.addEventListener("click",()=>{const f="Algoritma,Harita,Boyut,Hareket,KosePolitikasi,Uyumlu,Bulundu,YolMaliyeti,GenisletilenDugum,TarananHucre,MedyanSureMs",x=b.map(({name:j,r:w})=>`"${j}",${e},${a}x${i},${l},${n},${w.compatible},${w.found},${w.found?w.pathCost.toFixed(4):""},${w.expandedNodes},${w.scannedCells},${w.medianMs.toFixed(4)}`),z=new Blob([[f,...x].join(`
`)],{type:"text/csv;charset=utf-8;"}),A=URL.createObjectURL(z),$=document.createElement("a");$.href=A,$.download=`pathfinding-lab-${e}-${a}x${i}.csv`,$.click(),URL.revokeObjectURL(A)}),C(),()=>{m?.destroy(),k?.destroy(),p?.destroy()}}const Ka=[{id:"priority-queue-heap",titleTr:"Priority Queue (Öncelik Kuyruğu) ve Binary Heap Nedir?",categoryTr:"Veri Yapıları",summaryTr:"En düşük maliyetli düğümü O(log N) sürede seçmemizi sağlayan temel veri yapısı.",bodyHtml:`
      <p><strong>Öncelik Kuyruğu (Priority Queue)</strong>, elemanların eklendikleri sıraya göre değil, öncelik değerlerine göre çıkarıldığı soyut bir veri tipidir. Dijkstra’da öncelik <code>g(n)</code>, A* ve JPS’te ise <code>f(n) = g(n) + h(n)</code> değeridir.</p>
      <p><strong>İkili Yığın (Binary Heap)</strong>, öncelik kuyruğunu bir dizi üzerinde tam ikili ağaç (complete binary tree) olarak gerçekleyen verimli bir yapıdır. Min-heap özelliğine göre her ebeveyn düğümün değeri çocuklarından küçük veya eşittir; bu sayede minimum eleman daima kök dizinindedir (<code>index = 0</code>).</p>
      <ul>
        <li><code>peek()</code>: En küçük öncelikli elemana bakma — <strong>O(1)</strong></li>
        <li><code>push()</code>: Yeni eleman ekleme (sift-up) — <strong>O(log N)</strong></li>
        <li><code>pop()</code>: En küçük elemanı çıkarma (sift-down) — <strong>O(log N)</strong></li>
      </ul>
      <p>Bu projede <code>src/core/priority-queue/BinaryHeap.ts</code> dosyasında deterministik karşılaştırıcı ile kendi ikili yığınımız uygulanmıştır.</p>
    `},{id:"relaxation",titleTr:"Relaxation (Gevşetme) İşlemi Nedir?",categoryTr:"Temel Kavramlar",summaryTr:"Bir düğüme bilinen maliyetten daha ucuz bir yol bulunduğunda üst sınırın aşağı çekilmesi.",bodyHtml:`
      <p>Başlangıçta kaynak düğüm dışındaki tüm düğümlerin bilinen en kısa yol tahmini <code>g[v] = ∞</code> olarak başlatılır. <code>u</code> düğümü genişletilirken <code>(u, v)</code> kenarı incelenir:</p>
      <pre class="appendix-code">eğer g[u] + w(u, v) &lt; g[v] ise:
    g[v] ← g[u] + w(u, v)
    parent[v] ← u</pre>
      <p>Bu işleme <strong>gevşetme (relaxation)</strong> denir; çünkü <code>g[v]</code> gerçek en kısa yol uzunluğunun bir üst sınırıdır ve daha iyi bir yol bulundukça bu üst sınır gerçek değere doğru gevşetilerek indirilir (Dijkstra, 1959, s. 270, Adım 1).</p>
    `},{id:"admissible-consistent",titleTr:"Admissible (Kabul Edilebilir) ve Consistent (Tutarlı) Heuristic",categoryTr:"A* Teorisi",summaryTr:"A*’ın optimalite ve kapalı düğümleri yeniden açmama garantilerinin matematiksel şartları.",bodyHtml:`
      <p><strong>Kabul Edilebilir (Admissible) Sezgisel:</strong> Her <code>n</code> düğümü için tahmini kalan maliyet, hedefe giden gerçek en düşük maliyeti <code>h*(n)</code> asla aşmaz: <code>0 ≤ h(n) ≤ h*(n)</code>. Bu koşul sağlandığında A* mutlaka optimal çözümü bulur (Hart, Nilsson &amp; Raphael, 1968, Teorem 1, s. 103).</p>
      <p><strong>Tutarlı (Consistent / Monotone) Sezgisel:</strong> Her <code>m</code> düğümü ve onun her <code>n</code> komşusu için üçgen eşitsizliği sağlanır: <code>h(m) ≤ c(m, n) + h(n)</code> ve <code>h(goal) = 0</code> (Hart et al., 1968, Denklem 5, s. 104).</p>
      <ul>
        <li>Her tutarlı sezgisel aynı zamanda kabul edilebilirdir (tersi her zaman doğru değildir).</li>
        <li>Tutarlılık altında bir düğüm <em>Closed Set</em>’e alındığı anda <code>g(n)</code> değeri kesindir ve <strong>yeniden açılmasına gerek kalmaz</strong> (Lemma 2, s. 104–105).</li>
        <li>Ayrıca genişletilen düğümlerin <code>f(n)</code> değerleri monotonik olarak azalmayan sırada ilerler (Lemma 3, s. 105).</li>
      </ul>
    `},{id:"open-closed",titleTr:"Open Set ve Closed Set",categoryTr:"Arama Mimarisi",summaryTr:"Keşfedilmiş adaylar ile kesinleşmiş düğümlerin ayrımı.",bodyHtml:`
      <p><strong>Open Set (Açık Küme / Sınır — Dijkstra’da Küme B):</strong> Başlangıçtan erişilebildiği bilinen ancak henüz genişletilmemiş aday düğümleri tutar. Genellikle bir ikili yığın (Binary Heap) ile yönetilir.</p>
      <p><strong>Closed Set (Kapalı Küme — Dijkstra’da Küme A):</strong> Genişletmesi tamamlanmış düğümleri tutar. Negatif olmayan ağırlıklarda Dijkstra’da ve tutarlı sezgisel fonksiyonlu A*/JPS’te kapalı kümeye giren bir düğümün optimal maliyeti kesinleşmiştir; tekrar genişletilmez.</p>
    `},{id:"complexity",titleTr:"Zaman ve Bellek Karmaşıklıkları (Veri Yapısına Göre)",categoryTr:"Karmaşıklık Analizi",summaryTr:"Hangi veri yapısı ve uygulama seçildiğine göre asimptotik sınırlar ve JPS üzerine dürüst değerlendirme.",bodyHtml:`
      <table class="academic-table">
        <thead>
          <tr>
            <th>Algoritma &amp; Uygulama</th>
            <th>Zaman Karmaşıklığı (En Kötü Durum)</th>
            <th>Bellek Karmaşıklığı</th>
            <th>Not</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Dijkstra (Binary Heap — bu proje)</strong></td>
            <td><code>O((|V| + |E|) log |V|)</code></td>
            <td><code>O(|V|)</code></td>
            <td>Izgarada <code>|E| ≤ 8|V|</code> olduğundan <code>O(|V| log |V|)</code>.</td>
          </tr>
          <tr>
            <td><strong>Dijkstra (Dizi / 1959 temel fikir)</strong></td>
            <td><code>O(|V|² + |E|)</code></td>
            <td><code>O(|V|)</code></td>
            <td>Çok yoğun graflarda (<code>|E| ≈ |V|²</code>) basit ve etkilidir.</td>
          </tr>
          <tr>
            <td><strong>Dijkstra (Fibonacci Heap)</strong></td>
            <td><code>O(|E| + |V| log |V|)</code></td>
            <td><code>O(|V|)</code></td>
            <td>Teorik olarak hızlı ancak sabit çarpanı yüksektir.</td>
          </tr>
          <tr>
            <td><strong>A* (Tutarlı h, Binary Heap — bu proje)</strong></td>
            <td><code>O((|V| + |E|) log |V|)</code></td>
            <td><code>O(|V|)</code></td>
            <td>Pratikte iyi <code>h(n)</code> ile çok daha az düğüm genişletir; en kötü durum (ör. <code>h=0</code> veya ulaşılamaz hedef) Dijkstra ile aynıdır.</td>
          </tr>
          <tr>
            <td><strong>JPS (8-yönlü eş-maliyetli ızgara)</strong></td>
            <td>Asimptotik evrensel hız garantisi yoktur; en kötü durumda tüm hücreler taranabilir.</td>
            <td><code>O(|V|)</code> (ek harita ön-işleme belleği <strong>0</strong>)</td>
            <td>Pratik kazanç haritadaki açık alan ve simetri oranına bağlıdır; yoğun labirentlerde A*’a yaklaşabilir.</td>
          </tr>
        </tbody>
      </table>
      <p class="appendix-note"><strong>Akademik Uyarı:</strong> JPS için “her haritada O(N)’den hızlıdır” veya “her zaman A*’tan X kat hızlıdır” şeklinde kanıtlanmamış evrensel bir karmaşıklık iddiası yoktur. Avantaj, standart ızgara haritalarındaki simetrik alanların deneysel olarak büyük oranda budanmasından gelir.</p>
    `},{id:"optimality-proofs",titleTr:"Algoritmaların Optimalite Gerekçelerinin Sade Anlatımı",categoryTr:"Teorik Kanıtlar",summaryTr:"Üç algoritmanın neden en düşük maliyetli yolu garanti ettiğinin sezgisel ve biçimsel özeti.",bodyHtml:`
      <h4>1. Dijkstra Optimalitesi (Tümevarım — Dijkstra 1959, s. 270)</h4>
      <p>Negatif kenar ağırlığı olmadığından, kapalı kümeye (Küme A) her yeni düğüm eklendiğinde ondan daha kısa bir dolambaçlı yol var olamaz. Aksi halde o dolambaçlı yolun Küme A’dan çıkış yaptığı ilk sınır düğümü daha küçük bir maliyete sahip olur ve ondan önce seçilirdi.</p>
      <h4>2. A* Optimalitesi (Hart, Nilsson &amp; Raphael 1968, Lemma 1 &amp; Teorem 1, s. 102–103)</h4>
      <p>Hedef bulunmadan önce, optimal yol <code>P*</code> üzerinde açık listede bekleyen ve gerçek en kısa maliyeti <code>g(n')</code> bilinen en az bir <code>n'</code> düğümü vardır (Lemma 1). Sezgisel kabul edilebilir olduğu için <code>f(n') = g(n') + h(n') ≤ g(n') + h*(n') = f*</code> sağlanır. Bu yüzden maliyeti <code>f*</code>’tan büyük hiçbir optimal-olmayan hedef, <code>n'</code> genişletilmeden önce seçilemez.</p>
      <h4>3. JPS Optimalitesi (Harabor &amp; Grastien 2011, Lemma 1 &amp; Teorem 1, s. 4)</h4>
      <p>Izgaradaki herhangi bir optimal yol <code>π</code>, düz-sonra-çapraz adımları çapraz-sonra-düz ile değiştirilerek aynı uzunlukta bir <strong>diagonal-first</strong> eşdeğerine (<code>π'</code>) dönüştürülebilir (Algoritma 3). <code>π'</code> üzerindeki üç olası dönüş tipinin (çapraz-çapraz, düz-çapraz, çapraz-düz) her birinin bir sıçrama noktası olduğu kanıtlanır (Lemma 1). Başlangıç ve hedef de genişletildiğinden, JPS her segmentte sıçrayarak <code>π'</code> ile aynı uzunlukta optimal yolu mutlaka bulur.</p>
    `},{id:"eight-dir-and-jps-rules",titleTr:"8 Yönlü Hareket Maliyetleri ve JPS Zorunlu Komşu Kuralları",categoryTr:"Uygulama Detayları",summaryTr:"Düz=1, Çapraz=√2 geometrisi ve bu projedeki iki köşe politikasının JPS karşılıkları.",bodyHtml:`
      <p>8 yönlü birim ızgarada yatay/dikey komşuya geçiş maliyeti <code>1</code>, çapraz komşuya geçiş maliyeti Pisagor teoremi gereği <code>√2 ≈ 1.41421356</code>’dır. İki düğüm arasındaki en keskin tutarlı sezgisel <strong>Octile mesafesi</strong>dir.</p>
      <h4>Köşe Politikası ve JPS Varyantları (Bu Projede İkisi de Desteklenir)</h4>
      <ul>
        <li><strong>Sıkı Köşe Kesme Yasak (<code>cornerPolicy = 'never'</code> — Varsayılan):</strong> Çapraz <code>(dx, dy)</code> adımı yalnızca hedef hücre <em>ve</em> iki dikey/yatay bitişik köşe hücresinin üçü birden geçilebilir ise yasaldır. Bu kuralda çapraz varışta zorunlu komşu oluşmaz; düz <code>(dx, 0)</code> hareketinde ise arkadaki çapraz hücre <code>(x−dx, y±1)</code> engel ve yan hücre <code>(x, y±1)</code> açıksa yan hücre (ve geçilebilirse ileri çapraz) zorunludur.</li>
        <li><strong>AAAI-11 Orijinal Köşe Kuralı (<code>cornerPolicy = 'aaai11'</code>):</strong> Harabor &amp; Grastien (2011) Şekil 2(b) ve 2(d) ile birebir aynıdır; hedef hücre geçilebilir olduğu sürece köşe etrafından çapraz geçilebilir. Düz harekette <code>(x, y±1)</code> engelse <code>(x+dx, y±1)</code>, çapraz harekette <code>(x−dx, y)</code> engelse <code>(x−dx, y+dy)</code> zorunludur.</li>
      </ul>
      <p>Her iki köşe politikası da Vitest test paketimizde toplam <strong>2.500 rastgele harita</strong> üzerinde Dijkstra referans maliyetine karşı birebir doğrulanmıştır.</p>
    `}],je=[{id:1,topic:"Dijkstra",questionTr:"Dijkstra algoritması neden negatif kenar ağırlıklarında başarısız olabilir?",answerTr:"Dijkstra bir düğümü kesinleşenler kümesine (Küme A) aldığında, sonraki adımlarda birikimli maliyetin asla azalmayacağını varsayar. Negatif bir kenar, daha önce kesinleştirilmiş bir düğüme sonradan daha ucuz bir yol oluşturarak bu değişmezi bozar.",sourceRef:"Dijkstra (1959), s. 270"},{id:2,topic:"Dijkstra",questionTr:"Dijkstra’nın 1959 makalesinde ele aldığı iki problem nedir?",answerTr:"Problem 1, n düğümü minimum toplam uzunlukla bağlayan kapsayan ağaçtır (MST — s. 269). Problem 2 ise verilen P ve Q düğümleri arasındaki en kısa yoldur (s. 270).",sourceRef:"Dijkstra (1959), s. 269–270"},{id:3,topic:"Dijkstra",questionTr:"Dijkstra yönlü (directed) graflarda çalışır mı?",answerTr:"Evet. Dijkstra makalesinin 270. sayfasındaki Remark 1’de kenar uzunluğunun gidiş yönüne bağlı olduğu durumlarda da yöntemin aynen uygulanabileceğini açıkça belirtir.",sourceRef:"Dijkstra (1959), s. 270, Remark 1"},{id:4,topic:"Dijkstra",questionTr:"Orijinal 1959 makalesinde hangi veri yapısı kullanılıyor?",answerTr:"Orijinal makalede heap kullanılmaz; düğümler A, B, C kümelerine, kenarlar I, II, III kümelerine ayrılır ve en fazla n−1 kenar bellekte tutulur. İkili yığın (Binary Heap) ve Fibonacci yığını modern optimizasyonlardır.",sourceRef:"Dijkstra (1959), s. 270–271"},{id:5,topic:"A*",questionTr:"A* algoritmasının 1968 makalesindeki temel bilimsel yeniliği nedir?",answerTr:"Önceki çalışmalar ya kesin çözüm veren ama yavaş matematiksel yöntemler ya da hızlı ama garantisiz sezgisel yöntemlerdi. Hart, Nilsson ve Raphael sezgisel alan bilgisini biçimsel graf aramasına entegre ederek optimalite ve minimum genişletme teoremlerini kanıtladılar.",sourceRef:"Hart, Nilsson & Raphael (1968), s. 100–101"},{id:6,topic:"A*",questionTr:"A*’ta kabul edilebilirlik (admissibility) ve tutarlılık (consistency) arasındaki fark nedir?",answerTr:"Kabul edilebilirlik her düğümde h(n) ≤ h*(n) şartıdır ve optimal yolu garanti eder. Tutarlılık ise her kenarda h(m) ≤ c(m,n) + h(n) üçgen eşitsizliğidir; tutarlılık varsa kapalı bir düğümün maliyeti kesindir ve hiç yeniden açılmaz.",sourceRef:"Hart et al. (1968), Teorem 1 (s. 103) & Lemma 2 (s. 104)"},{id:7,topic:"A*",questionTr:"Sezgisel fonksiyon gerçek maliyeti aşarsa (overestimation) ne olur?",answerTr:"Algoritma kabul edilebilirliğini kaybeder; daha hızlı sonlanabilir ama optimal (en düşük maliyetli) yolu bulma garantisi ortadan kalkar (ör. 8 yönlü ızgarada Manhattan kullanmak veya Weighted A*).",sourceRef:"Hart et al. (1968), Bölüm IV.B, s. 107"},{id:8,topic:"A*",questionTr:"h(n) = 0 seçildiğinde A* ile Dijkstra tamamen aynı mı çalışır?",answerTr:"Öncelik değeri f(n) = g(n) + 0 = g(n) olduğu için öncelik sıralaması özdeştir. Aynı eşitlik çözümleme (tie-breaking) ve komşu tarama sırası kullanıldığında genişletilen düğüm dizisi birebir aynıdır.",sourceRef:"Hart et al. (1968), Bölüm IV.A, s. 106"},{id:9,topic:"A*",questionTr:"A* neden aynı bilgiye sahip tüm kabul edilebilir algoritmalar arasında optimal verimlidir?",answerTr:"Teorem 2 ve 3’e göre tutarlı bir h ile A*’ın f(n) < f* sağlayan her düğümü genişletmesi zorunludur; daha az düğüm genişleten herhangi bir algoritma, o düğüm üzerinden daha kısa bir yol çıkabilecek bir graf örneğinde optimaliteyi kaybeder (kritik f(n)=f* eşitlikleri hariç).",sourceRef:"Hart et al. (1968), Teorem 2–3, s. 105–106"},{id:10,topic:"A*",questionTr:"Daha güçlü (daha büyük ama kabul edilebilir) bir sezgisel her zaman toplam çalışma süresini azaltır mı?",answerTr:"Her zaman değil. Hart ve arkadaşları (s. 107) sezgisel fonksiyonun kendisini hesaplamanın maliyeti yüksekse, daha az düğüm genişletilmesine rağmen toplam CPU süresinin artabileceğini özellikle belirtirler.",sourceRef:"Hart et al. (1968), Bölüm IV.B, s. 107"},{id:11,topic:"A*",questionTr:"8 yönlü ızgarada neden Manhattan mesafesi kabul edilebilir değildir?",answerTr:"Bir çapraz adımın gerçek maliyeti √2 ≈ 1,414 iken Manhattan mesafesi |Δx| + |Δy| = 2 tahmin eder. Tahmin gerçek maliyeti aştığı için kabul edilebilirlik bozulur; bunun yerine Octile veya Öklid kullanılmalıdır.",sourceRef:"Harabor & Grastien (2011), s. 2"},{id:12,topic:"JPS",questionTr:"Yol simetrisi (path symmetry) nedir ve neden A*’ı yavaşlatır?",answerTr:"Aynı başlangıç ve hedef arasında aynı uzunlukta olup yalnızca hareket sıralaması değişen (ör. sağ-çapraz vs. çapraz-sağ) çok sayıda eşdeğer yolun bulunmasıdır. A* bu ara hücreleri açık listeye koyup genişleterek fazladan iş yapar.",sourceRef:"Harabor & Grastien (2011), s. 1"},{id:13,topic:"JPS",questionTr:"JPS ara hücreleri gerçekten hiç kontrol etmeden mi atlar?",answerTr:"Hayır! Bu yaygın bir yanılgıdır. JPS’nin jump() fonksiyonu düz ve çapraz doğrular boyunca ara hücreleri sırayla kontrol eder; asıl kazanç bu hücrelerin Open Set yığınına eklenmemesi ve düğüm olarak genişletilmemesidir.",sourceRef:"Harabor & Grastien (2011), Algoritma 2, s. 3"},{id:14,topic:"JPS",questionTr:"Zorunlu komşu (forced neighbor) nedir?",answerTr:"Doğal komşu olmayan ama yanındaki bir engel nedeniyle ebeveynden x’e uğramadan kendisine daha kısa veya eşit bir alternatif yol kalmayan komşudur. Bu komşu budanırsa optimal yol kaybolabilir.",sourceRef:"Harabor & Grastien (2011), Tanım 1, s. 3"},{id:15,topic:"JPS",questionTr:"Bir hücrenin sıçrama noktası (jump point) olması için hangi 3 koşuldan biri yeterlidir?",answerTr:"(1) Hücrenin hedef olması, (2) en az bir zorunlu komşusunun bulunması, veya (3) çapraz hareket sırasında yatay ya da dikey alt-taramada 1. veya 2. koşulu sağlayan bir sıçrama noktası keşfetmesi.",sourceRef:"Harabor & Grastien (2011), Tanım 2, s. 3"},{id:16,topic:"JPS",questionTr:'JPS’nin optimalite kanıtındaki "diagonal-first" yol ne işe yarar?',answerTr:"Herhangi bir optimal yolun eşit uzunlukta, düz-sonra-çapraz dönüşleri mümkün olduğunca çapraz-sonra-düz haline getirilmiş eşdeğeridir. Yazarlar bu eşdeğer yoldaki her dönüş noktasının mutlaka bir sıçrama noktası olduğunu göstererek JPS’nin optimalitesini kanıtlar.",sourceRef:"Harabor & Grastien (2011), Tanım 4, Lemma 1 & Teorem 1, s. 4"},{id:17,topic:"JPS",questionTr:"2011 makalesindeki Tablo 1’de Baldur’s Gate için 215,36 kat yazıyor; JPS 215 kat daha mı hızlı?",answerTr:"Hayır! Tablo 1 çalışma süresi değil, A*’a göre düğüm genişletme azalma oranıdır. Aynı haritada Şekil 4’teki gerçek arama süresi hızlanması yaklaşık 25–30 kattır; çünkü her sıçrama genişletmesi ızgara taraması içerdiği için tek başına daha uzun sürer.",sourceRef:"Harabor & Grastien (2011), s. 5, Tablo 1 & Şekil 4"},{id:18,topic:"JPS",questionTr:"JPS’nin HPA* ve Swamps gibi yöntemlere kıyasla en belirgin avantajı nedir?",answerTr:"HPA* ön işleme ve ek bellek gerektirir, üstelik optimal yolu garanti etmez. Swamps da harita ayrıştırması gerektirir. JPS ise tamamen çevrimiçidir (ön işleme 0), ek bellek kullanmaz ve optimal yolu korur.",sourceRef:"Harabor & Grastien (2011), s. 1, 5–6"},{id:19,topic:"JPS",questionTr:"JPS ağırlıklı arazi (ör. bataklık maliyeti = 3, yol maliyeti = 1) olan haritalarda çalışır mı?",answerTr:"Standart JPS (2011) çalışmaz; çünkü simetri budama kuralları her adımın homojen (uniform-cost) olduğu varsayımına dayanır. Uygulamamızda farklı arazi maliyeti veya 4 yönlü hareket seçildiğinde JPS açıkça uyumsuz olarak işaretlenir.",sourceRef:"Harabor & Grastien (2011), s. 2"},{id:20,topic:"JPS",questionTr:"Köşe kesme yasağı (no corner cutting) JPS kurallarını nasıl değiştirir?",answerTr:"Sıkı köşe kesme yasağında çapraz adım için iki dikey/yatay komşu da açık olmalıdır. Bu nedenle çapraz varışta zorunlu komşu oluşmaz; düz harekette ise engel köşesi geçildikten hemen sonraki hücrede dik komşu (ve ileri çapraz) zorunlu hale gelir.",sourceRef:"Harabor & Grastien (2011, 2014) — Uygulama Dokümantasyonu"},{id:21,topic:"Deney ve Doğrulama",questionTr:"Simülasyon animasyonlarının performans ölçümlerini bozmasını nasıl engellediniz?",answerTr:"Algoritma motoru ile görselleştirme tamamen ayrıştırılmıştır. Süre ölçümleri olay kaydı ve DOM/Canvas çizimi kapalıyken saf hesaplama üzerinde ısınma turları ve çoklu tekrarların medyanı alınarak yapılır.",sourceRef:"Proje Mimarisi — src/algorithms/index.ts"},{id:22,topic:"Deney ve Doğrulama",questionTr:"JPS ve A* uygulamalarınızın gerçekten hatasız ve optimal olduğunu nasıl doğruladınız?",answerTr:"Vitest otomatik test paketinde başlangıç=hedef, ulaşılamaz hedef, dar koridorlar, çapraz köşe durumları ve her iki köşe politikasında toplam 2.500 tekrarlanabilir rastgele harita üzerinde A* ve JPS maliyetleri Dijkstra referansına karşı doğrulanmış ve dönen her yol adım adım geçerlilik testinden geçirilmiştir.",sourceRef:"tests/algorithms.test.ts & tests/random-maps.test.ts"}];function Fa(t,e){let a="theory",i="Tümü",r="";t.innerHTML=`
    <div class="appendix-view">
      <div class="view-header">
        <div>
          <h2>📚 Teknik Ek Bölüm (Ana 25 Sayfa Dışında)</h2>
          <p>Sözde kodlar, veri yapıları, karmaşıklık analizi, optimalite gerekçeleri, makale derinlemesine incelemesi ve ${je.length} olası öğretim üyesi sorusu.</p>
        </div>
        <div class="inline-btn-group">
          <button type="button" class="btn btn-primary btn-sm" data-atab="theory">Teori &amp; Karmaşıklık</button>
          <button type="button" class="btn btn-sm" data-atab="pseudocode">Sözde Kodlar</button>
          <button type="button" class="btn btn-sm" data-atab="papers">Makale İncelemesi</button>
          <button type="button" class="btn btn-sm" data-atab="qa">Soru &amp; Cevap (${je.length})</button>
        </div>
      </div>

      <div class="appendix-body" data-role="appendix-body"></div>
    </div>
  `;const l=t.querySelector('[data-role="appendix-body"]'),n=()=>{l.innerHTML=`
      <div class="appendix-sections-list">
        ${Ka.map(s=>`
          <article class="appendix-card" id="app-${s.id}">
            <div class="ac-head">
              <span class="quiz-tag">${s.categoryTr}</span>
              <h3>${s.titleTr}</h3>
            </div>
            <p class="ac-summary">${s.summaryTr}</p>
            <div class="ac-body">${s.bodyHtml}</div>
          </article>`).join("")}
      </div>
    `,e&&l.querySelector(`#app-${e}`)?.scrollIntoView({behavior:"smooth",block:"start"})},u=()=>{const s=[re.dijkstra,re.astar,re.jps];l.innerHTML=`
      <div class="pseudo-3grid">
        ${s.map(m=>`
          <article class="appendix-card">
            <h3>${m.titleTr}</h3>
            <p class="ac-summary">${m.sourceRef}</p>
            <pre class="appendix-code">${m.lines.join(`
`)}</pre>
          </article>`).join("")}
      </div>
    `},c=()=>{const s=[ae.dijkstra,ae.astar,ae.jps];l.innerHTML=`
      <div class="appendix-sections-list">
        ${s.map(m=>`
          <article class="appendix-card" style="border-left:5px solid ${m.accentColor}">
            <div class="ac-head">
              <span class="quiz-tag">${m.year} • ${m.officialPublisher}</span>
              <h3>${m.originalTitle}</h3>
            </div>
            <p class="ac-summary"><strong>${m.authors}</strong> — ${m.venue}, ${m.pages} | DOI: <code>${m.doi}</code></p>
            <p><strong>Türkçe Başlık:</strong> ${m.turkishTitle}</p>
            <p><strong>Amaç:</strong> ${m.purposeTr}</p>
            <p><strong>Yaklaşım:</strong> ${m.approachTr}</p>
            <p><strong>Katkı:</strong> ${m.contributionTr}</p>
            <p><strong>Sonuçlar:</strong> ${m.resultsTr}</p>
            <p><strong>Sınırlılıklar:</strong> ${m.limitationsTr}</p>
            <h4>Doğrulanmış Makale Referansları</h4>
            <ul class="ref-list">${m.keyCitationsTr.map(k=>`<li>${k}</li>`).join("")}</ul>
            <div class="inline-btn-group mt-sm">
              <a href="${m.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">🔗 Resmî Yayın (${m.officialPublisher})</a>
              <a href="${m.doiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-xs">🌐 DOI: ${m.doi}</a>
            </div>
          </article>`).join("")}
      </div>
    `},d=()=>{const s=["Tümü","Dijkstra","A*","JPS","Deney ve Doğrulama"],m=je.filter(p=>{const b=i==="Tümü"||p.topic===i,h=r.trim().toLowerCase(),y=!h||p.questionTr.toLowerCase().includes(h)||p.answerTr.toLowerCase().includes(h);return b&&y});l.innerHTML=`
      <div class="qa-toolbar">
        <div class="inline-btn-group">
          ${s.map(p=>`<button type="button" class="btn btn-xs ${i===p?"btn-primary":""}" data-qa-topic="${p}">${p}</button>`).join("")}
        </div>
        <input type="search" class="qa-search" placeholder="Soru veya kavram ara..." value="${r}" data-qa-search />
      </div>

      <div class="qa-list">
        ${m.map(p=>`
          <details class="qa-item" open>
            <summary>
              <span class="quiz-tag">${p.topic}</span>
              <strong>S${p.id}. ${p.questionTr}</strong>
            </summary>
            <p>${p.answerTr}</p>
            <div class="qa-ref">Kaynak: ${p.sourceRef}</div>
          </details>`).join("")}
      </div>
    `,l.querySelectorAll("[data-qa-topic]").forEach(p=>{p.addEventListener("click",()=>{i=p.dataset.qaTopic,d()})});const k=l.querySelector("[data-qa-search]");k?.addEventListener("input",()=>{r=k.value,d();const p=l.querySelector("[data-qa-search]");p?.focus(),p?.setSelectionRange(r.length,r.length)})},o=()=>{t.querySelectorAll("[data-atab]").forEach(s=>{s.classList.toggle("btn-primary",s.dataset.atab===a)}),a==="theory"?n():a==="pseudocode"?u():a==="papers"?c():d()};return t.querySelectorAll("[data-atab]").forEach(s=>{s.addEventListener("click",()=>{a=s.dataset.atab,o()})}),o(),()=>{}}const ra="pathfinding-lab-cover-meta-v2",_e="pathfinding-lab-theme-v1",Ue={presenter:"Kutay Aydemir",studentId:"268802015",course:"İleri Algoritmalar (Yüksek Lisans)",university:"Bilgisayar Mühendisliği Bölümü",date:"2026"};function Ja(){try{const t=localStorage.getItem(ra);if(t)return{...Ue,...JSON.parse(t)}}catch{}return{...Ue}}function Ve(){const e=window.location.hash.match(/slide=(\d+)/);if(e){const a=Number(e[1]);if(a>=1&&a<=F.length)return a}return 1}function Wa(t){let e="presentation",a=Ve(),i=!1,r=!1,l=!1,n=null,u=localStorage.getItem(_e)??"dark",c=Ja(),d=null;document.documentElement.setAttribute("data-theme",u);const o=new ia;t.innerHTML=`
    <div class="app-shell mode-presentation" data-role="shell">
      <!-- Razor-thin ambient progress indicator at very top -->
      <div class="progress-rail" data-role="progress-rail">
        <div class="progress-fill" data-role="progress-fill"></div>
      </div>

      <!-- Invisible hover trigger zone at top edge (presentation mode) -->
      <div class="top-hover-zone" data-role="top-hover-zone" aria-hidden="true"></div>

      <!-- Auto-hide floating top bar (hidden by default in Presentation Mode; slides in when mouse moves to top) -->
      <header class="top-nav" data-role="top-nav">
        <div class="nav-left">
          <button type="button" class="btn btn-icon" data-act="toggle-toc" title="İçindekiler (25 Sayfa)">☰</button>
          <span class="brand-name">PATHFINDING LAB</span>
        </div>

        <nav class="mode-tabs" aria-label="Uygulama modları">
          <button type="button" class="mode-tab active" data-mode="presentation">Sunum</button>
          <button type="button" class="mode-tab" data-mode="learning">Öğrenme</button>
          <button type="button" class="mode-tab" data-mode="laboratory">Laboratuvar</button>
          <button type="button" class="mode-tab" data-mode="appendix">Teknik Ek</button>
        </nav>

        <div class="nav-right">
          <button type="button" class="btn btn-xs" data-act="open-presenter" title="İkinci ekranda senkronize konuşmacı ekranı (Kısayol: N)">🎙 Konuşmacı</button>
          <button type="button" class="btn btn-xs" data-act="reset-slide" title="Sayfadaki simülasyonu sıfırla">↺ Sıfırla</button>
          <button type="button" class="btn btn-xs" data-act="toggle-theme" title="Koyu / Açık tema">☀️</button>
          <button type="button" class="btn btn-xs" data-act="toggle-fs" title="Tam ekran (F)">⛶ Tam Ekran</button>
        </div>
      </header>

      <!-- Slide-over Table of Contents -->
      <aside class="toc-drawer hidden" data-role="toc-drawer" aria-label="İçindekiler">
        <div class="toc-head">
          <strong>İçindekiler · ${F.length} Sayfa</strong>
          <button type="button" class="btn btn-xs" data-act="close-toc">✕</button>
        </div>
        <div class="toc-list" data-role="toc-list"></div>
      </aside>

      <!-- Slide-over Academic Details Drawer (keeps slides uncluttered!) -->
      <aside class="detail-drawer hidden" data-role="detail-drawer" aria-label="Akademik Ayrıntılar">
        <div class="detail-head">
          <strong data-role="detail-title">Akademik Ayrıntılar</strong>
          <button type="button" class="btn btn-xs" data-act="close-detail">✕</button>
        </div>
        <div class="detail-body" data-role="detail-body"></div>
      </aside>

      <!-- Full-screen 16:9 Presentation Stage -->
      <main class="stage-viewport" data-role="viewport">
        <div class="slide-stage" data-role="slide-frame">
          <div class="slide-glow" aria-hidden="true"></div>
          <header class="slide-header" data-role="slide-header">
            <div class="slide-header-left">
              <span class="chapter-kicker" data-role="slide-chapter"></span>
              <h2 class="slide-title" data-role="slide-title"></h2>
            </div>
            <div class="slide-header-right" data-role="slide-header-actions"></div>
          </header>
          <div class="slide-body" data-role="slide-body"></div>
        </div>
        <div class="full-mode-host hidden" data-role="mode-host"></div>
      </main>

      <!-- Minimal Floating Bottom Navigation Dock (Exact Wireframe: < | 6 / 26 | >) -->
      <nav class="floating-dock" data-role="floating-dock" aria-label="Sayfa geçişi">
        <button type="button" class="dock-btn" data-act="prev-slide" title="Önceki sayfa (←)" aria-label="Önceki sayfa">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button type="button" class="dock-counter" data-act="dock-toc" title="İçindekiler menüsünü aç">
          <span data-role="bottom-counter">1 / ${F.length}</span>
        </button>
        <button type="button" class="dock-btn" data-act="next-slide" title="Sonraki sayfa (→)" aria-label="Sonraki sayfa">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </nav>
    </div>
  `;const s=T=>t.querySelector(T),m=s('[data-role="shell"]'),k=s('[data-role="top-nav"]'),p=s('[data-role="top-hover-zone"]'),b=s('[data-role="viewport"]'),h=s('[data-role="slide-frame"]'),y=s('[data-role="slide-header"]'),g=s('[data-role="slide-header-actions"]'),v=s('[data-role="slide-body"]'),C=s('[data-role="mode-host"]'),S=s('[data-role="toc-drawer"]'),f=s('[data-role="toc-list"]'),x=s('[data-role="detail-drawer"]'),z=s('[data-role="detail-title"]'),A=s('[data-role="detail-body"]'),$=s('[data-role="floating-dock"]'),j=s('[data-role="progress-rail"]'),w=s('[data-role="progress-fill"]'),E=s('[data-act="toggle-theme"]'),D=()=>{E.textContent=u==="dark"?"☀️ Açık":"🌙 Koyu"};D();const M=1920,B=1080,L=()=>{const T=b.clientWidth||window.innerWidth,R=b.clientHeight||window.innerHeight;if(T<=0||R<=0)return;const q=Math.min(T/M,R/B);h.style.transform=`scale(${q.toFixed(5)})`,h.style.setProperty("--stage-scale",String(q))};let H=null;typeof ResizeObserver<"u"&&(H=new ResizeObserver(()=>L()),H.observe(b)),window.addEventListener("resize",L),L();const I=()=>{n!==null&&(window.clearTimeout(n),n=null),l=!0,k.classList.add("nav-visible")},O=()=>{e==="presentation"&&(n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{!l&&!i&&k.classList.remove("nav-visible")},320))},G=T=>{e==="presentation"&&(T.clientY<=18?I():T.clientY>74&&!k.matches(":hover")&&(l=!1,O()))};window.addEventListener("mousemove",G,{passive:!0}),p.addEventListener("mouseenter",I),k.addEventListener("mouseenter",I),k.addEventListener("mouseleave",()=>{l=!1,O()});const N=(T,R)=>{z.textContent=T,A.innerHTML=R,r=!0,x.classList.remove("hidden")},P=()=>{r=!1,x.classList.add("hidden")},J={goToSlide:T=>W(T,!0),openAppendix:T=>V("appendix",T),openLab:()=>V("laboratory"),openDetail:N,setHeaderAction:(T,R)=>{g.innerHTML=T;const q=g.querySelector("button");q&&R&&q.addEventListener("click",R)},getMeta:()=>c,setMeta:T=>{c=T;try{localStorage.setItem(ra,JSON.stringify(c))}catch{}}},ne=()=>{d&&(d(),d=null)},Z=()=>{f.innerHTML=Na.map(T=>{const R=F.filter(q=>q.chapterIndex===T.index);return`
        <div class="toc-chapter">
          <div class="toc-ch-title">${T.title}</div>
          ${R.map(q=>`
            <button type="button" class="toc-item ${q.number===a?"active":""}" data-toc-slide="${q.number}">
              <span class="toc-num">${String(q.number).padStart(2,"0")}</span>
              <span>${q.title}</span>
            </button>`).join("")}
        </div>`}).join(""),f.querySelectorAll("[data-toc-slide]").forEach(T=>{T.addEventListener("click",()=>{i=!1,S.classList.add("hidden"),V("presentation"),W(Number(T.dataset.tocSlide),!0)})})},ie=()=>{ne(),P(),g.innerHTML="";const T=F[a-1]??F[0],R=T.number===1||T.number===F.length;y.classList.toggle("hidden",R),h.setAttribute("data-accent",T.accent??"neutral"),s('[data-role="slide-chapter"]').textContent=T.chapterTitle,s('[data-role="slide-title"]').textContent=T.title,s('[data-role="bottom-counter"]').textContent=`${T.number} / ${F.length}`;const q=T.number/F.length*100;w.style.width=`${q}%`;const de=s('[data-act="prev-slide"]'),sa=s('[data-act="next-slide"]');de.disabled=T.number<=1,sa.disabled=T.number>=F.length,v.innerHTML="",d=T.mount(v,J),Z(),window.location.hash!==`#slide=${T.number}`&&history.replaceState(null,"",`#slide=${T.number}`)},W=(T,R)=>{const q=Math.max(1,Math.min(F.length,T));a=q,e!=="presentation"?V("presentation"):ie(),R&&o.sendSlideChange(q)},V=(T,R)=>{e=T,P(),m.classList.toggle("mode-presentation",e==="presentation"),m.classList.toggle("mode-workspace",e!=="presentation"),e!=="presentation"?k.classList.add("nav-visible"):(l=!1,k.classList.remove("nav-visible")),t.querySelectorAll(".mode-tab").forEach(de=>{de.classList.toggle("active",de.dataset.mode===e)});const q=e==="presentation";h.classList.toggle("hidden",!q),$.classList.toggle("hidden",!q),j.classList.toggle("hidden",!q),C.classList.toggle("hidden",q),q?(C.innerHTML="",ie()):(ne(),v.innerHTML="",C.innerHTML="",e==="learning"?d=Oa(C,de=>V("appendix",de)):e==="laboratory"?d=Ra(C):e==="appendix"&&(d=Fa(C,R)))},me=()=>{o.sendSlideChange(a);const T=new URL(window.location.href);T.searchParams.set("mode","presenter"),T.hash="",window.open(T.toString(),"pathfinding_lab_presenter","width=1280,height=800,menubar=no,toolbar=no,location=no,status=no")},Ie=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};t.querySelectorAll(".mode-tab").forEach(T=>{T.addEventListener("click",()=>V(T.dataset.mode))});const Ge=()=>{i=!i,S.classList.toggle("hidden",!i)};s('[data-act="toggle-toc"]').addEventListener("click",Ge),s('[data-act="dock-toc"]').addEventListener("click",Ge),s('[data-act="close-toc"]').addEventListener("click",()=>{i=!1,S.classList.add("hidden")}),s('[data-act="close-detail"]').addEventListener("click",P),s('[data-act="open-presenter"]').addEventListener("click",me),s('[data-act="reset-slide"]').addEventListener("click",()=>{e==="presentation"?ie():V(e)}),E.addEventListener("click",()=>{u=u==="dark"?"light":"dark",document.documentElement.setAttribute("data-theme",u);try{localStorage.setItem(_e,u)}catch{}D(),e==="presentation"?ie():e==="laboratory"&&V("laboratory")}),s('[data-act="toggle-fs"]').addEventListener("click",()=>void Ie()),s('[data-act="prev-slide"]').addEventListener("click",()=>W(a-1,!0)),s('[data-act="next-slide"]').addEventListener("click",()=>W(a+1,!0));const na=T=>{if(!(T instanceof HTMLElement))return!1;const R=T.tagName;return R==="INPUT"||R==="TEXTAREA"||R==="SELECT"||T.isContentEditable?!0:!!T.closest("canvas, .sim-widget")},Ne=T=>{if(T.key==="Escape"){r?P():i&&(i=!1,S.classList.add("hidden"));return}if(!(T.ctrlKey||T.metaKey||T.altKey)&&!na(T.target)){if(T.key==="f"||T.key==="F"){T.preventDefault(),Ie();return}if(T.key==="n"||T.key==="N"){T.preventDefault(),me();return}e==="presentation"&&(T.key==="ArrowRight"?(T.preventDefault(),W(a+1,!0)):T.key==="ArrowLeft"?(T.preventDefault(),W(a-1,!0)):T.key==="Home"?(T.preventDefault(),W(1,!0)):T.key==="End"&&(T.preventDefault(),W(F.length,!0)))}};window.addEventListener("keydown",Ne);const qe=()=>{const T=Ve();T!==a&&e==="presentation"&&W(T,!0)};window.addEventListener("hashchange",qe);const la=o.subscribe(T=>{T.type==="slide_change"&&typeof T.slideNumber=="number"?W(T.slideNumber,!1):T.type==="request_state"&&o.sendSlideChange(a)});return ie(),o.sendSlideChange(a),()=>{ne(),H?.disconnect(),window.removeEventListener("resize",L),window.removeEventListener("mousemove",G),window.removeEventListener("keydown",Ne),window.removeEventListener("hashchange",qe),la(),o.destroy()}}const Ee=[{slideNumber:1,chapter:"Bölüm 1 — Temel Kavramlar",title:"Açılış",estimatedSeconds:45,goalTr:"Kendini tanıtmak, konuyu tek sade cümleyle açmak ve dinleyiciyi korkutmadan merak uyandırmak.",openingTr:"Herkese merhaba, ben Kutay Aydemir. Bugün bilgisayarların bir haritada en kısa yolu nasıl bulduğunu en temelden başlayarak adım adım inceleyeceğiz.",shortScriptTr:"Sunumumuz tek bir basit sorunun peşinden gidiyor: En kısa yolu bulma garantisini kaybetmeden, bilgisayara nasıl daha az boş iş yaptırabiliriz? Bunun cevabını üç büyük fikirle göreceğiz: 1959’da Dijkstra, 1968’de A* ve 2011’de Jump Point Search.",detailedScriptTr:"Konuyu hiç bilmeyen birinin bile rahatça takip edebileceği şekilde basitten karmaşığa ilerleyeceğiz. Her algoritmanın fikrini günlük hayattan örneklerle anlatıp hemen arkasından ekranda canlı çalıştıracağız.",visualCueTr:"1959 → 1968 → 2011 zaman çizelgesini gösterin.",actionCueTr:"Sadece Sağ Ok ile Sayfa 2’ye geçin.",transitionTr:"Peki bilgisayarların yol bulması günlük hayatımızda nerelerde karşımıza çıkıyor? Bir bakalım.",likelyQuestionTr:"Neden özellikle bu üç makaleyi seçtiniz?",shortAnswerTr:"Çünkü bu üç çalışma en kısa yolu bozmadan hızlanmanın üç temel basamağını oluşturuyor: pusulasız kesin arama (Dijkstra), pusulalı akıllı arama (A*) ve boş yollarda sıçrayarak ilerleme (JPS)."},{slideNumber:2,chapter:"Bölüm 1 — Temel Kavramlar",title:"Yol Bulma Problemi Neden Önemli?",estimatedSeconds:45,goalTr:"Yol bulmayı günlük hayattan 5 somut örnekle herkesin kafasında canlandırmak.",openingTr:'Telefonumuzda navigasyonu açtığımızda ya da bir oyunda karaktere "şuraya git" dediğimizde arkada hep aynı soru sorulur.',shortScriptTr:"Navigasyondan oyunlara, depo robotlarından kargo lojistiğine ve internet paketlerine kadar her yerde engellerin etrafından en iyi rotayı bulmamız gerekiyor. Biz gözümüzle küçük bir haritada yolu hemen görürüz; ama bilgisayar haritayı yukarıdan tek bakışta göremez, adım adım denemek zorundadır.",detailedScriptTr:"Şehir haritaları milyonlarca sokaktan, oyun haritaları yüz binlerce kareden oluşur. Bu yüzden hem doğru yolu bulan hem de bunu milisaniyeler içinde yapan algoritmalara ihtiyaç duyarız.",visualCueTr:"Sağdaki engelli haritayı işaret edin.",actionCueTr:'"Alternatif Rotaları Göster" düğmesine tıklayın.',transitionTr:"Peki bilgisayar bir şehir haritasını kendi hafızasında nasıl görür? En basit modelle başlayalım: Graf.",likelyQuestionTr:"Neden rastgele bir yol bulmak yetmiyor?",shortAnswerTr:"Lojistikte ve robotikte fazladan mesafe doğrudan zaman ve enerji kaybıdır; oyunlarda ise karakterlerin dolambaçlı gitmesi yapay ve hatalı görünür."},{slideNumber:3,chapter:"Bölüm 1 — Temel Kavramlar",title:"Graf Nedir?",estimatedSeconds:55,goalTr:"Graf kavramını teknik jargona boğmadan şehir-yol benzetmesiyle 30 saniyede öğretmek.",openingTr:"Graf kelimesi kulağa teknik gelebilir ama aslında çok basit bir harita çizimidir.",shortScriptTr:'Haritadaki her şehre veya kavşağa "düğüm" diyoruz. İki şehri bağlayan yola "kenar", o yolun üzerindeki mesafe ya da süre sayısına da "ağırlık" diyoruz. Yeşil başladığımız yer, kırmızı gitmek istediğimiz yer. Yollardan birinde trafik artarsa — yani üzerindeki sayı büyürse — en iyi rota da anında değişir.',detailedScriptTr:"Az sonra göreceğimiz kareli ızgara haritalar da aslında her karenin komşu karelere bağlı olduğu çok düzenli birer graftır.",visualCueTr:"Noktaları, çizgileri ve kutucuk içindeki sayıları işaret edin.",actionCueTr:"C–E kenarına tıklayıp kaydırıcıyla sayıyı artırın, yeşil yolun değiştiğini gösterin.",transitionTr:"Yolların üzerinde sayılar olduğuna göre, çok önemli bir tuzağa dikkat etmeliyiz.",likelyQuestionTr:"Tek yönlü yollar (yönlü graflar) destekleniyor mu?",shortAnswerTr:"Dijkstra (1959, Remark 1) ve A* (1968) yönlü graflarda doğrudan çalışır; JPS ise yönsüz standart ızgara haritalar içindir."},{slideNumber:4,chapter:"Bölüm 1 — Temel Kavramlar",title:"Az Adım ≠ En Düşük Maliyet",estimatedSeconds:50,goalTr:"En az kavşaktan geçmenin her zaman en ucuz veya en hızlı yol olmadığını canlı göstermek.",openingTr:"Günlük hayatta hepimiz yaşamışızdır: bazen daha az kavşaklı yol trafik yüzünden çok daha uzun sürer.",shortScriptTr:'Burada A yolu sadece 2 adım ama maliyeti 2 + 8 = 10. B yolu yine 2 adım ve 4 + 3 = 7. C yolu ise 3 adım atmasına rağmen 2 + 2 + 2 = 6 ile en ucuz yol oluyor. Yani bilgisayarın amacı "en az adım atmak" değil, toplam maliyeti en küçük yapmaktır.',detailedScriptTr:"1968 A* makalesinde (s. 106) bu ayrım özellikle vurgulanır: sadece adım sayısına bakan basit algoritmalar ağırlıklı haritalarda yanılır.",visualCueTr:"Sağdaki 3 rota kartındaki toplamları (10, 7, 6) gösterin.",actionCueTr:'Bir ağırlığı kaydırıcıyla değiştirip "En Uygun" etiketinin yer değiştirdiğini gösterin.',transitionTr:"Peki elimizde farklı yol bulma yöntemleri varsa, hangisinin daha iyi olduğunu nereden anlayacağız?",likelyQuestionTr:"Bütün yolların ağırlığı 1 olursa ne olur?",shortAnswerTr:"Tüm kenarlar eşit maliyetliyse en az adımlı yol zaten en ucuz yoldur ve basit genişlik öncelikli arama (BFS) da yeterli olur."},{slideNumber:5,chapter:"Bölüm 1 — Temel Kavramlar",title:"Başarıyı Nasıl Ölçeriz?",estimatedSeconds:50,goalTr:"Algoritmaları kıyaslarken bakacağımız 4 basit ölçütü tanıtmak.",openingTr:"Bir yol bulma algoritmasını değerlendirirken dört basit soru sorarız.",shortScriptTr:"Bir: Gerçekten en ucuz yolu buluyor mu? İki: Bulduğu yolun maliyeti kaç? Üç: Hedefi bulana kadar kaç farklı noktayı boşuna denedi? Dört: Bilgisayar bu kararı kaç milisaniyede verdi? Burada tek bir kritik nokta var: en kısa yolu bulmak başka şey, o yolu en kısa sürede hesaplamak başka şeydir.",detailedScriptTr:"Bazen bir algoritma çok az noktada durur ama her noktada biraz daha fazla hesap yapar. Sunumun sonunda bu farkı gerçek sayılarla çok net göreceğiz.",visualCueTr:'01–04 kartlarını ve alttaki "En Kısa Yolu Bulmak ≠ En Kısa Sürede Hesaplamak" şeridini gösterin.',actionCueTr:"Hızlıca anlatıp Dijkstra bölümüne geçin.",transitionTr:"Temelimiz tamamen hazır! Şimdi 1959’a gidip ilk büyük fikri, Dijkstra’yı tanıyalım.",likelyQuestionTr:"Zaman karmaşıklığı açısından temel fark nedir?",shortAnswerTr:"İkili yığın (Binary Heap) ile Dijkstra ve tutarlı A* en kötü durumda O((|V|+|E|) log |V|) zaman ve O(|V|) bellek kullanır; pratik fark kaç düğümü gerçekten genişlettiklerinden doğar."},{slideNumber:6,chapter:"Bölüm 2 — Dijkstra",title:"1959: İlk Akademik Makale",estimatedSeconds:55,goalTr:"Dijkstra (1959) makalesini sade biçimde tanıtmak ve Problem 2 odağını vermek.",openingTr:"İlk durağımız 1959 yılı. Hollandalı bilgisayar bilimci Edsger Dijkstra sadece 3 sayfalık ama tarih yazan bir makale yayımladı.",shortScriptTr:"Makale aslında iki problemi çözer: birincisi tüm şehirleri en az kabloyla bağlamak, ikincisi ise sayfa 270’te bizim asıl konumuz olan P noktasından Q noktasına en ucuz yolu bulmak. Fikri çok sadedir: suya taş attığınızda dalga nasıl merkezden dışa doğru büyürse, Dijkstra da en yakın yerlerden başlayarak adım adım dışa açılır.",detailedScriptTr:"Dijkstra’nın büyük katkısı, haritadaki bütün yolları tek seferde sıralamadan, negatif yol maliyeti olmadığı sürece kesin en kısa yolu garanti etmesidir.",visualCueTr:"Sol taraftaki 1959 orijinal makale kapağını ve sağdaki Problem 2 kutusunu gösterin.",actionCueTr:'Gerekirse sağ üstteki "+ Makale Detayları" düğmesinin varlığını belirtin.',transitionTr:'Peki bu "su dalgası" mantığı adım adım nasıl işliyor? Çok küçük bir örnekte gözümüzle görelim.',likelyQuestionTr:"1959 makalesinde Binary Heap var mıydı?",shortAnswerTr:"Hayır, orijinal makale düğümleri A, B, C kümelerine ayırır (s. 270). Binary Heap ve Fibonacci Heap hızlandırmaları sonradan eklenmiştir."},{slideNumber:7,chapter:"Bölüm 2 — Dijkstra",title:"Dijkstra’nın Temel Düşüncesi",estimatedSeconds:75,goalTr:"Hiç bilmeyen birine Dijkstra’nın 3 kuralını küçük bir haritada adım adım göstermek.",openingTr:"Dijkstra’yı anlamak için sadece 3 basit kural bilmek yeterli.",shortScriptTr:'Başlangıç noktamız P’ye mesafemiz 0; diğer yerlerin mesafesini henüz bilmediğimiz için sonsuz yazıyoruz. Her adımda henüz kesinleşmemiş yerler arasında en ucuz olana gidiyoruz. Gittiğimiz yerden komşularına bakıyoruz: "Buradan geçersem daha ucuz oluyor mu?" Evetse eski sayıyı silip yenisini yazıyoruz — buna gevşetme diyoruz. Mesela R1 önce 4’tü, ama R2 üzerinden 2 + 1 = 3 çıktı ve hemen güncellendi!',detailedScriptTr:"Hedef Q en ucuz seçenek olarak sıradan çıktığı anda ondan daha ucuz başka bir yol kalamayacağı kesinleşir ve algoritma durur.",visualCueTr:"Soldaki grafikte mavi (kesinleşen) ve sarı (sıradaki) düğümleri, sağdaki tabloyla birlikte işaret edin.",actionCueTr:'"Sonraki ▶" tuşuna 4–5 kez basarak R1’in 4’ten 3’e düşmesini gösterin, sonra "Oynat" ile bitirin.',transitionTr:"Küçük örnek çok netti. Şimdi aynı algoritmayı gerçek bir kareli haritada canlı izleyelim.",likelyQuestionTr:"Neden hedefi ilk gördüğümüzde değil de kesinleştiğinde duruyoruz?",shortAnswerTr:"Çünkü ilk bulduğumuz yol daha pahalı olabilir — tıpkı R1’i önce 4 bulup sonra 3’e düşürmemiz gibi. Hedef ancak sıradaki en ucuz seçenek olduğunda en kısa yol kesinleşir."},{slideNumber:8,chapter:"Bölüm 2 — Dijkstra",title:"Dijkstra Canlı Uygulaması",estimatedSeconds:70,goalTr:"Dijkstra’nın hedefe bakmadan her yöne su dalgası gibi yayıldığını gözle göstermek.",openingTr:"İşte gerçek Dijkstra algoritması engelli bir haritada canlı çalışıyor.",shortScriptTr:"Başlattığımızda mavi alanın başlangıçtan dışarıya doğru bir su dalgası gibi her yöne eşit yayıldığını görüyoruz. Dikkat edin: hedef sağ tarafta olmasına rağmen algoritma sola, yukarıya, yani hedefin tam tersine de bakıyor. Çünkü elinde bir pusula yok. Ama sonunda bulduğu yeşil yol kesinlikle en kısa yol.",detailedScriptTr:"Alttaki tek satırlık canlı alt yazıda her adımda algoritmanın tam olarak ne karar verdiğini okuyabiliyoruz.",visualCueTr:"Mavi dalganın hedefle alakasız sol bölgeleri dolduruşunu ve alttaki canlı alt yazıyı gösterin.",actionCueTr:'"▶ Başlat"a basın; izledikten sonra isterseniz "⏭ Son" ile tamamlayın.',transitionTr:"Gözümüzle gördük: doğru yolu kesin buluyor ama çok fazla boş yere bakıyor. Bunu özetleyelim.",likelyQuestionTr:"Çapraz gidişlerin maliyeti kaç alınıyor?",shortAnswerTr:"Düz kare geçişi 1, çapraz geçiş Pisagor gereği √2 (yaklaşık 1,41) maliyetindedir."},{slideNumber:9,chapter:"Bölüm 2 — Dijkstra",title:"Dijkstra: Güçlü Yönler ve Sınır",estimatedSeconds:45,goalTr:"Dijkstra’yı tek cümlede özetleyip A*’a doğal merak köprüsü kurmak.",openingTr:'Özetle Dijkstra çok güvenilir ama biraz "kör" bir rehber gibidir.',shortScriptTr:"Negatif yol ücreti yoksa her zaman en ucuz yolu kesin bulur ve her türlü haritada çalışır. Tek büyük eksiği pusulasının olmamasıdır: hedef sağdayken sola da eşit emek harcar. Peki soralım: Hedefin hangi yönde olduğunu bilseydik, yani elimize bir pusula alsaydık ne olurdu?",detailedScriptTr:"İşte bu soru bizi 9 yıl sonraya, 1968 yılındaki A* makalesine götürüyor.",visualCueTr:"Alttaki mor geçiş sorusunu işaret edin.",actionCueTr:"Kısa bir duraklama yapıp Sayfa 10’a geçin.",transitionTr:'1968’de araştırmacılar tam olarak bu "pusula" fikrini matematiğe döktüler.',likelyQuestionTr:"Dijkstra bugün hâlâ kullanılıyor mu?",shortAnswerTr:"Evet; yön bilgisi olmayan soyut ağ yönlendirmelerinde (OSPF gibi) veya tek noktadan haritadaki tüm noktalara mesafe hesaplanırken hâlâ standarttır."},{slideNumber:10,chapter:"Bölüm 3 — A*",title:"1968: İkinci Akademik Makale",estimatedSeconds:50,goalTr:'A*’ı "pusulalı Dijkstra" fikriyle 30 saniyede anlatmak.',openingTr:"1968’de Hart, Nilsson ve Raphael bugün navigasyonlarda ve oyunlarda en çok kullanılan algoritmayı, A*’ı yayımladı.",shortScriptTr:'O zamana kadar iki farklı dünya vardı: Dijkstra gibi kesin ama yavaş yöntemler ve tahmine dayalı hızlı ama bazen yanılan yöntemler. A* bu ikisini birleştirdi: Dijkstra’ya hedefi gösteren bir pusula, yani "sezgisel tahmin" ekledi. Üstelik bu tahmin gerçek mesafeyi abartmadığı sürece en kısa yol garantisinin asla bozulmayacağını kanıtladı.',detailedScriptTr:"Teorem 1 (s. 103) en kısa yol garantisini, Teorem 2 ve 3 (s. 105–106) ise aynı bilgiyi kullanan yöntemler arasında minimum düğüm açtığını kanıtlar.",visualCueTr:'"Matematiksel Arama + Sezgisel Alan Bilgisi = A*" şemasını gösterin.',actionCueTr:'Sayfa 11’e geçip bu "pusula"nın nasıl hesaplandığını gösterin.',transitionTr:'Peki bu "sezgisel tahmin", yani pusula tam olarak nasıl ölçülür? Çok basit bir örnekle bakalım.',likelyQuestionTr:"A*’daki yıldız (*) neyi simgeliyor?",shortAnswerTr:"Yazarlar algoritmanın kabul edilebilirlik ve minimum düğüm genişletme anlamındaki optimal sınıfını göstermek için A* adını vermişlerdir."},{slideNumber:11,chapter:"Bölüm 3 — A*",title:"Heuristic (Sezgisel Tahmin) Nedir?",estimatedSeconds:65,goalTr:"Kuş uçuşu mesafe benzetmesiyle Manhattan, Öklid ve Octile’ı hiç bilmeyene kavratmak.",openingTr:"İki şehir arasında haritaya cetvelle düz bir çizgi çekerseniz — yani kuş uçuşu ölçerseniz — gerçek kara yolu bundan asla kısa olamaz.",shortScriptTr:'İşte A*’ın pusulası budur: bulunduğumuz kareden hedefe "en az ne kadar yol kaldı?" tahmini. Kareli bir haritada üç yaygın cetvel vardır: sadece dik gidebiliyorsak Manhattan, düz çizgi çekersek Öklid, çapraz da gidebiliyorsak ızgaraya en tam oturan Octile mesafesi. Gerçek mesafeyi aşmadığı için A*’ı asla yanıltmaz.',detailedScriptTr:"1968 makalesinin 101. sayfasında yazarlar tam olarak bu şehirler arası kuş uçuşu (airline distance) örneğini verirler. 8 yönlü harekette Manhattan gerçek mesafeyi aşabileceği için biz tutarlı olan Octile’ı kullanıyoruz.",visualCueTr:"Izgara üzerindeki sarı (Manhattan), mavi (Öklid) ve yeşil (Octile) çizgileri gösterin.",actionCueTr:"Izgarada başka bir kareye tıklayıp üç sayının anında değiştiğini gösterin.",transitionTr:"Artık elimizde iki sayı var: şimdiye kadar yürüdüğümüz yol ve hedefe kalan tahmin. A* bunları nasıl birleştiriyor?",likelyQuestionTr:"8 yönlü haritada neden Öklid yerine Octile tercih ediyoruz?",shortAnswerTr:"İkisi de güvenlidir (gerçek mesafeyi aşmaz), ama Octile 8 yönlü ızgaranın gerçek adım geometrisine daha yakın bir tahmin verdiği için A* daha az kare dener."},{slideNumber:12,chapter:"Bölüm 3 — A*",title:"A* Formülü",estimatedSeconds:65,goalTr:"f(n) = g(n) + h(n) formülünü günlük yolculuk örneğiyle akılda kalıcı yapmak.",openingTr:"A*’ın bütün sırrı tek bir basit toplama işlemidir: f eşittir g artı h.",shortScriptTr:"Bunu bir araba yolculuğu gibi düşünün. g(n) şimdiye kadar kat ettiğiniz mesafe — diyelim 4 km geldiniz. h(n) hedefe kuş uçuşu kalan tahmin — diyelim 6 km kaldı. İkisini topluyorsunuz: bu yoldan giderseniz toplam en az 10 km tutacak. A* elindeki aday yollar arasında bu toplamı en küçük olanı seçer. Gördüğünüz gibi Aday B biraz daha yürümüş ama hedefe çok yakın olduğu için toplamı 9 çıkıyor ve A* onu seçiyor.",detailedScriptTr:"Orijinal 1968 makalesinde tahmin oldukları için şapkalı f̂, ĝ, ĥ yazılır (Denklem 2, s. 102); bugün sade olarak f = g + h diyoruz.",visualCueTr:"Ortadaki dev formülü ve sağdaki 3 aday çubuğunu gösterin.",actionCueTr:'g veya h kaydırıcısını biraz oynatıp "Seçilir" etiketinin nasıl değiştiğini gösterin.',transitionTr:"Şimdi bu tek formülün az önceki haritada nasıl mucize yarattığını canlı görelim.",likelyQuestionTr:"İki adayın f değeri aynı çıkarsa hangisi seçilir?",shortAnswerTr:"Genellikle hedefe daha yakın olan (h değeri küçük olan) seçilir. Dijkstra ile birebir kıyas yaparken ise aynı eşitlik kuralını kullanırız."},{slideNumber:13,chapter:"Bölüm 3 — A*",title:"A* Canlı Uygulaması",estimatedSeconds:65,goalTr:"Aynı haritada A*’ın hedefe nasıl odaklandığını gözle göstermek.",openingTr:"Karşımızda az önce Dijkstra’yı çalıştırdığımız haritanın birebir aynısı var.",shortScriptTr:"Başlattığımızda büyük farkı anında görüyoruz: mavi alan artık her yöne değil, bir ok gibi doğrudan hedefe doğru ilerliyor. Engelle karşılaşınca sadece gerektiği kadar etrafından dolanıyor, arkadaki boş alanlara hiç girmiyor. Ve üstteki sayılara bakın: bulduğu yeşil yolun maliyeti Dijkstra ile kuruşu kuruşuna aynı, ama baktığı kare sayısı üçte birine düştü!",detailedScriptTr:'İsterseniz sağ üstteki "g, h, f Küçük Harita" düğmesiyle her karenin içindeki sayıları da doğrudan görebilirsiniz.',visualCueTr:"Mavi alanın sadece hedef yönüne odaklanmasını ve Maliyet = 21.14 eşitliğini gösterin.",actionCueTr:'"▶ Başlat"a basın; bitince Genişletilen sayısını (68 vs Dijkstra’nın 223’ü) vurgulayın.',transitionTr:"Peki Dijkstra ile A* gerçekten iki apayrı şey mi, yoksa A* sadece pusula takılmış Dijkstra mı? Hemen kanıtlayalım.",likelyQuestionTr:"A* her zaman Dijkstra’dan hızlı mıdır?",shortAnswerTr:"Çoğu haritada çok daha az düğüm açar, ama hedefe bakan derin bir U-engelinde tuzağa çekilebilir ya da çok küçük graflarda tahmin hesabı ek yük oluşturabilir."},{slideNumber:14,chapter:"Bölüm 3 — A*",title:"Dijkstra ve A* İlişkisi",estimatedSeconds:65,goalTr:"h = 0 yapınca A*’ın birebir Dijkstra’ya dönüştüğünü canlı kanıtlamak.",openingTr:"İki algoritmayı yan yana koyduk. Şimdi çok güzel bir deney yapalım.",shortScriptTr:'Önce normal halde ikisini birlikte çalıştırıyoruz: solda Dijkstra 223 kareye bakarken sağda A* sadece 68 karede aynı yolu buluyor. Şimdi üstteki "Pusulayı kapat: h(n) = 0" kutusunu işaretleyelim ve tekrar çalıştıralım. Bakın: pusulayı kapattığımız anda A* ile Dijkstra birebir aynı 223 kareyi, aynı sırayla açıyor! Yani Dijkstra aslında A*’ın pusulasız halidir.',detailedScriptTr:"Bu özdeşlik 1968 makalesinin 106. sayfasında açıkça gösterilir. Optimalite garantisi için tahminimiz gerçek kalan maliyeti asla aşmamalı ve tutarlı (üçgen eşitsizliğine uygun) olmalıdır.",visualCueTr:"İki haritanın Genişletilen sayılarını önce açık, sonra h = 0 iken yan yana gösterin.",actionCueTr:'Önce "⏭ Son", sonra "Pusulayı kapat: h(n) = 0" tikleyip tekrar "⏭ Son" yapın.',transitionTr:"A* harika bir sıçrama yaptı. Peki 2011 yılında araştırmacılar A*’ta hâlâ neyin boşa yapıldığını fark ettiler?",likelyQuestionTr:"Tutarlı (consistent) tahmin ne işe yarar?",shortAnswerTr:"Üçgen eşitsizliği sağlanıyorsa bir kareye ulaştığımızda en ucuz yol kesinleşir; kapalı kareyi sonradan tekrar açmaya gerek kalmaz (Hart et al., 1968, Lemma 2)."},{slideNumber:15,chapter:"Bölüm 4 — Jump Point Search",title:"2011: Üçüncü Akademik Makale",estimatedSeconds:50,goalTr:"JPS’nin neden doğduğunu ve ne vaat ettiğini 3 sade noktada anlatmak.",openingTr:"Son durağımız 2011 yılı: Harabor ve Grastien’in Jump Point Search, yani Sıçrama Noktası Araması makalesi.",shortScriptTr:"Oyun ve robotik haritalarının çoğu eşit maliyetli karelerden oluşur. Yazarlar şunu fark etti: A* hedefe yöneliyor ama bomboş bir odada bile her bir karede tek tek durup düşünüyor. JPS, hiçbir harita ön hazırlığı yapmadan ve sıfır ek bellek kullanarak boş alanları atlayıp sadece kritik köşelerde duruyor — üstelik yine %100 en kısa yolu bularak!",detailedScriptTr:"Önemli bir sınır: JPS yalnızca oyun ve robotikteki gibi her karenin geçiş maliyetinin eşit olduğu 8 yönlü ızgaralarda çalışır; farklı trafik ücretli şehir yollarına doğrudan uygulanamaz.",visualCueTr:'"0 Ön İşleme · 0 Ek Bellek · %100 Optimal" üçlüsünü gösterin.',actionCueTr:"Sayfa 16’ya geçip boş alanda A*’ı yavaşlatan problemi gözle gösterin.",transitionTr:'Peki A* boş bir alanda neden bu kadar fazla kareye bakmak zorunda kalıyor? "Yol simetrisi" dediğimiz şeye bakalım.',likelyQuestionTr:"JPS’den önceki hızlandırma yöntemlerinden farkı ne?",shortAnswerTr:"HPA* gibi hiyerarşik yöntemler ön işleme ve ek bellek ister, üstelik en kısa yolu garanti etmez. JPS tamamen çevrimiçi çalışır ve optimaliteyi korur."},{slideNumber:16,chapter:"Bölüm 4 — Jump Point Search",title:"Yol Simetrisi Nedir?",estimatedSeconds:55,goalTr:"Yol simetrisini boş bir tarlada yürümek kadar basit anlatmak.",openingTr:"Bomboş bir alanda S’den G’ye yürümek istediğimizi düşünelim.",shortScriptTr:"Önce 3 adım çapraz sonra 4 adım sağa gitsem yol 8,24 tutuyor. Önce 4 adım sağa sonra 3 adım çapraz gitsem yine 8,24. Aralarda zikzak çizsem yine 8,24! Sadece bu küçücük alanda bile tamamen aynı uzunlukta tam 35 farklı rota var. Klasik A* bunların hepsi eşit göründüğü için aradaki neredeyse bütün kareleri tek tek listeye koyup inceliyor. İşte buna yol simetrisi diyoruz.",detailedScriptTr:"Büyük bir oyun haritasında bu gereksiz simetrik kare sayısı on binlere ulaşır. JPS bu 35 eşdeğer yoldan sadece tek bir düzenli temsilciyi seçip gerisini budar.",visualCueTr:"Rota düğmelerine tıkladıkça yolun şeklinin değişip maliyetin hep 8.24 kaldığını gösterin.",actionCueTr:'2 farklı rota seçin, ardından "Hepsini Göster"e tıklayın.',transitionTr:"Peki JPS hangi kareleri atlayıp tam olarak nerede durması gerektiğini nasıl anlıyor?",likelyQuestionTr:"A*’ta eşitlik kırma kuralı bu sorunu tamamen çözmez mi?",shortAnswerTr:"Bir miktar azaltır ama simetrik karelerin kuyruğa eklenmesini önleyemez; JPS bu komşuları baştan budayarak kuyruğa hiç sokmaz."},{slideNumber:17,chapter:"Bölüm 4 — Jump Point Search",title:"Budama ve Sıçrama Noktaları",estimatedSeconds:75,goalTr:"Doğal komşu, zorunlu komşu ve sıçrama noktasını günlük koridor yürüyüşüyle kavratmak.",openingTr:"JPS’nin mantığını düz bir koridorda yürümek gibi düşünün.",shortScriptTr:'Eğer önünüzde hiçbir engel yoksa, yanınızdaki karelere sapmanın anlamı yoktur — çünkü onlara zaten bir adım geriden doğrudan ulaşabilirdiniz. Bu yüzden yan kareleri sileriz (budama) ve sadece dümdüz ileri bakarız. Ama yanımızda bir duvar varsa ve o duvar bir köşede bitiyorsa, artık duvarın arkasına dönebiliriz! İşte bu yeni açılan köşeye "zorunlu komşu", durup karar verdiğimiz bu kavşağa da "sıçrama noktası" diyoruz.',detailedScriptTr:"Tek önemli ayrıntı: JPS ara kareleri sihirle atlamaz, hızlı bir döngüyle gözden geçirir; asıl büyük hız kazancı, bu ara kareleri öncelik kuyruğuna ekleyip tek tek genişletmemesidir.",visualCueTr:"Şekil 2’de gri (budanan), yeşil (dümdüz) ve turuncu (engel köşesi zorunlu) kareleri gösterin; sonra Şekil 1’e tıklayın.",actionCueTr:'"Şekil 1 · Düz & Çapraz Sıçrama" sekmesine tıklayıp 10 saniye gösterin.',transitionTr:"Şimdi gerçek JPS algoritmasını haritada çalıştırıp sadece kaç tane turuncu kavşakta durduğunu görelim.",likelyQuestionTr:"Çapraz giderken neden yatay ve dikey tarama yapılıyor?",shortAnswerTr:"Çünkü hedef ya da bir engel köşesi yatay veya dikey hizada olabilir; bu kontrol yapılmazsa en kısa dönüş noktası kaçırılır (AAAI-11, Tanım 2, Koşul 3)."},{slideNumber:18,chapter:"Bölüm 4 — Jump Point Search",title:"JPS Canlı Uygulaması",estimatedSeconds:70,goalTr:"JPS’nin sadece 8 kavşakta durarak aynı yolu nasıl bulduğunu ve tıklayınca nedenini göstermek.",openingTr:"Dijkstra’da 223, A*’ta 68 kare açtığımız o aynı haritada şimdi JPS’yi çalıştırıyoruz.",shortScriptTr:"Bakın: açık mavi küçük noktalar JPS’nin hızlıca gözden geçirip listeye eklemediği ara kareler. Gerçekten durup karar verdiği yerler sadece bu birkaç turuncu elmas! Tam olarak 8 noktada durup kuruşu kuruşuna aynı 21,14 maliyetli yolu buldu. Üstelik bu turuncu elmaslardan herhangi birine tıkladığımızda, algoritmanın orada neden durduğunu hemen okuyabiliyoruz.",detailedScriptTr:"Genişletilen sayı (8) ile taranan kare sayısını (264) bilerek ayrı gösteriyoruz; böylece algoritmanın arka planda yaptığı iş tamamen şeffaf oluyor.",visualCueTr:'Turuncu elmasları ve üstteki "Genişletilen: 8" sayısını işaret edin.',actionCueTr:'"▶ Başlat" veya "⏭ Son" yapın; sonra haritadaki bir turuncu elmasa tıklayıp altta çıkan Türkçe açıklamayı gösterin.',transitionTr:"Şimdi A* ile JPS’yi yan yana koyup aradaki farkı tek bakışta görelim.",likelyQuestionTr:"Köşe kesmeye (engelin köşesinden çapraz geçmeye) izin veriliyor mu?",shortAnswerTr:'Varsayılan olarak tüm algoritmalar gerçekçi "köşe kesme yasak" kuralıyla çalışır; Laboratuvar modunda 2011 makalesinin orijinal köşe kuralı da seçilebilir ve ikisi de test edilmiştir.'},{slideNumber:19,chapter:"Bölüm 4 — Jump Point Search",title:"JPS Ne Kazandırıyor?",estimatedSeconds:55,goalTr:"A* ve JPS’yi yan yana kıyaslayıp dürüst sınırlarını netleştirmek.",openingTr:"A* ve JPS yan yana çalıştığında tablo çok net.",shortScriptTr:"İkisi de birebir aynı uzunlukta yolu buluyor. Ama A* onlarca kareyi kuyruğa alıp açarken, JPS yalnızca birkaç köşeye sıçrıyor ve bunu hiçbir ön hazırlık yapmadan başarıyor. Tabii dürüst olalım: JPS sihirli değnek değildir; sadece eşit maliyetli kare haritalarda çalışır ve çok dar labirentlerde düz gidemediği için avantajı küçülür.",detailedScriptTr:"Yani JPS genel şehir yollarında A*’ın yerini almaz, ama ızgara tabanlı haritalarda A*’ı muazzam güçlendirir.",visualCueTr:"İki haritanın genişletilen sayılarını ve aynı yol maliyetini gösterin.",actionCueTr:'"▶ A* ve JPS’yi Başlat" veya "⏭ Son" düğmesine basın.',transitionTr:"Artık üç algoritmayı — 1959, 1968 ve 2011’i — aynı anda yan yana yarıştırma zamanı!",likelyQuestionTr:"İki algoritma aynı uzunlukta biraz farklı şekilli yol çizebilir mi?",shortAnswerTr:"Evet, ızgarada aynı en kısa uzunlukta birden fazla simetrik yol bulunduğu için farklı ama eşit maliyetli bir rota seçebilirler."},{slideNumber:20,chapter:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Üç Algoritmayı Karşılaştıralım",estimatedSeconds:70,goalTr:"Üç algoritmanın 52 yıllık evrimini aynı ekranda canlı izletmek.",openingTr:"Bütün sunumun özeti şu an önümüzde: üç algoritma, birebir aynı haritada tek düğmeyle yarışıyor.",shortScriptTr:"Soldan sağa baktığımızda 52 yıllık gelişimi çıplak gözle görüyoruz. Üçü de tam 23,14 maliyetli en kısa yolu buluyor. Ama Dijkstra 268 kareye bakarken, A* pusulası sayesinde bunu 82’ye indiriyor; JPS ise boş kareleri atlayarak sadece 8 sıçrama noktasında işi bitiriyor. Alttaki gerçek süreler de bu kazancı net biçimde doğruluyor.",detailedScriptTr:"Buradaki milisaniye süreleri animasyon hızından tamamen bağımsız, saf algoritma hesaplamasının uyarlanabilir seri ölçümüyle elde edilmektedir.",visualCueTr:"Soldan sağa üç haritayı ve alt tablodaki Genişletilen ile Saf Süre sütunlarını işaret edin.",actionCueTr:'"▶ Üçünü Başlat"a basın; bitince alt tabloyu 5 saniye gösterin.',transitionTr:"Peki haritanın şekli değişirse — mesela açık alan yerine labirent gelirse — kazanan değişir mi? Hemen deneyelim.",likelyQuestionTr:"Süreler animasyon hızından etkileniyor mu?",shortAnswerTr:"Hayır. Algoritmalar animasyonsuz saf geçişle seri olarak ölçülür; animasyon yalnızca kaydedilmiş olayları ekranda oynatır."},{slideNumber:21,chapter:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Farklı Haritalarda Canlı Deney",estimatedSeconds:60,goalTr:"Haritanın yapısına göre algoritmaların nasıl farklılaştığını canlı göstermek.",openingTr:"Tek bir haritaya bakıp karar vermek doğru olmaz; farklı harita tiplerini test edelim.",shortScriptTr:"Tamamen açık alanda veya uzun koridorda JPS çok az noktada durarak büyük fark atar. Ama labirente geçtiğimizde her iki adımda bir duvar ve köşe olduğu için JPS uzun sıçrayamaz ve A*’a yaklaşır. Hedefe ulaşılamayan kapalı bir haritada ise üç algoritma da takılmadan yol olmadığını güvenli biçimde bildirir.",detailedScriptTr:"İsterseniz soru-cevapta kendi engellerimizi çizip veya Tam Laboratuvar’a geçip farklı senaryoları anında deneyebiliriz.",visualCueTr:"Sağdaki canlı kıyas tablosunun harita değiştikçe güncellenişini gösterin.",actionCueTr:'"Tamamen Açık Alan", "Labirent" ve "Hedefe Ulaşılamayan" düğmelerine tıklayın.',transitionTr:"Kendi haritalarımızı gördük. Şimdi 2011 makalesinin gerçek oyun haritalarındaki büyük deney sonuçlarına bakalım.",likelyQuestionTr:"Labirentte neden JPS’nin farkı azalıyor?",shortAnswerTr:"Çünkü labirentte yol simetrisi neredeyse yoktur ve her köşe zorunlu bir dönüş oluşturur; bu yüzden JPS neredeyse her kavşakta durmak zorunda kalır."},{slideNumber:22,chapter:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Makaledeki Gerçek Deney Sonuçları (AAAI-11)",estimatedSeconds:70,goalTr:"AAAI-11 Tablo 1 (düğüm oranı) ile Şekil 4 (süre hızlanması) farkını herkesin anlayacağı netlikte anlatmak.",openingTr:"2011 makalesinde yazarlar Baldur’s Gate ve Dragon Age gibi gerçek oyun haritalarında on binlerce test yapmışlar.",shortScriptTr:"Üstte gördüğünüz büyük sayılar — örneğin Baldur’s Gate’te 215 kat — çok önemli bir noktayı taşıyor: bu sayılar hız değil, A*’a göre ne kadar daha az düğüm açıldığını gösterir. Sağdaki orijinal Şekil 4 grafiğinde ise gerçek çalışma süresi var: JPS burada A*’tan yaklaşık 25–30 kat daha hızlı. Neden 215 değil de 25–30? Çünkü JPS çok az kavşakta duruyor ama aralarda hızlı tarama yaptığı için durak başı işlem biraz daha uzun sürüyor.",detailedScriptTr:"Bu ayrım makalenin 5. sayfasında özellikle vurgulanır; düğüm sayısı tek başına süre hızlanmasına eşit değildir.",visualCueTr:"Sol Tablo 1 grafiğini (düğüm oranı) ve sağ orijinal Şekil 4’ü (süre hızlanması) ayrı ayrı gösterin.",actionCueTr:'İsterseniz sağ üstteki "+ 4 Deney Ortamı Detayı" çekmecesinden harita sayılarını gösterebilirsiniz.',transitionTr:"Makalenin 2011 C++ sonuçlarını kendi tarayıcı ölçümlerimizden ayrı tutuyoruz. Şimdi kendi canlı ölçümlerimize bakalım.",likelyQuestionTr:"Dragon Age’de uzun yollarda HPA* neden JPS’ye yaklaşıyor?",shortAnswerTr:"HPA*’ın soyut grafa başlangıç ekleme maliyeti uzun yollarda amorti olur ve arama süresi JPS ile başa baş hale gelir (AAAI-11, s. 5)."},{slideNumber:23,chapter:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Bizim Deneysel Sonuçlarımız",estimatedSeconds:50,goalTr:"Kendi kodumuzun canlı, tekrarlanabilir ve şeffaf sonuçlarını göstermek.",openingTr:"Burada makaleden kopyalanmış sayılar değil, şu an bu tarayıcıda çalışan kendi kodumuzun gerçek ölçümleri var.",shortScriptTr:"Altı farklı harita üzerinde her algoritmayı animasyonsuz olarak birden çok kez çalıştırıp medyan süresini ölçüyoruz. Gördüğünüz gibi uzun koridor ve odalarda JPS çok belirgin önde; labirentte ise az önce konuştuğumuz gibi A* ile başa baş hatta yer yer A* daha hızlı olabiliyor. İsterseniz tek tıkla deneyi yeniden çalıştırıp CSV olarak indirebilirsiniz.",detailedScriptTr:"Ayrıca Vitest ile her iki köşe politikasında toplam 2.500 rastgele haritada A* ve JPS’nin Dijkstra ile birebir aynı en kısa maliyeti bulduğu otomatik olarak doğrulandı.",visualCueTr:'Tablodaki "JPS (Tarama)" sütununu ve sağdaki grafiği gösterin.',actionCueTr:'"▶ Yeni Deney Çalıştır" düğmesine bir kez tıklayıp sonuçların canlı yenilendiğini gösterin.',transitionTr:"Artık büyük resmi tek bir özet tabloda toplayalım.",likelyQuestionTr:"Neden ortalama yerine medyan süre kullanıyorsunuz?",shortAnswerTr:"Tarayıcıdaki anlık arka plan işlemleri tek bir çalıştırmada sıçrama yaratabilir; medyan bu gürültüye karşı çok daha güvenilirdir."},{slideNumber:24,chapter:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Genel Değerlendirme",estimatedSeconds:55,goalTr:"Dinleyicinin salondan çıkarken aklında kalacak 3 net cümleyi vermek.",openingTr:"Sunumun bütün hikâyesini üç kısa cümlede özetleyebiliriz.",shortScriptTr:"Bir: Dijkstra’nın pusulası yoktur, her yöne bakar ama en kısa yolu kesin bulur. İki: A* bu yapıya bir pusula takar, hedefe odaklanır ve yine en kısa yolu bulur. Üç: Jump Point Search ise eşit maliyetli ızgaralarda boş karelerde durmaz, sadece önemli köşelere sıçrar. Bu üç çalışma bize şunu gösteriyor: iyi algoritma tasarımı, doğru cevabı bozmadan boşa yapılan işi azaltmaktır.",detailedScriptTr:"Hangi algoritmayı seçeceğimiz tamamen haritamıza bağlıdır: yön bilgisi yoksa Dijkstra, genel ağırlıklı haritada A*, standart kareli oyun/robotik haritasında JPS.",visualCueTr:"Alttaki 1 → 2 → 3 evrim şeridini ve kapanış cümlesini işaret edin.",actionCueTr:"Kısa bir vurguyla Sayfa 25’e (Kaynakça) geçin.",transitionTr:"Son olarak incelediğimiz üç orijinal akademik makaleyi paylaşalım.",likelyQuestionTr:"JPS’ten sonra bu alanda neler geliştirildi?",shortAnswerTr:"2014’te Harabor ve Grastien ön işlemeli JPS+ ve Goal Bounding yöntemlerini geliştirerek ızgara yol bulmayı bir katman daha hızlandırdılar."},{slideNumber:25,chapter:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Akademik Kaynakça",estimatedSeconds:25,goalTr:"Üç orijinal makalenin künyelerini, DOI ve resmî yayıncı bağlantılarını göstermek.",openingTr:"Anlattığımız tüm kurallar ve veriler bu üç orijinal akademik makaleden birebir alınmıştır.",shortScriptTr:"Dijkstra 1959, Hart–Nilsson–Raphael 1968 ve Harabor–Grastien 2011 makalelerinin tam künyelerine, DOI numaralarına ve resmî Springer, IEEE Xplore ile AAAI yayın sayfalarına buradan tek tıkla ulaşılabilir.",detailedScriptTr:"Telif haklarına saygı gereği makalelerin PDF dosyaları açık repoda barındırılmamış; yerine doğrudan resmî yayıncı ve DOI bağlantıları verilmiştir.",visualCueTr:"Üç kaynakça kartını ve tıklanabilir yayıncı/DOI bağlantılarını gösterin.",actionCueTr:"Sağ Ok ile kapanış ekranına geçin.",transitionTr:"Teşekkürler ekranına geçelim.",likelyQuestionTr:"Makalelerin tam metinlerine nasıl ulaşabiliriz?",shortAnswerTr:"Telif hakları gereği PDF dosyaları açık repoda paylaşılmıyor; ancak kartlardaki Springer, IEEE Xplore, AAAI ve DOI bağlantılarından doğrudan resmî yayın sayfalarına ulaşılabilir."},{slideNumber:26,chapter:"Bölüm 5 — Deneysel Karşılaştırma ve Sonuç",title:"Teşekkürler",estimatedSeconds:25,goalTr:"Sıcak ve akılda kalıcı bir kapanış yapıp soruları almak.",openingTr:"Dinlediğiniz ve zaman ayırdığınız için çok teşekkür ederim.",shortScriptTr:"En temelden başlayarak 1959’dan 2011’e yol bulma algoritmalarının nasıl geliştiğini canlı örneklerle birlikte gördük. Sorularınız veya canlı denemek istediğiniz bir harita varsa memnuniyetle yanıtlayabilirim.",detailedScriptTr:'Soru gelirse ekrandaki "Canlı Laboratuvar" veya "Teknik Ek (22 Soru-Cevap)" düğmelerinden doğrudan ilgili ekrana geçebilirsiniz.',visualCueTr:"Teşekkürler ekranını açık bırakın.",actionCueTr:"Soru-cevap sırasında gerekirse Canlı Laboratuvar veya Teknik Ek’i açın.",transitionTr:"Sunum tamamlandı — Soru & Cevap.",likelyQuestionTr:"Algoritmaların doğruluğunu nasıl test ettiniz?",shortAnswerTr:"Her iki köşe kuralında toplam 2.500 rastgele haritada A* ve JPS maliyetleri Dijkstra referansına karşı otomatik doğrulandı ve her dönen yol adım adım kontrol edildi."}];function Qe(t){const e=Math.floor(t/60),a=t%60;return`${String(e).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function Ya(t){const e=new ia;let a=e.readLastKnownSlide()??1,i=0,r=!1,l=null,n=!1;const u=Ee.reduce((y,g)=>y+g.estimatedSeconds,0);t.innerHTML=`
    <div class="presenter-window">
      <header class="presenter-topbar">
        <div class="presenter-brand">
          <span class="presenter-badge">🎙 KONUŞMACI EKRANI</span>
          <strong data-role="slide-counter">Sayfa 1 / 25</strong>
          <span class="sync-indicator" data-role="sync-status">● Seyirci ekranı ile senkronize</span>
        </div>

        <div class="presenter-timer-bar">
          <div class="timer-readout">
            <span>Geçen Süre</span>
            <strong data-role="clock">00:00</strong>
          </div>
          <div class="timer-readout">
            <span>Toplam Tahmin</span>
            <strong>${Qe(u)}</strong>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-act="timer-toggle">▶ Süreyi Başlat</button>
          <button type="button" class="btn btn-sm" data-act="timer-reset">↺</button>
        </div>

        <div class="presenter-nav-btns">
          <button type="button" class="btn btn-sm" data-act="prev">← Önceki</button>
          <button type="button" class="btn btn-primary btn-sm" data-act="next">Sonraki →</button>
        </div>
      </header>

      <main class="presenter-grid">
        <section class="presenter-left">
          <div class="presenter-card">
            <div class="pc-head">
              <span class="pc-label">MEVCUT SAYFA</span>
              <span class="pc-est" data-role="cur-est"></span>
            </div>
            <h2 data-role="cur-title"></h2>
            <div class="pc-chapter" data-role="cur-chapter"></div>
            <div class="pc-meta-block">
              <div><strong>Amaç:</strong> <span data-role="cur-goal"></span></div>
              <div><strong>Görselde Göster:</strong> <span data-role="cur-visual"></span></div>
              <div><strong>Etkileşim / Düğme:</strong> <span data-role="cur-action"></span></div>
            </div>
          </div>

          <div class="presenter-card presenter-next-card">
            <div class="pc-head">
              <span class="pc-label">SONRAKİ SAYFA ÖNİZLEMESİ</span>
              <span class="pc-est" data-role="next-num"></span>
            </div>
            <h3 data-role="next-title"></h3>
            <p class="pc-transition"><strong>Geçiş Cümlesi:</strong> <span data-role="cur-transition"></span></p>
          </div>

          <div class="presenter-card presenter-qa-card">
            <div class="pc-head"><span class="pc-label">OLASI ÖĞRETİM ÜYESİ SORUSU</span></div>
            <p class="pqa-q" data-role="qa-q"></p>
            <p class="pqa-a" data-role="qa-a"></p>
          </div>
        </section>

        <section class="presenter-right">
          <div class="presenter-card presenter-script-card">
            <div class="pc-head">
              <span class="pc-label">KONUŞMA METNİ (DOĞAL TÜRKÇE)</span>
              <label class="sim-check">
                <input type="checkbox" data-act="toggle-detail" />
                Ayrıntılı Anlatım Notunu Göster
              </label>
            </div>
            <div class="script-opening">
              <span>Açılış Cümlesi</span>
              <p data-role="script-opening"></p>
            </div>
            <div class="script-main" data-role="script-short"></div>
            <div class="script-detail hidden" data-role="script-detail"></div>
          </div>

          <div class="presenter-card">
            <div class="pc-head"><span class="pc-label">HIZLI SAYFA GEÇİŞİ (1–${F.length})</span></div>
            <div class="presenter-jump-grid" data-role="jump-grid"></div>
          </div>
        </section>
      </main>
    </div>
  `;const c=y=>t.querySelector(y),d=c('[data-role="clock"]'),o=c('[data-act="timer-toggle"]'),s=c('[data-role="jump-grid"]'),m=()=>{const y=Ee[a-1]??Ee[0],g=F[a]??null;c('[data-role="slide-counter"]').textContent=`Sayfa ${a} / ${F.length}`,c('[data-role="cur-est"]').textContent=`Tahmini: ~${y.estimatedSeconds} sn`,c('[data-role="cur-title"]').textContent=`${y.slideNumber}. ${y.title}`,c('[data-role="cur-chapter"]').textContent=y.chapter,c('[data-role="cur-goal"]').textContent=y.goalTr,c('[data-role="cur-visual"]').textContent=y.visualCueTr,c('[data-role="cur-action"]').textContent=y.actionCueTr,c('[data-role="cur-transition"]').textContent=y.transitionTr,g?(c('[data-role="next-num"]').textContent=`Sayfa ${g.number}`,c('[data-role="next-title"]').textContent=`${g.number}. ${g.title} (${g.chapterTitle})`):(c('[data-role="next-num"]').textContent="Son Sayfa",c('[data-role="next-title"]').textContent="Sunum Tamamlandı — Soru & Cevap"),c('[data-role="qa-q"]').textContent=`S: ${y.likelyQuestionTr}`,c('[data-role="qa-a"]').textContent=`C: ${y.shortAnswerTr}`,c('[data-role="script-opening"]').textContent=y.openingTr,c('[data-role="script-short"]').textContent=y.shortScriptTr;const v=c('[data-role="script-detail"]');v.innerHTML=`<strong>Ayrıntılı Not:</strong> ${y.detailedScriptTr}`,v.classList.toggle("hidden",!n),s.innerHTML=F.map(C=>`<button type="button" class="btn btn-xs ${C.number===a?"btn-primary":""}" data-jump="${C.number}" title="${C.title}">${C.number}</button>`).join(""),s.querySelectorAll("[data-jump]").forEach(C=>{C.addEventListener("click",()=>k(Number(C.dataset.jump),!0))})},k=(y,g)=>{const v=Math.max(1,Math.min(F.length,y));a=v,m(),g&&e.sendSlideChange(v)},p=()=>{r=!1,l!==null&&(window.clearInterval(l),l=null),o.textContent="▶ Süreyi Başlat"};o.addEventListener("click",()=>{r?p():(r=!0,o.textContent="⏸ Duraklat",l=window.setInterval(()=>{i++,d.textContent=Qe(i)},1e3))}),c('[data-act="timer-reset"]').addEventListener("click",()=>{p(),i=0,d.textContent="00:00"}),c('[data-act="prev"]').addEventListener("click",()=>k(a-1,!0)),c('[data-act="next"]').addEventListener("click",()=>k(a+1,!0)),c('[data-act="toggle-detail"]').addEventListener("change",y=>{n=y.target.checked,m()});const b=y=>{y.key==="ArrowRight"||y.key==="PageDown"?(y.preventDefault(),k(a+1,!0)):y.key==="ArrowLeft"||y.key==="PageUp"?(y.preventDefault(),k(a-1,!0)):y.key==="Home"?(y.preventDefault(),k(1,!0)):y.key==="End"&&(y.preventDefault(),k(F.length,!0))};window.addEventListener("keydown",b);const h=e.subscribe(y=>{y.type==="slide_change"&&typeof y.slideNumber=="number"&&k(y.slideNumber,!1)});return e.requestState(),m(),()=>{p(),window.removeEventListener("keydown",b),h(),e.destroy()}}const De=document.getElementById("app");if(!De)throw new Error("#app kök elementi bulunamadı.");const _a=new URLSearchParams(window.location.search);_a.get("mode")==="presenter"?(document.title="Konuşmacı Ekranı — PATHFINDING LAB",Ya(De)):Wa(De);
