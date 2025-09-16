'use strict';
const PLACES = [
      {id: 1, name: "蔵王温泉 大露天風呂", pref: "山形県", lat: 38.1677, lng: 140.4010, category: "温泉", desc: "山の渓流沿いに広がる開放感抜群の大露天風呂。硫黄泉と新緑・紅葉が名物。"},
      {id: 2, name: "角島大橋", pref: "山口県", lat: 34.3806, lng: 130.8590, category: "海", desc: "コバルトブルーの海に架かる絶景の橋。ドライブ旅の聖地。"},
      {id: 3, name: "白川郷 合掌造り集落", pref: "岐阜県", lat: 36.2566, lng: 136.9066, category: "歴史", desc: "世界遺産の合掌造り集落。四季折々の景観が魅力。"},
      {id: 4, name: "由布院 金鱗湖", pref: "大分県", lat: 33.2619, lng: 131.3210, category: "温泉", desc: "朝霧に包まれる湖畔の散策が人気。温泉地由布院の象徴。"},
      {id: 5, name: "小樽運河", pref: "北海道", lat: 43.1978, lng: 140.9947, category: "歴史", desc: "石造倉庫群とガス灯が続く港町の象徴。食べ歩きも楽しい。"},
      {id: 6, name: "鞆の浦", pref: "広島県", lat: 34.3826, lng: 133.4033, category: "歴史", desc: "古い町並みと港の風景が残る情緒ある港町。"},
      {id: 7, name: "阿蘇草千里ヶ浜", pref: "熊本県", lat: 32.8966, lng: 131.0599, category: "山", desc: "外輪山に広がる草原。雄大なカルデラの景観を望む。"},
      {id: 8, name: "城崎温泉 外湯めぐり", pref: "兵庫県", lat: 35.6245, lng: 134.8081, category: "温泉", desc: "七つの外湯を浴衣でそぞろ歩き。レトロな温泉街。"},
      {id: 9, name: "河口湖（富士山ビュー）", pref: "山梨県", lat: 35.5179, lng: 138.7508, category: "山", desc: "富士山を望む湖畔。季節の花とともに写真映えスポット多数。"},
      {id: 10, name: "日光東照宮", pref: "栃木県", lat: 36.7570, lng: 139.5987, category: "山", desc: "豪華絢爛な社殿と彫刻で知られる世界遺産。"},
      {id: 11, name: "知床五湖", pref: "北海道", lat: 44.1481, lng: 145.1285, category: "山", desc: "世界自然遺産・知床にある5つの湖。遊歩道から原生林と山々を望む絶景スポット。"},
  {id: 12, name: "青い池", pref: "北海道", lat: 43.4931, lng: 142.5922, category: "山", desc: "美瑛町にあるコバルトブルーの神秘的な池。四季で色彩が変わる。"},
  
  {id: 13, name: "美ら海水族館", pref: "沖縄県", lat: 26.6942, lng: 127.8770, category: "海", desc: "世界最大級のアクリルパネルを誇る水族館。ジンベエザメが泳ぐ大水槽は圧巻。"},
  {id: 14, name: "竹富島", pref: "沖縄県", lat: 24.3261, lng: 124.0953, category: "海", desc: "赤瓦屋根の民家と白砂の道が続く南国の原風景。水牛車観光が名物。"},

  // 四国
  {id: 15, name: "道後温泉本館", pref: "愛媛県", lat: 33.8521, lng: 132.7863, category: "温泉", desc: "日本三古湯のひとつ。木造三層の本館は国の重要文化財。"},
  {id: 16, name: "祖谷のかずら橋", pref: "徳島県", lat: 33.8830, lng: 133.8086, category: "歴史", desc: "シラクチカズラで編まれた吊橋。渓谷の絶景とスリルを楽しめる。"},

  // 中国地方（既存の鞆の浦に加えて追加）
  {id: 17, name: "出雲大社", pref: "島根県", lat: 35.4010, lng: 132.6853, category: "歴史", desc: "縁結びの神として有名な大社。大注連縄は迫力満点。"},
  {id: 18, name: "鳥取砂丘", pref: "鳥取県", lat: 35.5396, lng: 134.2351, category: "山", desc: "日本最大の砂丘。ラクダ乗り体験やパラグライダーも楽しめる。"}
    ];

    const $ = (s, el=document) => el.querySelector(s);
    const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));

    const els = {
      throwBtn: $('#throwBtn'),
      rerollBtn: $('#rerollBtn'),
      saveBtn: $('#saveBtn'),
      clearBtn: $('#clearBtn'),
      resultCard: $('#resultCard'),
      placeName: $('#placeName'),
      placeMeta: $('#placeMeta'),
      placeDesc: $('#placeDesc'),
      mapsLink: $('#mapsLink'),
      mapBox: $('#mapBox'),
      savedList: $('#savedList'),
      emptyState: $('#emptyState'),
      filterPref: $('#filterPref'),
  filterCat: $('#filterCat'),
  filterDist: $('#filterDist'),
  excludeVisited: $('#excludeVisited'),
  useGeoBtn: $('#useGeoBtn'),
  useHorinoutiBtn: $('#useHorinoutiBtn'),
  originLabel: $('#originLabel'),
    };

    let current = null; // 現在の抽選結果

    function pickRandom(){
      const idx = Math.floor(Math.random() * PLACES.length);
      return PLACES[idx];
    }

    function updateResult(place){
      current = place;
      els.resultCard.style.display = 'block';
      els.placeName.textContent = place.name;
      els.placeMeta.textContent = `${place.pref} ／ カテゴリ: ${place.category}`;
      els.placeDesc.textContent = place.desc;
      const q = encodeURIComponent(`${place.name} ${place.pref}`);
      els.mapsLink.href = `https://www.google.com/maps/search/?api=1&query=${q}`;
      els.saveBtn.disabled = false;
      els.mapBox.innerHTML = `<div style="text-align:center">${place.pref}<br><strong>${place.name}</strong><br><small>lat ${place.lat.toFixed(3)}, lng ${place.lng.toFixed(3)}</small></div>`;
      pulse(els.resultCard);
    }

    function pulse(el){
      el.classList.add('ring');
      setTimeout(()=> el.classList.remove('ring'), 320);
    }

    // 保存機能（localStorage） 
    const KEY = 'dart_saved';
    function loadSaved(){
      try{ return JSON.parse(localStorage.getItem(KEY) || '[]'); }
      catch(e){ return []; }
    }
    function saveItem(place){
      const items = loadSaved();
      const saved = { savedId: Date.now().toString(), placeId: place.id, name: place.name, pref: place.pref };
      items.unshift(saved);
      localStorage.setItem(KEY, JSON.stringify(items.slice(0, 50))); // 直近50件まで
      renderSaved();
    }
    function removeItem(id){
      const items = loadSaved().filter(x => x.savedId !== id);
      localStorage.setItem(KEY, JSON.stringify(items));
      renderSaved();
    }
    function clearAll(){
      localStorage.removeItem(KEY);
      renderSaved();
    }
    function renderSaved(){
      const items = loadSaved();
      els.savedList.innerHTML = '';
      if(items.length === 0){
        els.emptyState.style.display = 'block';
        return;
      }
      els.emptyState.style.display = 'none';
      for(const it of items){
        const div = document.createElement('div');
        div.className = 'item';
        const left = document.createElement('div');
        left.innerHTML = `<strong>${it.name}</strong><br><small>${it.pref}</small>`;
        const right = document.createElement('div');
        const mapA = document.createElement('a');
        mapA.textContent = '🗺️ 地図';
        mapA.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it.name + ' ' + it.pref)}`;
        mapA.target = '_blank'; mapA.rel = 'noopener noreferrer';
        const delBtn = document.createElement('button');
        delBtn.textContent = '削除';
        delBtn.addEventListener('click', () => removeItem(it.savedId));
        right.style.display = 'flex'; right.style.gap = '8px';
        right.append(mapA, delBtn);
        div.append(left, right);
        els.savedList.append(div);
      }
    }
    // 2) 基準点　距離の計算 京王堀之内駅基準
    let origin = null;
    const Horinouti_ST = {lat: 35.624689, lng: 139.382351};   


    els.useGeoBtn.addEventListener('click', () => {
      if(!navigator.geolocation) {
        els.originLabel.textContent = '現在地未対応';
        return;
       }
       navigator.geolocation.getCurrentPosition(
  pos => {
    origin = { lat: pos.coords.latitude, lng: pos.coords.longitude };
    els.originLabel.textContent = `基準: 現在地(${origin.lat.toFixed(3)}, ${origin.lng.toFixed(3)})`;
  },
  _err => {
    els.originLabel.textContent = '現在地取得に失敗';
  },
  { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
);
      });
    //  ↑enableHighAccuracy: true, timeout: 8000 位置情報の精度を上げる設定

    els.useHorinoutiBtn.addEventListener('click', () => {
      origin = { ...Horinouti_ST};
      els.originLabel.textContent = '基準：京王堀之内駅'
    });
    function distanceKm(a, b) {
      const R = 6331;
      const toRad = d => d * Math.PI / 180;
      const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h = Math.sin(dLat/2)**2 + Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLng/2)**2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));

    }

    function inVisited(place) {
      const saved = loadSaved();
      return saved.some(s => s.name === place.name && s.pref === place.pref);
    }

    function pickRandomWithFilter(places) {
      const pref = els.filterPref.value.trim();
      const cat = els.filterCat.value.trim();
      const dist = els.filterDist.value ? Number(els.filterDist.value) : null;
      const excludeVisited = els.excludeVisited.checked;

      let pool = places.filter(p => {
        if(pref && p.pref !== pref) return false;
        if (cat && p.category !== cat) return false;
        if (excludeVisited && isVisited(p)) return false;
        if(dist && origin) {
          const d = distanceKm(origin, {
            lat: p.lat, lng: p.lng
          });
          if (d > dist) return false;
        }
        return true;
      });
      if (pool.length === 0) {return null;}

    const idx = Math.floor(Math.random() * pool.length);
    return pool[idx];
    }
    


    // === イベント ===
    els.throwBtn.addEventListener('click', () => {
  const place = pickRandomWithFilter(PLACES);
  if (!place) {
    els.resultCard.style.display = 'block';
    els.placeName.textContent = '該当する場所がありません'
    els.placeMeta.textContent = '';
    els.mapsLink.href ='#'
    els.mapBox.innerHTML ='';
    els.saveBtn.disabled = true;
    return;
  }
  updateResult(place);
});
    els.rerollBtn.addEventListener('click', () => updateResult(pickRandom()));
    els.saveBtn.addEventListener('click', () => { if(current) saveItem(current); });
    els.clearBtn.addEventListener('click', () => { if(confirm('保存をすべて削除しますか？')) clearAll(); });

    // 初期描画
    renderSaved();