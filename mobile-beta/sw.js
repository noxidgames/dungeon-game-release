// Offline cache + update check for the installed web app.
// BUILD is filled in by the build, so every new version changes this file and
// the browser notices. The page then offers a "Reload" prompt (see src/engine/pwa.js).
const BUILD = '0.1.4-beta-1797578343265';
const CACHE = `dungeon-${BUILD}`;

// Every file of this build, filled in by the build. Stored on first load so the whole game works offline.
const FILES = ["./assets/alegreya-sans-latin-400-normal-DmA8jeke.woff","./assets/alegreya-sans-latin-400-normal-DtLlO8BS.woff2","./assets/alegreya-sans-latin-700-normal-BnzUNlma.woff","./assets/alegreya-sans-latin-700-normal-DEbcy2sF.woff2","./assets/alegreya-sans-latin-800-normal-17etSahV.woff","./assets/alegreya-sans-latin-800-normal-CpHsWMQ0.woff2","./assets/banner_patternB_red-Bt5DwsHP.png","./assets/banner_shield_red-ChnZIzyL.png","./assets/banner_thin_red-Bi7uTw9h.png","./assets/block_1-DiJ8eTVD.ogg","./assets/block_2-NaUEtniG.ogg","./assets/boss_die_1-DhG_DGvq.ogg","./assets/boss_die_2-bsZ3C3ye.ogg","./assets/bottle_A_green-C-ICzD2Z.png","./assets/candle_triple-BoaxQS0h.png","./assets/card_flip_1-CXuoJ-tM.ogg","./assets/card_flip_2-wDn1l3p4.ogg","./assets/chest_1-Bq4B8ZUt.ogg","./assets/chest_2-BTgbsPqF.ogg","./assets/chest_gold-DFEAnDfl.png","./assets/coin_stack_large-CUAAiB-i.png","./assets/danger_1-ch5VxnJa.ogg","./assets/die_1-ClSpEb3w.ogg","./assets/die_2-D3jC1jpc.ogg","./assets/die_3-81VTRWW7.ogg","./assets/die_big_1-htJ9izFb.ogg","./assets/die_big_2-BJR_OUWc.ogg","./assets/floor_start_1-D1OgUwRl.ogg","./assets/food_1-DIjxtfDh.ogg","./assets/footstep_1-7bQgccZn.ogg","./assets/footstep_2-CQCa6x1F.ogg","./assets/footstep_3-DJH60Scp.ogg","./assets/footstep_4-CLo1ymIY.ogg","./assets/footstep_5-CKG12SqD.ogg","./assets/gem_1-DUzuyQKp.ogg","./assets/gem_2-Di-rBT0c.ogg","./assets/grenze-gotisch-latin-600-normal-C3H1tCTC.woff2","./assets/grenze-gotisch-latin-600-normal-DwyVc51H.woff","./assets/hero_hurt_1-DDW0T83t.ogg","./assets/hero_hurt_2-D_73UCe5.ogg","./assets/hero_hurt_3-Dnk-mYLM.ogg","./assets/hit_1-B3Phl7d7.ogg","./assets/hit_2-CsHKMeFX.ogg","./assets/hit_3-CU1_Wtwa.ogg","./assets/input-qD9VIy0B.js","./assets/key_1-DjY_jws7.ogg","./assets/level_up_1-Bpu1qW-H.ogg","./assets/main--ALre2hK.css","./assets/main-CtTrRcS6.js","./assets/map_open_1-8UaRtDeA.ogg","./assets/menu_drone-xhzyztf1.ogg","./assets/menu_music-n27ajqD2.ogg","./assets/nest_destroy_1-mrOQIbdd.ogg","./assets/nest_destroy_2-DHR37mec.ogg","./assets/nest_hit_1-CbUoxcPY.ogg","./assets/nest_hit_2-B7vRDrIO.ogg","./assets/nest_hit_3-DgaIJ__L.ogg","./assets/roll_1-Ca76kIp9.ogg","./assets/roll_2-b1SGYrdN.ogg","./assets/roll_3-Ck83SwWh.ogg","./assets/secret_break_1-DBp33_D-.ogg","./assets/secret_break_2-DE4GqGou.ogg","./assets/shard_1-CgMi4SF5.ogg","./assets/shard_2-BRVZy8GN.ogg","./assets/shard_3-e-oYuoZC.ogg","./assets/shop_buy_1-D1Q_s9Xe.ogg","./assets/shop_buy_2-DXLdHFh_.ogg","./assets/shop_lock_1-BkTNN_HU.ogg","./assets/shop_merge_1-BJdbrZr7.ogg","./assets/shrine_1-N2Hmj7BP.ogg","./assets/special_1-DdxRJWGT.ogg","./assets/special_2-CXC8zqZA.ogg","./assets/stairs_1-DvM7cCFc.ogg","./assets/stairs_2-yk6XISHg.ogg","./assets/test-DPF2eFnG.js","./assets/test-XNr_sBJo.css","./assets/torch_lit-qswtl9W2.png","./assets/ui_back_1-D7ikWOoG.ogg","./assets/ui_back_2-C7bQISFe.ogg","./assets/ui_click_1-DTXexl_Y.ogg","./assets/ui_click_2-DrUxj8AI.ogg","./assets/ui_close_1-C6vIFQji.ogg","./assets/ui_confirm_1-WWZZgCZQ.ogg","./assets/ui_confirm_2-CfXTXBUJ.ogg","./assets/ui_error_1-CbAg1IYE.ogg","./assets/ui_error_2-BivXXaJW.ogg","./assets/ui_move_1-Br0ug-k8.ogg","./assets/ui_open_1-B7lZ0XP4.ogg","./assets/ui_toggle_1-z8Jd4fjD.ogg","./assets/vault_open_2-DZeZcLTH.ogg","./assets/ward_1-Cn6Zpt18.ogg","./icon.png","./index.html","./manifest.webmanifest","./models/dungeon/License-Dungeon.txt","./models/dungeon/barrel_large.bin","./models/dungeon/barrel_large.gltf","./models/dungeon/barrel_small.bin","./models/dungeon/barrel_small.gltf","./models/dungeon/barrier_half.bin","./models/dungeon/barrier_half.gltf","./models/dungeon/box_large.bin","./models/dungeon/box_large.gltf","./models/dungeon/box_small.bin","./models/dungeon/box_small.gltf","./models/dungeon/candle_triple.bin","./models/dungeon/candle_triple.gltf","./models/dungeon/column.bin","./models/dungeon/column.gltf","./models/dungeon/crates_stacked.bin","./models/dungeon/crates_stacked.gltf","./models/dungeon/dungeon_texture.png","./models/dungeon/keg.bin","./models/dungeon/keg.gltf","./models/dungeon/rubble_half.bin","./models/dungeon/rubble_half.gltf","./models/dungeon/rubble_large.bin","./models/dungeon/rubble_large.gltf","./models/dungeon/trunk_medium_A.bin","./models/dungeon/trunk_medium_A.gltf","./models/dungeon/trunk_small_A.bin","./models/dungeon/trunk_small_A.gltf","./models/kaykit/License-Adventurers.txt","./models/kaykit/License-Animations.txt","./models/kaykit/License-Skeletons.txt","./models/kaykit/License-WeaponsBits.txt","./models/kaykit/animations/Rig_Medium_CombatMelee.glb","./models/kaykit/animations/Rig_Medium_CombatRanged.glb","./models/kaykit/animations/Rig_Medium_General.glb","./models/kaykit/animations/Rig_Medium_MovementAdvanced.glb","./models/kaykit/animations/Rig_Medium_MovementBasic.glb","./models/kaykit/animations/Rig_Medium_Special.glb","./models/kaykit/heroes/Barbarian.glb","./models/kaykit/heroes/Knight.glb","./models/kaykit/heroes/Mage.glb","./models/kaykit/heroes/Rogue.glb","./models/kaykit/heroes/Rogue_Hooded.glb","./models/kaykit/skeletons/Skeleton_Mage.glb","./models/kaykit/skeletons/Skeleton_Minion.glb","./models/kaykit/skeletons/Skeleton_Rogue.glb","./models/kaykit/skeletons/Skeleton_Warrior.glb","./models/kaykit/weapons/axe_2handed.glb","./models/kaykit/weapons/bow_withString.glb","./models/kaykit/weapons/shield_round_color.glb","./models/kaykit/weapons/staff.glb","./models/kaykit/weapons/sword_1handed.glb","./models/kaykit/weapons/wand.glb","./models/kaykit/weapons-bits/axe_C.glb","./models/kaykit/weapons-bits/bow_A_withString.glb","./models/kaykit/weapons-bits/bow_B_withString.glb","./models/kaykit/weapons-bits/dagger_A.glb","./models/kaykit/weapons-bits/hammer_B.glb","./models/kaykit/weapons-bits/staff_B.glb","./models/kaykit/weapons-bits/sword_B.glb","./models/kaykit/weapons-bits/wand_A.glb","./noxidgames-logo.svg"];

self.addEventListener('install', (e) => {
  // Store everything for offline play, then wait for the player's OK (message below) before taking over.
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const list = Array.isArray(FILES) ? FILES : [];
    const results = await Promise.allSettled(['./', ...list].map((f) => cache.add(new Request(f, { cache: 'reload' }))));
    // Mark complete only when every file arrived, so the menu never claims offline play too early.
    if (results.every((r) => r.status === 'fulfilled')) await cache.put('./__offline-ready', new Response('ok'));
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Pages: network first (fresh versions), cache when offline. Everything else
  // (hashed asset files, models): cache first, then fill the cache.
  const isPage = req.mode === 'navigate';
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (isPage) {
      try { const r = await fetch(req); if (r.ok) cache.put(req, r.clone()); return r; } catch { return (await cache.match(req, { ignoreSearch: true })) || (await cache.match('./')) || Response.error(); }
    }
    const hit = await cache.match(req);
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok) cache.put(req, r.clone());
    return r;
  })());
});
