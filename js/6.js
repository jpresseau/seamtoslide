
function DRIFT_BODY(){
return `
      <div id="uniTrackWrap"><svg viewBox="0 0 800 440" id="trkBgSvg" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="rcgSheen" cx="0.5" cy="0.5" r="0.55" fx="0.34" fy="0.3"><stop offset="0" stop-color="#ffffff" stop-opacity="0.5"/><stop offset="0.55" stop-color="#ffffff" stop-opacity="0.1"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient><radialGradient id="rcgShadowG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#11240d" stop-opacity="0.42"/><stop offset="0.6" stop-color="#11240d" stop-opacity="0.18"/><stop offset="1" stop-color="#11240d" stop-opacity="0"/></radialGradient></defs></svg><svg viewBox="0 0 800 440" id="trkSvg" xmlns="http://www.w3.org/2000/svg"><g id="trkSkid2"></g><path id="trkTrail" class="trk-trail" d=""/><path id="trkTrail2" class="trk-trail trk-trail2" d=""/><path id="trkTrail3" class="trk-trail" d=""/><path id="trkTrail4" class="trk-trail trk-trail2" d=""/><g id="trkSmoke"></g><g id="trkSmoke2"></g><g id="trkSmoke3"></g><g id="trkSmoke4"></g><g id="trkCoachFX"></g>${driftCarSVG()}</svg><canvas id="trk3d" style="position:absolute;inset:0;width:100%;height:100%;display:none;z-index:2;background:#acc6d6;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none"></canvas><div id="d3dbg" style="position:absolute;left:6px;bottom:8px;z-index:99999;pointer-events:none;font:13px/1.5 monospace;color:#fff;background:rgba(0,0,0,0.55);padding:3px 7px;border-radius:5px;display:none;pointer-events:none;white-space:pre"></div><div class="bld-pop" id="bldPop" style="display:none" onpointerleave="driftBldPopHover(event,false)" onpointerenter="driftBldPopHover(event,true)"><div class="bld-pop-hd"><span class="bld-pop-ttl">🏘 Buildings</span><div class="bld-pop-tools"><button type="button" class="bld-pop-cl" id="bldPopCl" onclick="driftBldPopToggle()" title="Collapse / expand the panel">&#9662;</button><button type="button" class="bld-pop-reset" onclick="driftVillageReset()" title="Reset to the default layout">↺ Reset</button><button type="button" class="bld-pop-x" onclick="driftBuildingsClose()" title="Close">✕</button></div></div><div class="bld-pop-hint">Drag a tile onto the map to place it · drag a placed building to <b>move</b> it, or tap its <b>✕</b> on the map to delete it. To remove a building from <b>this list</b>, drag it onto the 🗄 archive button.</div><div class="bld-pop-sty" id="bldPopSty"><button type="button" class="bld-pop-arch" id="bldArchBtn" onclick="driftBldArchOpen()" title="Archived buildings">🗄 <span id="bldArchN">0</span></button></div><div class="bld-pop-arch-view" id="bldPopArchView"><button type="button" class="bld-arch-back" onclick="driftBldArchClose()">← Buildings</button><div id="bldArchList"></div></div><div class="bld-pop-grid" id="bldPopGrid"></div></div><div class="trk-stretch trk-sL" title="Drag to resize the track — double-click resets"></div><div class="trk-stretch trk-sR" title="Drag to resize the track — double-click resets"></div><div class="trk-stretch trk-sT" title="Drag to resize the track — double-click resets"></div><div class="trk-stretch trk-sB" title="Drag to resize the track — double-click resets"></div><div class="trk-sbadge" id="trkZoomBadge" style="display:none"></div><div id="trkDbg" class="trk-dbg" style="display:none"></div><div class="trk-qpop" id="trkQPop" style="display:none"></div><div class="trk-tools" id="trkTools" onpointerenter="if(this._cto){clearTimeout(this._cto);this._cto=null;}" onpointerleave="if(event.pointerType!=='touch'){var t=this;if(t._cto)clearTimeout(t._cto);t._cto=setTimeout(function(){t.classList.remove('open');},1000);}"><div class="trk-toolhead"><button type="button" class="trk-tools-tab" id="trkToolsTab" onpointerenter="if(event.pointerType!=='touch')document.getElementById('trkTools').classList.add('open')" onclick="document.getElementById('trkTools').classList.toggle('open')">🛠 Tools</button><div class="trk-quickbar" id="trkQuickBar"><button type="button" class="trk-ovbtn trk-qbtn" id="trkEditBtn" onclick="driftEditToggle()" title="Edit shape — drag dots to reshape the track"><svg viewBox="0 0 48 48" width="15" height="15" style="display:block"><path d="M33 6 C 15 6, 15 22, 24 24 C 33 26, 33 42, 15 42" fill="none" stroke="#8a8f88" stroke-width="11" stroke-linecap="round"/><path d="M33 6 C 15 6, 15 22, 24 24 C 33 26, 33 42, 15 42" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/></svg></button><button type="button" class="trk-ovbtn trk-qbtn" id="trkStartBtn" onclick="driftStartLineToggle()" title="Start / finish line — tap or drag the road to move it">🏁</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkScaleBtn" onclick="driftScaleToggle()" title="Scale — resize decor on this map">📏</button><span class="trk-qsep"></span><button type="button" class="trk-ovbtn trk-qbtn" id="trkBiomeBtn" onclick="driftBiomeMenu(this)" title="Scenery theme — pick from the list">🌳</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkMtnBtn" onclick="driftMtnToggle();driftQPopRefresh()" title="Mountains — drop one on the grass, drag to size">⛰️</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkSceneryBtn" onclick="driftSceneryToggle();driftQPopRefresh()" title="Trees &amp; Shrubs">🌲</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkLakeBtn" onclick="driftLakeToggle();driftQPopRefresh()" title="Lake">💧</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkMineBtn" onclick="if(typeof _d3mineMenuOpen===&#39;function&#39;)_d3mineMenu()" title="Mining — the pits, the plant that works them, the workings under them and where the ore is sold">⛏️</button><button type="button" class="trk-ovbtn" id="trkTerrBtn" onclick="driftTerrToggle();driftQPopRefresh()" title="Terrain — raise and lower the hills">⛰️</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkLandBtn" onclick="driftLandToggle();driftQPopRefresh()" title="Landforms — place a canyon, headland or valley designed elsewhere">🗻</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkRiverBtn" onclick="driftRiverToggle();driftQPopRefresh()" title="River">🌊</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkStreamBtn" onclick="driftStreamToggle();driftQPopRefresh()" title="Stream">〰️</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkRocksBtn" onclick="driftRockToggle();driftQPopRefresh()" title="Rocks — place in the river">🪨</button><span class="trk-qsep"></span><button type="button" class="trk-ovbtn trk-qbtn" id="trkVillageBtn" onclick="driftBldMenu(this)" title="Buildings"><svg viewBox="0 0 24 24" width="15" height="15" style="display:block"><rect x="2" y="9.5" width="6.8" height="12.5" rx="0.6" fill="#9fb6c9"/><rect x="3.3" y="11.4" width="1.5" height="1.5" fill="#222a30"/><rect x="5.7" y="11.4" width="1.5" height="1.5" fill="#222a30"/><rect x="3.3" y="14.2" width="1.5" height="1.5" fill="#222a30"/><rect x="5.7" y="14.2" width="1.5" height="1.5" fill="#222a30"/><rect x="3.3" y="17" width="1.5" height="1.5" fill="#222a30"/><rect x="5.7" y="17" width="1.5" height="1.5" fill="#222a30"/><rect x="9.1" y="4.2" width="6" height="17.8" rx="0.6" fill="#d3dde6"/><rect x="10.3" y="6" width="1.4" height="1.4" fill="#222a30"/><rect x="12.5" y="6" width="1.4" height="1.4" fill="#222a30"/><rect x="10.3" y="8.8" width="1.4" height="1.4" fill="#222a30"/><rect x="12.5" y="8.8" width="1.4" height="1.4" fill="#222a30"/><rect x="10.3" y="11.6" width="1.4" height="1.4" fill="#222a30"/><rect x="12.5" y="11.6" width="1.4" height="1.4" fill="#222a30"/><rect x="10.3" y="14.4" width="1.4" height="1.4" fill="#222a30"/><rect x="12.5" y="14.4" width="1.4" height="1.4" fill="#222a30"/><rect x="15.4" y="12.5" width="6.5" height="9.5" rx="0.6" fill="#b4c4d2"/><rect x="16.7" y="14.4" width="1.5" height="1.5" fill="#222a30"/><rect x="19" y="14.4" width="1.5" height="1.5" fill="#222a30"/><rect x="16.7" y="17.2" width="1.5" height="1.5" fill="#222a30"/><rect x="19" y="17.2" width="1.5" height="1.5" fill="#222a30"/></svg></button><button type="button" class="trk-ovbtn trk-qbtn" id="trkBldRoadBtn" onclick="driftBldRoadToggle();driftQPopRefresh()" title="Roads — link your buildings"><svg viewBox="0 0 24 24" width="15" height="15" style="display:block"><path d="M4.5 23 L9.3 1.8 L14.7 1.8 L19.5 23 Z" fill="#5b6068"/><path d="M4.5 23 L9.3 1.8" stroke="#e9e9e9" stroke-width="0.9" fill="none"/><path d="M19.5 23 L14.7 1.8" stroke="#e9e9e9" stroke-width="0.9" fill="none"/><line x1="12" y1="2.6" x2="12" y2="22.4" stroke="#ffd24a" stroke-width="1.5" stroke-dasharray="2.6 2.3" stroke-linecap="round"/></svg></button><button type="button" class="trk-ovbtn trk-qbtn" id="trkBridgeBtn" onclick="driftSpanToggle('bridge');driftQPopRefresh()" title="Bridge">🌉</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkTunnelBtn" onclick="driftSpanToggle('tunnel');driftQPopRefresh()" title="Tunnel">🚇</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkRailBtn" onclick="driftRailToggle();driftQPopRefresh()" title="Train &amp; track"><svg viewBox="0 0 24 24" width="15" height="15" style="display:block"><rect x="5" y="3.5" width="14" height="11" rx="2.4" fill="#2f6fb0"/><rect x="6.6" y="5.4" width="10.8" height="3.4" rx="1" fill="#bfe0f5"/><rect x="7" y="10.2" width="10" height="2" rx="1" fill="#f2c14e"/><circle cx="9" cy="17" r="2.1" fill="#2a2a30"/><circle cx="15" cy="17" r="2.1" fill="#2a2a30"/><circle cx="9" cy="17" r="0.7" fill="#9aa3ab"/><circle cx="15" cy="17" r="0.7" fill="#9aa3ab"/></svg></button><button type="button" class="trk-ovbtn trk-qbtn" id="trkAircraftBtn" onclick="driftFleetMenu();driftQPopRefresh()" title="Aircraft — pick which fly around the map">✈️</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkBoatBtn" onclick="driftBoatMenu();driftQPopRefresh()" title="Boats — pick which sail the water">⛴️</button><span class="trk-qsep"></span><button type="button" class="trk-ovbtn trk-qbtn" id="trkLightsBtn" onclick="driftLampToggle();driftQPopRefresh()" title="Lights — place street lights anywhere">💡</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkSignsBtn" onclick="driftSignToggle();driftQPopRefresh()" title="Street Signs — drag to move, ✕ to delete">🛑</button><span class="trk-qsep"></span><button type="button" class="trk-ovbtn trk-qbtn" id="trkBackupBtn" onclick="driftBackupMenu()" title="Back up everything this game holds - every map with its terrain, water, town and railway, the studios, the fleet and your career - to a file you can restore later.">📦</button></div></div><div class="trk-ovtl" id="trkOvtl"><div class="trk-editall-row" id="trkEditAllRow"><button type="button" class="trk-editall-bar" id="trkEditAllBtn" onclick="driftEditAllToggle()" title="Drag the track, buildings, water, bridges and start line all at once — no switching">✦ Edit all — drag anything</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkUndoBtn" onclick="driftUndo()" title="Undo - take back your last change to the map (Ctrl+Z)" aria-label="Undo" disabled>↶</button><button type="button" class="trk-ovbtn trk-qbtn" id="trkRedoBtn" onclick="driftRedo()" title="Redo - put back the change you took back (Ctrl+Shift+Z)" aria-label="Redo" disabled>↷</button><div class="trk-ovbtn" id="trkStretchReset" style="display:none" onclick="driftStretchResetAll()" title="Reset the track to its default size">↺ Reset size</div></div><div class="trk-grp"><div class="trk-ovrow trk-onerow"><button class="trk-ovbtn" id="trkRoadBtn" onclick="driftRoadModeToggle()" title="Wide turns — wider racing line">🛞</button><button class="trk-ovbtn" id="trkLineBtn" onclick="driftLineToggle()" title="Center line on / off"><svg viewBox="0 0 24 24" width="15" height="15" style="display:block"><line x1="3" y1="12" x2="21" y2="12" stroke="#ffd24a" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/></svg></button><button class="trk-ovbtn" id="trkKerbBtn" onclick="driftKerbToggle()" title="Red / white kerbs">🟥</button><button class="trk-ovbtn" id="trkSceneBtn" onclick="driftSceneToggle()" title="Scenery on / off">🌳</button><button class="trk-ovbtn" id="trkMotionBtn" onclick="driftMotionToggle()" title="Animation on / off">✨</button><button class="trk-ovbtn" id="trkTandemBtn" onclick="driftTandemToggle()" title="Tandem — add a chase car">👥</button><button class="trk-ovbtn" id="trkYachtBtn" onclick="driftYachtToggle()" title="Show or hide boats">🚤</button><button class="trk-ovbtn" id="trkAirBtn" onclick="driftAircraftToggle()" title="Show or hide planes and helicopters">✈️</button><button class="trk-ovbtn" id="trkCloudBtn" onclick="driftCloudToggle()" title="Show or hide clouds">☁️</button><button class="trk-ovbtn" id="trkOceanBtn" onclick="driftOceanAdd()" title="Ocean — drop a sea on the map, shaped like a lake">🏖️</button><button class="trk-ovbtn" id="trkWxBtn" onclick="driftWxCloud()" title="Weather — cloud cover; rain, wind and direction are in the Weather menu">⛅</button><button class="trk-ovbtn" id="trkSeasonBtn" onclick="driftWxSeason()" title="Season — Summer, Autumn, Winter, Spring">🍁</button><button class="trk-ovbtn" id="trkStormBtn" onclick="driftWxEvent()" title="Disaster — None, Tornado, Hurricane">🌀</button><button class="trk-ovbtn" id="trkSfxBtn" onclick="driftSfxCycle()" title="Sound — Off, Quiet, Normal, Loud">🔇</button><button class="trk-ovbtn" id="trkPeopleBtn" onclick="driftPeopleToggle()" title="Show or hide people">🚶</button><button class="trk-ovbtn" id="trkCarsBtn" onclick="driftCarsToggle()" title="Show or hide cars on the roads">🚗</button><button class="trk-ovbtn" id="trkShadowBtn" onclick="driftShadowToggle()" style="display:none" title="Sun shadows on / off (3D) — off is much faster">🌑</button><button class="trk-ovbtn" id="trkQualBtn" onclick="drift3DQual()" style="display:none" title="Graphics quality tier (3D) — Auto, Full, Fast or Faster">⚡</button></div></div><div class="trk-grp" id="trkEditGrp" style="display:none"><span class="trk-grp-h">Edit shape — drag the small white dots to reshape · tap road to add one</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkEditReset" onclick="driftEditReset()">↺ Reset</button><button class="trk-ovbtn" id="trkEditUndo" onclick="driftEditUndo()">↶ Undo</button><button class="trk-ovbtn" id="trkEditCopy" data-fresh onclick="driftEditCopy()">⧉ Copy</button><button class="trk-ovbtn" id="trkMarkerAddBtn" onclick="driftMarkerAddToggle()" title="Tap anywhere to add a real track point (bends the road, same as dragging the yellow dots) · drag it to reshape · double-tap a dot to remove it">🟡 Add Point</button></div></div><div class="trk-grp"><div id="scaleBody" style="display:none"><span class="trk-grp-h" style="display:block;margin-bottom:5px">📏 Scale · this map</span><div class="trk-row"><span class="trk-slbl">🎚️ All decor</span><input class="trk-rng" id="scl_all" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('all',driftScalePos2Val(this.value))"><span id="sclv_all" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">✈️ Aircraft</span><input class="trk-rng" id="scl_air" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('air',driftScalePos2Val(this.value))"><span id="sclv_air" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🚤 Boats</span><input class="trk-rng" id="scl_boat" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('boat',driftScalePos2Val(this.value))"><span id="sclv_boat" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🏠 Buildings</span><input class="trk-rng" id="scl_bld" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('bld',driftScalePos2Val(this.value))"><span id="sclv_bld" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🚗 Cars</span><input class="trk-rng" id="scl_traffic" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('traffic',driftScalePos2Val(this.value))"><span id="sclv_traffic" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">💡 Lamps</span><input class="trk-rng" id="scl_lamp" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('lamp',driftScalePos2Val(this.value))"><span id="sclv_lamp" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🏔 Mountains</span><input class="trk-rng" id="scl_mtn" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('mtn',driftScalePos2Val(this.value))"><span id="sclv_mtn" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🚶 People &amp; animals</span><input class="trk-rng" id="scl_life" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('life',driftScalePos2Val(this.value))"><span id="sclv_life" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🎪 Props</span><input class="trk-rng" id="scl_prop" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('prop',driftScalePos2Val(this.value))"><span id="sclv_prop" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🛣️ Roads</span><input class="trk-rng" id="scl_bldroad" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('bldroad',driftScalePos2Val(this.value))"><span id="sclv_bldroad" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🪨 Rocks</span><input class="trk-rng" id="scl_rock" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('rock',driftScalePos2Val(this.value))"><span id="sclv_rock" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🛑 Street Signs</span><input class="trk-rng" id="scl_sign" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('sign',driftScalePos2Val(this.value))"><span id="sclv_sign" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🚂 Trains</span><input class="trk-rng" id="scl_train" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('train',driftScalePos2Val(this.value))"><span id="sclv_train" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🌳 Trees &amp; bushes</span><input class="trk-rng" id="scl_tree" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('tree',driftScalePos2Val(this.value))"><span id="sclv_tree" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🌊 Water</span><input class="trk-rng" id="scl_water" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('water',driftScalePos2Val(this.value))"><span id="sclv_water" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">💧 Waterfall</span><input class="trk-rng" id="scl_waterfall" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('waterfall',driftScalePos2Val(this.value))"><span id="sclv_waterfall" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-cap" style="margin-top:7px;opacity:.85">🏎️ Track &amp; cars</div><div class="trk-row"><span class="trk-slbl">🛣️ Drift Track</span><input class="trk-rng" id="scl_track" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('track',driftScalePos2Val(this.value))"><span id="sclv_track" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row"><span class="trk-slbl">🏎️ Drift Cars</span><input class="trk-rng" id="scl_car" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftScaleSet('car',driftScalePos2Val(this.value))"><span id="sclv_car" class="trk-slbl" style="min-width:44px">1.00×</span></div><div class="trk-row" style="margin-top:7px"><button class="trk-ovbtn" onclick="driftScaleSetBaseline()" style="width:100%" title="Lock the current sizes in as the new 1.0× — every slider re-centers and Reset returns here">✓ Set current sizes as 1.0×</button></div><div class="trk-row" style="margin-top:4px"><button class="trk-ovbtn" onclick="driftScaleResetAll()" style="width:100%">↺ Reset all scales</button></div></div></div><div class="trk-grp trk-carpanel" id="trkCarPickGrp" style="display:none"><div class="trk-carhead"><span class="trk-carhead-t">Drift cars</span><button type="button" class="trk-carswap" onclick="driftCarSwap()" title="Swap the lead and chase cars (and the second pair’s, when it is on)">\u21c4 Swap</button></div><div class="trk-carside"><div class="trk-carslots" id="trkCarSlots">${typeof driftCarSlots==='function'?driftCarSlots():''}</div><div class="trk-carctl"><button type="button" class="trk-ovbtn" id="trkTandemBtn2" onclick="driftTandemToggle()" title="Turn tandem drifting on or off — hides the chase car entirely">\ud83d\udc65 Tandem chase</button><button type="button" class="trk-ovbtn" id="trkPair2Btn" onclick="driftPair2Toggle()" title="Add a second lead + chase pair, spread to the far side of the track">➕ Second pair</button></div><div class="trk-carctl trk-cargap" id="trkCarGapRow"><span class="trk-cargap-l">Chase gap</span><button type="button" class="trk-ovbtn" onclick="driftTandemGapAdj(-0.25)" title="Closer">\u2212</button><span id="trkGapVal">1\u00d7 car length</span><button type="button" class="trk-ovbtn" onclick="driftTandemGapAdj(0.25)" title="Further">\uff0b</button></div><div class="trk-carpicking" id="trkCarPicking">${typeof driftCarPickingLabel==='function'?driftCarPickingLabel():''}</div><div class="trk-carchips" id="trkCarChips">${typeof driftCarChips==='function'?driftCarChips():''}</div></div><div class="trk-carrow trk-cargrid" id="trkCarGrid">${typeof driftCarGrid==='function'?driftCarGrid():driftCarPicker()}</div></div><div class="trk-grp" id="trkResetGrp"><div class="trk-ovrow"><button class="trk-ovbtn" id="trkBldRoadReset" onclick="driftBldRoadReset()" style="display:none">⚠ Reset ALL roads…</button><button class="trk-ovbtn" id="trkSpanReset" onclick="driftSpanReset()" style="display:none">⚠ Reset ALL spans…</button><button class="trk-ovbtn" id="trkLakeReset" onclick="driftLakeReset()" style="display:none" title="Removes every lake and ocean on this map">⚠ Reset ALL water…</button><button class="trk-ovbtn" id="trkRiverReset" onclick="driftRiverReset()" style="display:none" title="Removes every river on this map">⚠ Reset ALL rivers…</button></div></div><div class="trk-grp" id="trkBldRoadGrp" style="display:none"><span class="trk-grp-h">Roads — tap two places to link or unlink · ✏️ draws one freehand · 🗑 removes the one you tap · 🎨 draws it as another class. ↺ Reset auto forgets your link decisions and keeps the roads you drew.</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkBldRoadDraw2" onclick="driftBldRoadDrawToggle()">✏️ Draw road</button><button class="trk-ovbtn" id="trkBldRoadDel2" onclick="driftBldRoadDelToggle()" title="Tap a road on the map to remove it — one you drew, or one the network made">🗑 Remove road</button><button class="trk-ovbtn" id="trkBldRoadStyle2" onclick="driftBldRoadStyleToggle()" title="Tap a road on the map to draw it as the class picked below">🎨 Restyle road</button><button class="trk-ovbtn" id="trkBldRoadClear2" onclick="driftBldRoadClearPaths()" style="display:none" title="Remove every road you drew freehand">🧹 Clear drawn</button><button class="trk-ovbtn" id="trkRoadDelDot" onclick="driftBldRoadDelDot()" style="display:none;background:#e74c3c;color:#fff" title="Delete the point you selected on a drawn road">🗑 Delete point</button><button class="trk-ovbtn" id="trkBldRoadReset2" onclick="driftBldRoadReset()">↺ Reset auto</button></div><div class="trk-ovrow" id="trkRoadClassRow" style="display:none;align-items:flex-start;gap:8px"><span class="trk-lflbl">Class</span><div class="trk-lftypewrap"><div id="trkRoadClasses" class="trk-lftypes"></div><div class="trk-lfhint">The class every new road is drawn at — 🎨 Restyle applies it to one that is already there</div></div></div><div class="trk-ovrow" id="trkBldRoadDrawRow" style="display:none"><button class="trk-ovbtn" onclick="driftBldRoadDrawFinish()" style="background:#2ecc71;color:#fff">✓ Done</button><button class="trk-ovbtn" onclick="driftBldRoadDrawUndo()">↩ Undo</button><button class="trk-ovbtn" onclick="driftBldRoadClearPaths()">🗑 Clear</button></div></div><div class="trk-grp" id="trkLandGrp" style="display:none"><span class="trk-grp-h">Landforms — pick one, then click the ground to place it. ✛ Move drags one that is already there instead of placing another. The sliders drive the one you placed or moved last. ↶ removes it.<span id="trkLandCount" class="trk-lfcount"></span></span><div id="trkLandTiles" class="trk-lftiles"></div><span id="trkLandEmpty" style="display:none;opacity:.75">no landforms in this build</span><div class="trk-ovrow" id="trkLandTypeRow" style="display:none;align-items:flex-start;gap:8px"><span class="trk-lflbl">Reef</span><div class="trk-lftypewrap"><div id="trkLandTypes" class="trk-lftypes"></div><div class="trk-lfhint" id="trkLandTypeHint">Pick a type, then tap the ocean</div></div></div><div class="trk-lfrow"><span class="trk-lflbl">Size</span><input type="range" class="trk-lfrng" id="trkLandS" min="0.1" max="1.5" step="0.05" value="0.5" oninput="driftLandScale(this.value)" onchange="driftLandCommit()"><span id="trkLandSV" class="trk-lfval">0.50x</span></div><div class="trk-lfrow"><span class="trk-lflbl">Turn</span><input type="range" class="trk-lfrng" id="trkLandRot" min="0" max="350" step="10" value="0" oninput="driftLandRot(this.value)" onchange="driftLandCommit()"><span id="trkLandRotV" class="trk-lfval">0°</span></div><div class="trk-lfrow" id="trkLandRockRow"><span class="trk-lflbl">Rock</span><input type="range" class="trk-lfrng" id="trkLandRock" min="0" max="100" step="5" value="100" oninput="driftLandRock(this.value)" onchange="driftLandCommit()"><span id="trkLandRockV" class="trk-lfval">100%</span></div><div class="trk-ovrow" id="trkLandRSRow" style="align-items:center;flex-wrap:nowrap"><span class="trk-lflbl">Style</span><span id="trkLandRS" role="group" aria-label="This landform\u2019s rock style" style="display:flex;flex-wrap:wrap;gap:4px;flex:1"><button type="button" class="trk-ovbtn" data-lrs="" onclick="driftLandRS('')" title="This landform\u2019s rock does as the map does: the Rock style below">\u26f0 As the map</button><button type="button" class="trk-ovbtn" data-lrs="face" onclick="driftLandRS('face')" title="This landform\u2019s rock is one draped face, whatever the map does">\ud83e\udea8 Rock face</button><button type="button" class="trk-ovbtn" data-lrs="blocks" onclick="driftLandRS('blocks')" title="This landform\u2019s rock is stacked blocks, whatever the map does">\ud83e\uddf1 Blocks</button></span></div><div class="trk-ovrow"><button type="button" class="trk-ovbtn" id="trkLandPlace" onclick="driftLandPlaceMode()" style="display:none" title="A press on the ground places the landform you picked">📍 Place</button><button type="button" class="trk-ovbtn" id="trkLandMove" onclick="driftLandMoveToggle()" style="display:none" title="Drag a landform that is already on the map to move it — nothing new is placed">✛ Move</button><button type="button" class="trk-ovbtn" id="trkLandLayout" onclick="driftLandLayout()" style="display:none">🛤 Lay its route</button><button type="button" class="trk-ovbtn" id="trkLandUndo" onclick="driftLandUndo()" style="display:none" title="Remove the last landform you placed">↶ Undo</button><button type="button" class="trk-ovbtn" onclick="driftLandClear()">🗑 Clear</button></div></div><div class="trk-grp" id="trkRockShadeGrp" style="display:none"><span class="trk-grp-h">Rock shade — how light or dark the stone is, on the cliff blocks and the painted face behind them together.</span><div class="trk-lfrow"><span class="trk-lflbl">Shade</span><input type="range" class="trk-lfrng" id="trkRockShade" min="0" max="100" step="1" value="50" oninput="driftRockShadePreview(this.value)" onchange="driftRockShadeSet(this.value)"><span id="trkRockShadeV" class="trk-lfval">Default</span><button type="button" class="trk-ovbtn" onclick="driftRockShadeSet(50)" title="Back to the model\u2019s own sandstone">\u21ba</button></div><span class="trk-grp-h">Rock style — how cliffs, bluffs and mountains are drawn.</span><div class="trk-ovrow" id="trkRockStyle" role="group" aria-label="Rock style"><button type="button" class="trk-ovbtn" data-rs="auto" aria-pressed="false" onclick="driftRockStyleSet('auto')" title="A bluff rising out of the water is one face of rock; every other crag is stacked blocks">\u26f0 By the water</button><button type="button" class="trk-ovbtn" data-rs="face" aria-pressed="false" onclick="driftRockStyleSet('face')" title="Every cliff, bluff and mountain is one draped face of rock">\ud83e\udea8 Rock face</button><button type="button" class="trk-ovbtn" data-rs="blocks" aria-pressed="false" onclick="driftRockStyleSet('blocks')" title="Every cliff, bluff and mountain is stacked blocks of sandstone">\ud83e\uddf1 Blocks</button></div></div><div class="trk-grp" id="trkTerrGrp" style="display:none"><span class="trk-grp-h">Terrain — drag on the ground to reshape it. ⛰ raises · 🔽 lowers · ▱ levels: press where you want the new height, then drag to sweep it flat · 〰 smooths: softens bumps and keeps the slope · the slider is the brush size · Slow, Medium, Fast: how far each drag raises or lowers the ground · ↶ undoes the last stroke</span><div class="trk-ovrow"><button type="button" class="trk-ovbtn on" id="trkTerrUp" onclick="driftTerrDir(1)" title="Raise">⛰️</button><button type="button" class="trk-ovbtn" id="trkTerrDown" onclick="driftTerrDir(-1)" title="Lower">🔽</button><button type="button" class="trk-ovbtn" id="trkTerrLevel" onclick="driftTerrDir(0)" title="Level — press on the height you want, then drag to flatten to it">▱</button><button type="button" class="trk-ovbtn" id="trkTerrSmooth" onclick="driftTerrDir(2)" title="Smooth — soften bumps and ridges, keeping the slope of the land">〰️</button><input type="range" id="trkTerrR" min="1.5" max="14" step="0.5" value="4.5" oninput="driftTerrRadius(this.value)" style="flex:1;min-width:90px"><span id="trkTerrRV" class="trk-grp-h" style="min-width:2.4em;text-align:right">4.5</span><button type="button" class="trk-ovbtn" id="trkTerrUndo" onclick="driftTerrUndo()" style="display:none" title="Undo last stroke">↶</button><button type="button" class="trk-ovbtn" id="trkTerrReset" onclick="driftTerrReset()" title="Clear every terrain edit">🗑</button></div><div class="trk-ovrow" id="trkTerrSpd"><span class="trk-grp-h">Speed</span></div></div><div class="trk-grp" id="trkLakeGrp" style="display:none"><span class="trk-grp-h">Lake tools — \u2795 Add, then tap the map, or press and drag out to the size you want \u00b7 tap a lake to pick it \u00b7 \uff0b Bigger / \uff0d Smaller \u00b7 drag its blue dots to reshape it (double-tap the shore to add one, a dot to take it away) \u00b7 \u271b Move drags it all</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkLakeEdit" onclick="driftLakeEdit()">✎ Edit</button><button class="trk-ovbtn" id="trkLakeMove" onclick="driftLakeMoveToggle()">✛ Move</button><button class="trk-ovbtn" id="trkLakeSmaller" onclick="driftLakeResize(1/_DRIFT_LAY.grow)" title="Make this lake smaller">\uff0d Smaller</button><button class="trk-ovbtn" id="trkLakeBigger" onclick="driftLakeResize(_DRIFT_LAY.grow)" title="Make this lake bigger">\uff0b Bigger</button></div><div class="trk-ovrow"><button class="trk-ovbtn" id="trkLakeAdd" onclick="driftLakeAdd()">➕ Add lake</button><button class="trk-ovbtn" id="trkLakeKettle" onclick="driftLakeShape('kettle')">◯ Kettle</button><button class="trk-ovbtn" id="trkLakeFinger" onclick="driftLakeShape('finger')">▭ Finger</button><button class="trk-ovbtn" id="trkLakeOxbow" onclick="driftLakeShape('oxbow')">☾ Oxbow</button><button class="trk-ovbtn" id="trkLakeCrater" onclick="driftLakeShape('crater')">◉ Crater</button><button class="trk-ovbtn" id="trkLakeInfo" onclick="driftLakeInfo()">ⓘ Lake</button><button class="trk-ovbtn" id="trkLakeSel" onclick="driftLakeSelect()">🔁 1/1</button><button class="trk-ovbtn" id="trkLakeDel" onclick="driftLakeDelete()" style="background:#b03a3a;border-color:#b03a3a;color:#fff">🗑 Delete this lake</button></div></div><div class="trk-grp" id="trkOceanGrp" style="display:none"><span class="trk-grp-h">Ocean tools — the dots are the COASTLINE: drag them to shape the shore, and the sea runs from there out to the edge of the map · ✛ Move drags the whole coast · ⇥ Pull sea back slides it out to the shore it faces, shape and all · 🔁 cycles the oceans on this map · 🗑 deletes this ocean</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkOceanEdit" onclick="driftLakeEdit()">✎ Edit shore</button><button class="trk-ovbtn" id="trkOceanMove" onclick="driftLakeMoveToggle()">✛ Move coast</button><button class="trk-ovbtn" id="trkOceanPull" onclick="driftOceanPullBack()" title="Slide the whole coast out to the shore it faces, keeping its shape — for an ocean already on the map that floods half of it">⇥ Pull sea back</button></div><div class="trk-ovrow"><button class="trk-ovbtn" id="trkOceanAdd" onclick="driftOceanAdd()">🌊 Add ocean</button><button class="trk-ovbtn" id="trkOceanSel" onclick="driftLakeSelect()">🔁 1/1</button><button class="trk-ovbtn" id="trkOceanDel" onclick="driftLakeDelete()" style="background:#b03a3a;border-color:#b03a3a;color:#fff">🗑 Delete ocean</button></div></div><div class="trk-grp" id="trkRiverGrp" style="display:none"><span class="trk-grp-h">River width</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkRvW0" onclick="driftRiverWStyle(0)">› Thin</button><button class="trk-ovbtn" id="trkRvW1" onclick="driftRiverWStyle(1)">≈ Medium</button><button class="trk-ovbtn" id="trkRvW2" onclick="driftRiverWStyle(2)">▬ Thick</button><button class="trk-ovbtn" id="trkRvW3" onclick="driftRiverWStyle(3)">🌊 Mix</button></div><div class="trk-ovrow"><button class="trk-ovbtn" id="trkRvAdd" onclick="driftRiverAdd()">➕ Auto</button><button class="trk-ovbtn" id="trkRvDraw" onclick="driftRiverDraw()">✏️ Dot by dot</button><button class="trk-ovbtn" id="trkRvInfo" onclick="_d3waterCard('river')">ⓘ</button><button class="trk-ovbtn" id="trkRvMany" onclick="driftRiverAddMany()">💦 +Network</button><button class="trk-ovbtn" id="trkRvSel" onclick="driftRiverSelect()">🔁 1/1</button><button class="trk-ovbtn" id="trkRvDel" onclick="driftRiverDelete()">🗑 Delete</button><button class="trk-ovbtn" id="trkRvClr" onclick="driftRiverDeleteAll()" style="background:#b03a3a;border-color:#b03a3a;color:#fff">🧹 Clear all</button></div><div class="trk-ovrow" title="Move or turn the whole river at once, instead of one handle at a time"><button class="trk-ovbtn" id="trkRvMove" onclick="driftRiverMoveToggle()">✋ Move river</button><button class="trk-ovbtn" id="trkRvRotL" onclick="driftRiverRotate(-15)">↺ 15°</button><button class="trk-ovbtn" id="trkRvRotR" onclick="driftRiverRotate(15)">↻ 15°</button></div></div><div class="trk-grp" id="trkStreamGrp" style="display:none"><span class="trk-grp-h">Stream tools — a thin creek laid on the ground: drag its dots, double-tap the map to add a dot, double-tap a dot to remove it · it slips under roads, rails and buildings · trout hold in the pools</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkStW0" onclick="driftStreamWStyle(0)">· Trickle</button><button class="trk-ovbtn" id="trkStW3" onclick="driftStreamWStyle(3)">⁓ Brook</button><button class="trk-ovbtn" id="trkStW1" onclick="driftStreamWStyle(1)">〰 Creek</button><button class="trk-ovbtn" id="trkStW2" onclick="driftStreamWStyle(2)">≈ Stream</button></div><div class="trk-ovrow"><button class="trk-ovbtn" id="trkStAdd" onclick="driftStreamAdd()">➕ Auto</button><button class="trk-ovbtn" id="trkStDraw" onclick="driftStreamDraw()">✏️ Dot by dot</button><button class="trk-ovbtn" id="trkStSpring" onclick="driftSpringArm()">⛲ Spring</button><button class="trk-ovbtn" id="trkStHealth" onclick="driftBrookHealth()">🔬 Health</button><button class="trk-ovbtn" id="trkStInfo" onclick="_d3waterCard('stream')">ⓘ</button><button class="trk-ovbtn" id="trkStSel" onclick="driftStreamSelect()">🔁 1/1</button><button class="trk-ovbtn" id="trkStDel" onclick="driftStreamDelete()">🗑 Delete</button><button class="trk-ovbtn" id="trkStClr" onclick="driftStreamDeleteAll()" style="background:#b03a3a;border-color:#b03a3a;color:#fff">🧹 Clear all</button></div><div class="trk-ovrow" title="Move the whole stream at once"><button class="trk-ovbtn" id="trkStMove" onclick="driftStreamMoveToggle()">✋ Move stream</button></div></div><div class="trk-grp" id="trkRailGrp" style="display:none"><span class="trk-grp-h">Train</span><div class="trk-ovrow" title="Instant loop shape - replaces the current track, no drawing needed"><button class="trk-ovbtn" onclick="driftRailPreset(1)">⭕ Oval Loop</button><button class="trk-ovbtn" onclick="driftRailPreset(2)">▭ Racetrack Loop</button><button class="trk-ovbtn" onclick="driftRailPreset(3)">🌀 Wavy Loop</button></div><div class="trk-ovrow"><button class="trk-ovbtn" id="trkTrn0" onclick="driftSetTrain(0)">🚂 Steam</button><button class="trk-ovbtn" id="trkTrn1" onclick="driftSetTrain(1)">🚆 Passenger</button><button class="trk-ovbtn" id="trkTrn2" onclick="driftSetTrain(2)">🚇 Subway</button><button class="trk-ovbtn" id="trkTrn3" onclick="driftSetTrain(3)">🚄 Amtrak</button><button class="trk-ovbtn" id="trkTrn4" onclick="driftSetTrain(4)">🚃 Freight</button><button class="trk-ovbtn" id="trkTrn5" onclick="driftSetTrain(5)">🚈 Metro</button></div><div class="trk-ovrow"><button class="trk-ovbtn" id="trkRailLoop" onclick="driftRailCloseLoop()" title="Snap last point to first and close into a continuous loop">⭕ Close loop</button><button class="trk-ovbtn" id="trkRail2Btn" onclick="driftToggleRail2Track()" title="Add a parallel 2nd track with grass between">🛤 2nd Track</button><button class="trk-ovbtn" id="trkRailElev" onclick="driftRailElevToggle()" title="Raise the line onto a concrete viaduct with a road + sidewalks on each side — buildings snap to the outer roads">🏙 Elevated</button></div><div class="trk-ovrow"><button class="trk-ovbtn" id="trkRailAdd" onclick="driftRailAddTrack()" title="Store this track and start drawing a new separate one">➕ Add track</button><button class="trk-ovbtn" id="trkRailSel" onclick="driftRailSelectTrack()" title="Cycle which track is being edited">🔁 1/1</button><button class="trk-ovbtn" id="trkRailMove" onclick="driftRailMoveToggle()" title="Drag anywhere to slide the whole track in one piece">✥ Move track</button></div><div class="trk-ovrow" id="trkRail2TrainGrp" style="display:none"><span class="trk-slbl">Track 2</span><button class="trk-ovbtn" id="trkTrn2_0" onclick="driftSetTrain2(0)">🚂 Steam</button><button class="trk-ovbtn" id="trkTrn2_1" onclick="driftSetTrain2(1)">🚆 Passenger</button><button class="trk-ovbtn" id="trkTrn2_2" onclick="driftSetTrain2(2)">🚇 Subway</button><button class="trk-ovbtn" id="trkTrn2_3" onclick="driftSetTrain2(3)">🚄 Amtrak</button><button class="trk-ovbtn" id="trkTrn2_4" onclick="driftSetTrain2(4)">🚃 Freight</button><button class="trk-ovbtn" id="trkTrn2_5" onclick="driftSetTrain2(5)">🚈 Metro</button></div><div class="trk-ovrow"><button class="trk-ovbtn" id="trkCarMult1" onclick="driftSetCarMult(1)" title="Normal number of cars">×1 Cars</button><button class="trk-ovbtn" id="trkCarMult2" onclick="driftSetCarMult(2)" title="Double the cars">×2 Cars</button><button class="trk-ovbtn" id="trkCarMult3" onclick="driftSetCarMult(3)" title="Triple the cars">×3 Cars</button></div><div class="trk-ovrow" style="align-items:center;gap:6px"><span class="trk-slbl">🏃 Speed</span><input class="trk-rng" id="trkRailSpd" style="min-width:60px" type="range" min="0" max="1" step="0.001" value="0.5" oninput="driftSetTrainSpeed(this.value)" title="How fast the trains run, against a car on the highway: 1.0× as fast as one"><span id="trkRailSpdV" class="trk-slbl" style="min-width:40px;white-space:nowrap">1.0× highway</span></div><div class="trk-ovrow" style="align-items:center;gap:6px"><span class="trk-slbl">📏 Track size</span><input class="trk-rng" id="trkRailScl" type="range" min="0" max="1" step="0.001" value="0.111" oninput="driftRailScaleSet(this.value)" title="Grow or shrink the whole rail loop around its center"><span id="trkRailSclV" class="trk-slbl" style="min-width:40px">1.0×</span></div><div class="trk-ovrow" id="trkRailNote" style="display:none"><span style="font-size:11.5px;opacity:.95">🟠 Drag a tan dot to bend the track · tap the grass to extend it · double-tap a dot to remove it</span></div>
<div class="trk-ovrow" id="trkRail3DDrawRow" style="display:none;gap:6px"><button class="trk-ovbtn" id="trkDrawRailBtn" onclick="driftRailDrawToggle()" title="Draw track — tap the 3D map to place points" style="background:#2f6fb0;color:#fff">🛤️ Draw track (3D)</button><button class="trk-ovbtn" id="trkDrawRailDone" onclick="driftRailDrawFinish()" title="Finish track" style="display:none;background:#2ecc71;color:#fff;font-weight:bold">✓ Done</button><button class="trk-ovbtn" id="trkDrawRailUndo" onclick="driftRailDrawUndo()" title="Undo last point" style="display:none">↩ Undo</button></div><div class="trk-ovrow" id="trkRailReset" style="display:none"><button class="trk-ovbtn" onclick="driftRailClear()">✕ Clear track</button></div></div><div class="trk-grp" id="trkAircraftGrp" style="display:none"><span class="trk-grp-h">✈️ Aircraft — check which fly around the map</span><div id="fleetGrid" class="trk-ovrow" style="flex-wrap:wrap;gap:4px"></div></div><div class="trk-grp" id="trkBoatGrp" style="display:none"><span class="trk-grp-h">⛴️ Boats — check which sail the lake &amp; river</span><div id="boatGrid" class="trk-ovrow" style="flex-wrap:wrap;gap:4px"></div></div><div class="trk-grp" id="trkBridgeGrp" style="display:none"><span class="trk-grp-h">Bridge style</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkBrS0" onclick="driftSpanStyle('bridge',0)">🌉 Concrete</button><button class="trk-ovbtn" id="trkBrS1" onclick="driftSpanStyle('bridge',1)">🪵 Wood</button><button class="trk-ovbtn" id="trkBrS2" onclick="driftSpanStyle('bridge',2)">🧱 Stone</button></div></div><div class="trk-grp" id="trkTunnelGrp" style="display:none"><span class="trk-grp-h">Tunnel style</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkTnS0" onclick="driftSpanStyle('tunnel',0)">🌿 Hill</button><button class="trk-ovbtn" id="trkTnS1" onclick="driftSpanStyle('tunnel',1)">⛰️ Mountain</button><button class="trk-ovbtn" id="trkTnS2" onclick="driftSpanStyle('tunnel',2)">🏔️ Snowy</button></div></div><div class="trk-grp" id="trkBldGrp" style="display:none"><span class="trk-grp-h">Buildings</span><div class="trk-ovrow" style="margin-top:4px"><button class="trk-ovbtn" id="trkVillageReset" onclick="driftVillageReset()">⚠ Reset village…</button></div></div><div class="trk-grp" id="trkRockGrp" style="display:none"><span class="trk-grp-h">Rocks — tap river to add, drag to move, ✕ to delete</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkRkS" onclick="driftRockSize('s')">● Small</button><button class="trk-ovbtn" id="trkRkM" onclick="driftRockSize('m')">⬤ Medium</button><button class="trk-ovbtn" id="trkRkL" onclick="driftRockSize('l')">⬤ Large</button><button class="trk-ovbtn" id="trkRkAuto" onclick="driftRockAuto()">⟳ Auto-scatter</button><button class="trk-ovbtn" id="trkRkAdd" onclick="driftRockAddMore()">➕ Add more</button><button class="trk-ovbtn" id="trkRkClear" onclick="driftRockClear()">🗑 Clear all</button></div></div><div class="trk-grp" id="trkLampGrp" style="display:none"><span class="trk-grp-h">Lights — tap anywhere to add, drag to move, ✕ to delete</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkLmp0" onclick="driftLampStyle(0)">🟡 Street</button><button class="trk-ovbtn" id="trkLmp1" onclick="driftLampStyle(1)">🏮 Lantern</button><button class="trk-ovbtn" id="trkLmp2" onclick="driftLampStyle(2)" title="An over-the-road start-light gantry — runs red→amber→green when the race starts">🚦 Start lights</button></div></div><div class="trk-grp" id="trkSignGrp" style="display:none"><span class="trk-grp-h">Street signs — tap a road to add, drag to move, ✕ to delete</span><div class="trk-ovrow"><button class="trk-ovbtn" id="trkSgn0" onclick="driftSignStyle(0)">🛑 Stop</button><button class="trk-ovbtn" id="trkSgn1" onclick="driftSignStyle(1)">⚠️ Yield</button><button class="trk-ovbtn" id="trkSgn2" onclick="driftSignStyle(2)">⛔ Round</button></div><div class="trk-ovrow"><button class="trk-ovbtn" id="trkSgnClr" onclick="driftSignClearAll()" style="background:#b03a3a;border-color:#b03a3a;color:#fff">🧹 Clear all</button></div></div><div class="trk-grp" id="trkSceneryGrp" style="display:none"><span class="trk-grp-h">Trees &amp; Shrubs — tap grass to place · drag to move · ✕ to remove</span><div class="trk-ovrow" style="margin-bottom:5px"><button class="trk-ovbtn" id="trkScSzS" onclick="driftScenerySize('s')">● Small</button><button class="trk-ovbtn" id="trkScSzM" onclick="driftScenerySize('m')">⬤ Medium</button><button class="trk-ovbtn" id="trkScSzL" onclick="driftScenerySize('l')">⬤ Large</button></div><div id="scPicker" style="display:flex;flex-wrap:wrap;gap:3px"></div></div><div class="trk-grp" id="trkMtnGrp" style="display:none"><span class="trk-grp-h">Mountains — <b>tap the grass</b> to add a hill. <b>Tap a hill</b> to select it (turns orange), then <b>drag it to move</b>, use the <b>Size</b> / <b>Bury</b> sliders, or tap <b>🗑 Remove</b>. Green/orange dots add road / rail tunnels; double-tap a portal to remove it.</span><div class="trk-ovrow" style="margin-bottom:2px"><button class="trk-ovbtn" id="trkMtSt0" onclick="driftMtnStyle(0)">🌲 Forest</button><button class="trk-ovbtn" id="trkMtSt1" onclick="driftMtnStyle(1)">🟫 Rock</button><button class="trk-ovbtn" id="trkMtSt2" onclick="driftMtnStyle(2)">🪨 Stone</button><button class="trk-ovbtn" id="trkMtSt3" onclick="driftMtnStyle(3)">💧 Falls</button><button class="trk-ovbtn" id="trkMtSt4" onclick="driftMtnStyle(4)">🗻 Spires</button><button class="trk-ovbtn" id="trkMtSt5" onclick="driftMtnStyle(5)">💎 Crystal</button><button class="trk-ovbtn" id="trkMtSt6" onclick="driftMtnStyle(6)">⛰️ Karst</button><button class="trk-ovbtn" id="trkMtSt7" onclick="driftMtnStyle(7)">🏔️ Alpine</button></div><div class="trk-ovrow" style="margin-bottom:2px;align-items:center;gap:8px"><span style="font-size:11px;opacity:0.85;min-width:30px">Size</span><input type="range" id="mtnSizeR" min="0" max="100" value="30" oninput="driftMtnSizeSet(this.value)" style="flex:1;min-width:70px"><span style="font-size:11px;opacity:0.85;min-width:30px">Bury</span><input type="range" id="mtnBuryR" min="0" max="100" value="0" oninput="driftMtnBurySet(this.value)" style="flex:1;min-width:70px"></div><div class="trk-ovrow" style="margin-bottom:2px;align-items:center;gap:8px"><span id="mtnSelInfo" style="font-size:11px;opacity:0.85;flex:1">Tap a hill to select it</span><button class="trk-ovbtn" id="mtnMoveBtn" onclick="driftMtnMoveBtn()" title="Tap a hill to select it, tap Move, then tap a new spot">✛ Move hill</button><button class="trk-ovbtn" id="mtnDelBtn" onclick="driftMtnRemove()" style="background:#d23a3a;border-color:#d23a3a;color:#fff;font-weight:700">🗑 Remove hill</button><button class="trk-ovbtn" id="mtnClearBtn" onclick="driftMtnClearAll()" title="Remove every hill on this map" style="background:#7d1d1d;border-color:#7d1d1d;color:#fff;font-weight:700">🗑 Remove all</button></div></div><div class="trk-ovnote" id="trkStartNote" style="display:none">Tap or drag the <b>road</b> to move the start / finish line.</div><div class="trk-ovnote" id="trkEditNote" style="display:none">Drag <b>dots</b> to reshape · tap the <b>road</b> to add a dot · double-tap a dot to remove · <b>↶ Undo</b> steps back · <b>Done</b> saves.</div><div class="trk-ovnote" id="trkVillageNote" style="display:none">Pick a building, tap <b>grass</b> to place it · drag a <b>dot</b> to move · <b>\u27f3</b> changes its surroundings · <b>✕</b> deletes · drag <b>G</b> to move the grandstand, <b>↻</b> to spin it.</div><div class="trk-ovnote" id="trkSceneryNote" style="display:none">tap <b>grass</b> to place · drag to move · tap <b>✕</b> to remove.</div><div class="trk-ovnote" id="trkBldRoadNote" style="display:none">Tap two buildings to <b>link or unlink</b> a road. <b>Drag the road</b> to bend it, <b>double-tap a dot</b> to remove it. <b>↺ Reset roads</b> restores the auto layout. Or switch to <b>Draw mode</b> to freehand roads like a track.</div><div class="trk-ovnote" id="trkLakeNote" style="display:none">Drag the <b>blue dots</b> to reshape the lake · drag the <b>\u2693 dock</b> to move it · tap the <b>edge</b> to add a point · double-tap a point to remove.</div><div class="trk-ovnote" id="trkRiverNote" style="display:none">Tap the <b>grass</b> to extend the river · drag <b>dots</b> to bend it · double-tap to remove · the road bridges it automatically.</div><div class="trk-ovnote" id="trkSpanNote" style="display:none">Tap the <b>road</b> to drop a bridge/tunnel · <b>drag</b> a marker to move it · drag tunnels together to merge · tap a marker to remove.</div></div></div><div class="trk-ovbl"><button class="trk-ovplay" id="trkDoneBtn" onclick="driftDoneEditing()" title="Finish editing" style="display:none;background:rgba(34,160,107,.96);font-weight:800">✓ Done</button></div><div class="trk-coach" id="trkCoachBar" style="display:none"><div class="tc-top"><span class="tc-chip" id="tcChip">Coach</span></div><div class="tc-line" id="tcLine">Hit ▶ Play to watch the phases as the car laps.</div><div class="tc-hud" id="tcHud">β 0°</div><div class="tc-drill" id="tcDrill" style="display:none"></div></div></div>
      <div id="uniTrackSide" style="display:none">
          <div id="trkBuildPanel" class="trk-build" style="display:none">
            <div class="trk-cap" style="margin-bottom:4px">Chain straights &amp; turns, or start from a shape</div>
            <div class="trk-row" style="gap:6px;align-items:center" title="How big the whole track is on the map. Buildings, roads and vehicles keep their size — the circuit itself grows or shrinks around them."><span class="trk-slbl">Size</span><input class="trk-rng" id="trkBuildTsc" type="range" min="0.5" max="4" step="0.1" value="2" oninput="driftBuildTscLbl(this.value)" onchange="driftBuildTsc(this.value)"><span id="trkBuildTscV" class="trk-slbl" style="min-width:34px">2.0×</span></div>
            <div class="trk-row" style="gap:6px;align-items:center" title="Radius of the turns you add next, and the length of the straights — this shapes the track, it does not resize it."><span class="trk-slbl">Turns</span><input class="trk-rng" id="trkBuildSize" type="range" min="34" max="150" step="2" value="84" oninput="driftBuildSize(this.value)"><span id="trkBuildSizeV" class="trk-slbl" style="min-width:34px">84</span></div>
            <div class="trk-row" style="flex-wrap:wrap;gap:6px;margin-top:6px">
              <button class="trk-pat" onclick="driftBuildAdd('S',0)">⬆ Straight</button>
              <button class="trk-pat" onclick="driftBuildAdd('L',90)">↰ Left ¼</button>
              <button class="trk-pat" onclick="driftBuildAdd('L',180)">↰ Left ½</button>
              <button class="trk-pat" onclick="driftBuildAdd('R',90)">↱ Right ¼</button>
              <button class="trk-pat" onclick="driftBuildAdd('R',180)">↱ Right ½</button>
            </div>
            <div class="trk-row" style="flex-wrap:wrap;gap:6px;margin-top:6px;align-items:center">
              <span class="trk-slbl" style="opacity:.75">Start from</span>
              <button class="trk-pat" onclick="driftBuildStarter('oval')" title="Two long straights and two half turns — closes exactly">⭕ Oval</button>
              <button class="trk-pat" onclick="driftBuildStarter('racetrack')" title="Long straights, short ends — closes exactly">▭ Racetrack</button>
              <button class="trk-pat" onclick="driftBuildStarter('square')" title="Four equal straights and four quarter turns — closes exactly">⬛ Square</button>
              <button class="trk-pat" onclick="driftBuildStarter('kidney')" title="One tight end, one open end — closes exactly">🫘 Kidney</button>
              <button class="trk-pat" onclick="driftBuildStarter('fig8')" title="Crosses over itself — closes exactly">∞ Figure 8</button>
            </div>
            <div class="trk-seglist" id="trkBuildList" style="margin-top:8px"></div>
            <div class="trk-note" id="trkBuildHint" style="margin-top:6px"></div>
            <div class="trk-row" style="gap:6px;margin-top:8px;align-items:center"><input id="trkBuildName" class="trk-name" placeholder="Track name" maxlength="22"><button class="trk-pat" onclick="driftBuildUndo()">↶ Undo</button><button class="trk-pat" onclick="driftBuildClear()">🗑 Clear</button></div>
            <div class="trk-row" style="gap:6px;margin-top:6px;align-items:center"><span class="trk-slbl">Type</span><button class="trk-pat on" id="trkBuildMode3d" onclick="driftBuildSetMode('3d')" title="Tracks are 3D">🧊 3D</button></div><div class="trk-row" style="gap:6px;margin-top:6px"><button class="trk-pat trk-save" onclick="driftBuildSave()">💾 Save</button><button class="trk-pat" onclick="driftBuildCancel()">✕ Cancel</button><button class="trk-pat trk-del" id="trkBuildDel" onclick="driftBuildDelete()" style="display:none">🗑 Delete</button></div>
          </div>
      </div>

`;
}
if(typeof window.render!=='function')window.render=function(){};
if(typeof window.setView!=='function')window.setView=function(){};
if(typeof window.openAnatomy!=='function')window.openAnatomy=function(){};
if(typeof window.closeAnatomy!=='function')window.closeAnatomy=function(){};
if(typeof window.rcgWelcomeClose!=='function')window.rcgWelcomeClose=function(){};
if(typeof window.uniMode!=='function')window.uniMode=function(m){if(m==='track')driftLaunch('map');};
if(typeof window.updBulkBar!=='function')window.updBulkBar=function(){};
if(typeof window.setPillStyles!=='function')window.setPillStyles=function(){};
if(typeof window.setTogBtn!=='function')window.setTogBtn=function(){};
if(typeof window.filterByStat!=='function')window.filterByStat=function(){};
if(typeof window.showConfirm!=='function')window.showConfirm=function(m,cb){if(confirm(m)&&cb)cb();};
function driftLaunch(what){
if(what==='studios'){driftWelcomePage('studios');return;}
if(what==='maps'){driftWelcomeMapsFill();driftWelcomePage('maps');return;}
if(what==='new'){hwNewFill();driftWelcomePage('new');return;}
if(what==='learn'){try{if(typeof openAnatomy==='function')openAnatomy();}catch(e){}return;}
if(what==='guide'){window._hwGuideGo=1;what='map';}
var w=document.getElementById('driftWelcome');
if(w)w.style.display='none';
driftOpenMap();
}
function _driftTopStack(tools,rows,vw,gap,top0){
gap=(gap==null)?6:gap;
var top=(top0==null)?10:top0,out=[],i;
for(i=0;i<(rows||[]).length;i++){
var w=(rows[i]&&rows[i].w)||0,h=(rows[i]&&rows[i].h)||0;
if(tools&&tools.w>0&&tools.b>top&&(tools.r>vw-w-gap*2))top=Math.round(tools.b+gap);
out.push(top);
if(h>0)top=Math.round(top+h+gap);
}
return out;
}
function _driftDockFit(colB,barT,dockH,gap){
gap=(gap==null)?8:gap;
var lo=(colB||0)+gap,band=Math.max(40,(barT||0)-gap-lo);
var h=Math.min(dockH||0,band);
return {top:Math.round(lo+Math.max(0,(band-h)/2)),maxH:Math.round(band)};
}
function driftTopFit(){
try{
var t=document.querySelector('#driftApp .trk-tools');
var tr=t?t.getBoundingClientRect():null;
var box=tr?{w:tr.width,r:tr.right,b:tr.bottom}:null;
var ids=['topActions'],els=[],rows=[],i,e,r;
for(i=0;i<ids.length;i++){
e=document.getElementById(ids[i]);
if(!e||e.style.display==='none'||!e.offsetParent&&getComputedStyle(e).position!=='fixed'){els.push(null);rows.push({w:0,h:0});continue;}
r=e.getBoundingClientRect();
if(!(r.width>1&&r.height>1)){els.push(null);rows.push({w:0,h:0});continue;}
els.push(e);rows.push({w:r.width,h:r.height});
}
if(!els.some(function(x){return !!x;}))return;
var f=_driftTopStack(box,rows,window.innerWidth||390);
for(i=0;i<els.length;i++){
if(!els[i])continue;
els[i].style.top='calc('+f[i]+'px + env(safe-area-inset-top,0px))';
}
var dk=document.getElementById('rcgViewDock');
if(dk&&dk.offsetParent&&dk.style.display!=='none'){
var dr=dk.getBoundingClientRect();
if(dr.width>1&&dr.height>1){
var colB=0,j;
for(j=0;j<els.length;j++){
if(!els[j])continue;
var er=els[j].getBoundingClientRect();
if(er.right>dr.left+2&&er.left<dr.right-2&&er.bottom>colB)colB=er.bottom;
}
var tb=document.querySelector('#driftApp .trk-ovbl'),bt=window.innerHeight;
if(tb){var br=tb.getBoundingClientRect();if(br.height>1&&br.top>0)bt=br.top;}
var nat=dk.scrollHeight||dr.height;
var d=_driftDockFit(colB,bt,nat);
var pr=dk.offsetParent.getBoundingClientRect();
dk.style.transform='none';
dk.style.top=Math.round(d.top-pr.top)+'px';
dk.style.maxHeight=d.maxH+'px';
}
}
}catch(_tf){}
}
(function _driftTopStackWatch(){
try{window.addEventListener('resize',driftTopFit);
window.addEventListener('orientationchange',driftTopFit);
setInterval(driftTopFit,1100);}catch(_w){}
})();
var _HW_SKY_KEYS=[
[0, '#050915','#0b1631','#16254a','#1b2e4a','#13303d','#0a1d26', 1, .18, 0, 1, 1, 1, .34,.62,'#0c1a3f',.22,0],
[4, '#050915','#0b1631','#16254a','#1b2e4a','#13303d','#0a1d26', 1, .18, 0, 1, 1, 1, .34,.62,'#0c1a3f',.22,0],
[5.3, '#0e1a3a','#2a3d66','#c86a5a','#3a4a6a','#1e4152','#0f2a36', .55, .5, .35,.6, 1, 1, .5, .8, '#1a1a3f',.16,.2],
[6.6, '#27406a','#7a7fa1','#f2a764','#5a6d8a','#2b6274','#15323f', 0, .85, 1, 0, .6, .6, .82,1, '#3a2a40',.06,.8],
[8.2, '#3b78c4','#8ab8e6','#d8e9f5','#7b9bb8','#2f7a93','#1b4a5c', 0, .95, 1, 0, 0, 0, 1.02,1.05,'#000',0, 1],
[12, '#2f6fc2','#7fb3e4','#cfe3f3','#7f9fbb','#2f7f98','#1c4d60', 0, .95, 1, 0, 0, 0, 1.04,1.06,'#000',0, 1],
[16, '#3367b4','#8fb1dc','#dbe3ee','#8197b3','#2e7390','#1a4557', 0, .95, 1, 0, 0, 0, 1, 1.04,'#000',0, 1],
[17.6,'#3b6aa8','#9aa8c8','#f0c08a','#6e7d9a','#3b6a86','#1b3f4f', 0, .9, 1, 0, .2, .2, .95,1, '#3a2010',.04,.8],
[19, '#2a2f66','#8a5a7c','#f08a4e','#4a3a5c','#3b4c6e','#1c2c42', .25, .7, .8, .3, .9, .9, .6, .9, '#2a1a3f',.14,.3],
[20.5,'#0c1536','#2a2e5a','#a35a44','#2a3050','#1c3449','#0e2230', .7, .3, .25,.8, 1, 1, .42,.7, '#101a40',.2, 0],
[21.7,'#050915','#0b1631','#16254a','#1b2e4a','#13303d','#0a1d26', 1, .18, 0, 1, 1, 1, .34,.62,'#0c1a3f',.22,0],
[24, '#050915','#0b1631','#16254a','#1b2e4a','#13303d','#0a1d26', 1, .18, 0, 1, 1, 1, .34,.62,'#0c1a3f',.22,0]];
var _HW_SKY_NAMES=['top','mid','hor','haze','sea0','sea1','stars','cloud','sun','moon','win','lamp','bright','sat','tint','tinta','day'];
function _hwHexRgb(h){h=String(h||'#000').replace('#','');if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
return [parseInt(h.slice(0,2),16)||0,parseInt(h.slice(2,4),16)||0,parseInt(h.slice(4,6),16)||0];}
function _hwRgbHex(c){return '#'+c.map(function(v){v=Math.max(0,Math.min(255,Math.round(v)));return (v<16?'0':'')+v.toString(16);}).join('');}
function hwMixHex(a,b,t){var A=_hwHexRgb(a),B=_hwHexRgb(b);return _hwRgbHex([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t]);}
function hwTitleBand(h){h=((h%24)+24)%24;
if(h<5||h>=21)return {k:'night',label:'Night',icon:'🌙'};
if(h<8)return {k:'dawn',label:'Dawn',icon:'🌅'};
if(h<17)return {k:'day',label:'Day',icon:'☀️'};
return {k:'dusk',label:'Dusk',icon:'🌇'};}
function hwTitleSky(hour){
var h=(typeof hour==='number'&&isFinite(hour))?(((hour%24)+24)%24):0,K=_HW_SKY_KEYS,i,a=K[0],b=K[1];
for(i=0;i<K.length-1;i++)if(h>=K[i][0]&&h<=K[i+1][0]){a=K[i];b=K[i+1];break;}
var t=(b[0]>a[0])?(h-a[0])/(b[0]-a[0]):0,o={hour:h},j;
for(j=0;j<_HW_SKY_NAMES.length;j++){var va=a[j+1],vb=b[j+1];
o[_HW_SKY_NAMES[j]]=(typeof va==='string')?hwMixHex(va,vb,t):+(va+(vb-va)*t).toFixed(3);}
var su=(h-6)/12,se=(su>=0&&su<=1)?Math.sin(Math.PI*su):0;
o.sunX=Math.round(1110-640*Math.max(0,Math.min(1,su)));o.sunY=Math.round(330-300*se);
var mu=(((h-19)+24)%24)/10,me=(mu>=0&&mu<=1)?Math.sin(Math.PI*mu):0;
o.moonX=Math.round(1110-640*Math.max(0,Math.min(1,mu)));o.moonY=Math.round(320-270*me);
var B=hwTitleBand(h);o.band=B.k;o.label=B.label;o.icon=B.icon;
return o;
}
function hwTitleSkyVars(S){
return {'--hw-sky0':S.top,'--hw-sky1':S.mid,'--hw-sky2':S.hor,'--hw-haze':S.haze,'--hw-sea0':S.sea0,'--hw-sea1':S.sea1,
'--hw-stars':S.stars,'--hw-cloud':S.cloud,'--hw-sun':S.sun,'--hw-moon':S.moon,'--hw-win':S.win,'--hw-lamp':S.lamp,
'--hw-bright':S.bright,'--hw-sat':S.sat,'--hw-tint':S.tint,'--hw-tinta':S.tinta,'--hw-day':S.day,
'--hw-sunx':S.sunX+'px','--hw-suny':S.sunY+'px','--hw-moonx':S.moonX+'px','--hw-moony':S.moonY+'px'};
}
function hwTitleHour(now){
try{var f=window._HW_TITLE_HOUR;if(typeof f==='number'&&isFinite(f))return f;}catch(_f){}
var d=now||new Date();return d.getHours()+d.getMinutes()/60;
}
function hwTitleAgo(then,now){
if(!(then>0)||!(now>0)||now<then)return '';
var s=(now-then)/1000;
if(s<90)return 'just now';
if(s<3600)return Math.round(s/60)+' min ago';
if(s<86400*1.5)return Math.round(s/3600)+' h ago';
if(s<86400*13.5)return Math.round(s/86400)+' days ago';
if(s<86400*60)return Math.round(s/(86400*7))+' weeks ago';
return Math.round(s/(86400*30.4))+' months ago';
}
var _HW_SK_PAL={water:'#2d7f9d',salt:'#1f6a8f',river:'#3f9bbb',road:'#b9ab8e',hw:'#d8cdb0',rail:'#e6e6ea',
track:'#f0b85a',trackEdge:'#2a1d0c',bld:'#efe7d4',mtn:'#6b7a74',mtnTop:'#dfe5e4',runway:'#9aa0a6',quay:'#8c7a62',
frame:'rgba(255,255,255,.14)'};
function hwSkPts(a){var o=[],i;if(!Array.isArray(a))return o;
for(i=0;i<a.length;i++){var p=a[i],x,y;if(!p)continue;
if(Array.isArray(p)){x=+p[0];y=+p[1];}else{x=+p.x;y=+p.y;}
if(isFinite(x)&&isFinite(y))o.push([x,y]);}
return o;}
function hwSketchBounds(L){
var b={x0:1e18,y0:1e18,x1:-1e18,y1:-1e18},n=0;
function pt(x,y,m){m=m||0;if(!isFinite(x)||!isFinite(y))return;n++;
if(x-m<b.x0)b.x0=x-m;if(y-m<b.y0)b.y0=y-m;if(x+m>b.x1)b.x1=x+m;if(y+m>b.y1)b.y1=y+m;}
function all(P,m){var q=hwSkPts(P),i;for(i=0;i<q.length;i++)pt(q[i][0],q[i][1],m);}
function each(A,f){if(Array.isArray(A))for(var i=0;i<A.length;i++)if(A[i])f(A[i]);}
all(L.track,0);each(L.lakes,function(k){all(k,0);});each(L.rivers,function(r){all(r,0);});all(L.rail,0);
each(L.roads,function(r){all(r,0);});
each(L.village,function(v){pt(+v.x,+v.y,Math.min(160,(+v.w>0?+v.w:60)/2));});
each(L.mountains,function(m){pt(+m.x,+m.y,(+m.r>0?+m.r:90));});
if(L.runway)pt(+L.runway.x,+L.runway.y,120);if(L.harbour)pt(+L.harbour.x,+L.harbour.y,90);
return n?b:null;
}
function hwSketchFit(b,w,h,m){
var bw=Math.max(1,b.x1-b.x0),bh=Math.max(1,b.y1-b.y0),s=Math.min((w-2*m)/bw,(h-2*m)/bh);
return {s:s,ox:w/2-(b.x0+b.x1)/2*s,oy:h/2-(b.y0+b.y1)/2*s};
}
function hwSketchDraw(ctx,L,w,h,pal){
var P=pal||_HW_SK_PAL,R={lakes:0,rivers:0,roads:0,rail:0,track:0,bld:0,mtn:0,runway:0,harbour:0,empty:0},i,j;
ctx.clearRect(0,0,w,h);
var b=hwSketchBounds(L||{});
if(!b){R.empty=1;ctx.strokeStyle=P.frame;ctx.lineWidth=1;ctx.setLineDash([4,4]);
ctx.strokeRect(w*0.18,h*0.18,w*0.64,h*0.64);ctx.setLineDash([]);return R;}
var F=hwSketchFit(b,w,h,Math.max(6,Math.min(w,h)*0.08)),s=F.s;
function X(x){return F.ox+x*s;}function Y(y){return F.oy+y*s;}
function poly(pts,close){var q=hwSkPts(pts);if(q.length<2)return 0;ctx.beginPath();ctx.moveTo(X(q[0][0]),Y(q[0][1]));
for(var k=1;k<q.length;k++)ctx.lineTo(X(q[k][0]),Y(q[k][1]));if(close)ctx.closePath();return q.length;}
ctx.lineJoin='round';ctx.lineCap='round';ctx.setLineDash([]);
if(Array.isArray(L.lakes))for(i=0;i<L.lakes.length;i++){if(poly(L.lakes[i],true)>=3){
ctx.fillStyle=(L.salt&&L.salt[i])?P.salt:P.water;ctx.fill();R.lakes++;}}
if(Array.isArray(L.rivers))for(i=0;i<L.rivers.length;i++){if(poly(L.rivers[i],false)>=2){
ctx.strokeStyle=P.river;ctx.lineWidth=Math.max(1.5,18*s);ctx.stroke();R.rivers++;}}
if(Array.isArray(L.roads))for(i=0;i<L.roads.length;i++){var rd=L.roads[i];if(!rd)continue;
if(poly(rd.pts||rd,false)>=2){ctx.strokeStyle=(rd.c==='highway')?P.hw:P.road;ctx.lineWidth=Math.max(1,((rd.c==='highway')?22:12)*s);ctx.stroke();R.roads++;}}
if(poly(L.rail,!!L.railLoop)>=2){ctx.strokeStyle=P.rail;ctx.lineWidth=Math.max(1,8*s);ctx.setLineDash([Math.max(3,40*s),Math.max(2,26*s)]);ctx.stroke();ctx.setLineDash([]);R.rail=1;}
if(poly(L.track,true)>=3){ctx.strokeStyle=P.trackEdge;ctx.lineWidth=Math.max(3,34*s);ctx.stroke();
poly(L.track,true);ctx.strokeStyle=P.track;ctx.lineWidth=Math.max(1.6,20*s);ctx.stroke();R.track=1;}
if(Array.isArray(L.mountains))for(i=0;i<L.mountains.length;i++){var m=L.mountains[i];if(!m||!isFinite(+m.x)||!isFinite(+m.y))continue;
var mr=Math.max(3,((+m.r>0)?+m.r:90)*s*0.6);ctx.beginPath();ctx.moveTo(X(+m.x)-mr,Y(+m.y)+mr*0.6);ctx.lineTo(X(+m.x),Y(+m.y)-mr*0.9);ctx.lineTo(X(+m.x)+mr,Y(+m.y)+mr*0.6);ctx.closePath();
ctx.fillStyle=P.mtn;ctx.fill();ctx.beginPath();ctx.moveTo(X(+m.x)-mr*0.32,Y(+m.y)-mr*0.32);ctx.lineTo(X(+m.x),Y(+m.y)-mr*0.9);ctx.lineTo(X(+m.x)+mr*0.32,Y(+m.y)-mr*0.32);ctx.closePath();ctx.fillStyle=P.mtnTop;ctx.fill();R.mtn++;}
if(Array.isArray(L.village)){ctx.fillStyle=P.bld;for(i=0;i<L.village.length;i++){var v=L.village[i];if(!v||!isFinite(+v.x)||!isFinite(+v.y))continue;
var bw=Math.max(2.2,((+v.w>0)?+v.w:60)*s*0.55);ctx.fillRect(X(+v.x)-bw/2,Y(+v.y)-bw/2,bw,bw);R.bld++;}}
if(L.runway&&isFinite(+L.runway.x)){ctx.save();ctx.translate(X(+L.runway.x),Y(+L.runway.y));ctx.rotate(+L.runway.a||0);
ctx.fillStyle=P.runway;ctx.fillRect(-Math.max(8,110*s),-Math.max(1.5,9*s),Math.max(16,220*s),Math.max(3,18*s));ctx.restore();R.runway=1;}
if(L.harbour&&isFinite(+L.harbour.x)){ctx.save();ctx.translate(X(+L.harbour.x),Y(+L.harbour.y));ctx.rotate(+L.harbour.a||0);
ctx.fillStyle=P.quay;ctx.fillRect(-Math.max(6,70*s),-Math.max(2,10*s),Math.max(12,140*s),Math.max(4,20*s));ctx.restore();R.harbour=1;}
R.fit=F;R.bounds=b;return R;
}
function hwSketchLayers(id){
var L={},ns=id,J=function(k){try{var v=__LS.getItem(k+ns);return v?JSON.parse(v):null;}catch(_e){return null;}};
try{if(typeof driftBuildPoints==='function'){var tp=driftBuildPoints(id);if(tp&&tp.length>3)L.track=tp;}}catch(_t){}
var lakes=J('rcgLakes_');if(!lakes){var one=J('rcgLake_');if(one&&one.length)lakes=[one];}L.lakes=lakes||[];L.salt=J('rcgLakeSalt_')||[];
var rivers=J('rcgRivers_');if(!rivers){var r1=J('rcgRiver_');if(r1&&r1.length)rivers=[r1];}L.rivers=rivers||[];
L.rail=J('rcgRail_')||[];try{L.railLoop=__LS.getItem('rcgRailLoop_'+ns)!=='0';}catch(_l){L.railLoop=true;}
var br=J('rcgBldRoads_');L.roads=(br&&Array.isArray(br.paths))?br.paths:[];
L.village=J('rcgVillage_')||[];L.mountains=J('rcgMtn_')||[];L.runway=J('rcgRunway_');L.harbour=J('rcgHarbour_');
return L;
}
function hwSketchCanvas(cv,id){
if(!cv||!cv.getContext)return null;
var dpr=Math.min(3,(window.devicePixelRatio||1)),w=cv.clientWidth||cv.width||220,h=cv.clientHeight||cv.height||150;
if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);}
var ctx=cv.getContext('2d');if(!ctx)return null;ctx.setTransform(dpr,0,0,dpr,0,0);
var L=hwSketchLayers(id),R=hwSketchDraw(ctx,L,w,h);cv.setAttribute('data-sketch',R.empty?'empty':'drawn');return R;
}
var _DW_PAGES={
'': {t:'HighWall', g:'Seam to Slide', s:'Cut the mountain. Spend what it pays.'},
maps: {t:'Your maps', s:'Every map on this device — pick one to open it.'},
recover: {t:'Missing a map?', s:'Deleted maps are kept, and a map whose entry was lost still has all its content. Both are here.'},
studios: {t:'Studios', s:'Design what the world is made of.'},
new: {t:'New game', s:'Start fresh — every map and every character you have is kept.'}
};
function driftGfxNotice(){
var d=null;try{d=window.__RCG_GFX_DROPPED;}catch(_g){}
var r=null;try{r=window.__RCG_GFX_RAISED;window.__RCG_GFX_RAISED=null;}catch(_r){}
if(r&&r.length){var L={trees:'Trees',traffic:'Traffic',people:'People',detail:'Building detail'};
try{if(typeof showToast==='function')showToast(r.map(function(k){return L[k]||k;}).join(', ')+' set back to Auto \u2014 the map did not finish loading with '+(r.length>1?'them':'it')+' raised last time. Display \u25b8 \u26a1 Graphics & performance to raise '+(r.length>1?'them':'it')+' again.',7000);}catch(_t2){}}
if(!d)return;
try{window.__RCG_GFX_DROPPED=null;}catch(_g2){}
var NM=['Faster','Fast','Full'];
var was=NM[d.from]||('tier '+d.from), now=(d.to==null)?'Auto':(NM[d.to]||('tier '+d.to));
try{if(typeof showToast==='function')
showToast('Graphics set back to '+now+' — the map did not finish loading on '+was+
' last time. More ▸ ⚡ Graphics & performance to try '+was+' again.',7000);}catch(_t){}
}
function driftWelcomePage(page){
page=(page===true)?'studios':(page||'');
try{driftGfxNotice();}catch(_gn){}
var P=_DW_PAGES[page]||_DW_PAGES[''];
var ids={'':'dwGrid',maps:'dwMapGrid',recover:'dwRecGrid',studios:'dwStudioGrid','new':'dwNewGrid'},k;
for(k in ids){var e=document.getElementById(ids[k]);if(e)e.style.display=(k===page)?'':'none';}
var h=document.getElementById('dwTitle'),u=document.getElementById('dwSub');
if(h)h.textContent=P.t;if(u)u.textContent=P.s;
var t9=document.getElementById('dwTag');
if(t9){t9.textContent=P.g||'';t9.style.display=P.g?'':'none';}
var c9=document.getElementById('dwCard');if(c9)c9.classList.toggle('dw-home',page==='');
}
function driftWelcomeMapList(){
var out=[],i,cur='';
try{cur=__LS.getItem('rcgDriftPattern')||'';}catch(_c){}
var BI=(typeof _DRIFT_BUILTIN!=='undefined'&&_DRIFT_BUILTIN)?_DRIFT_BUILTIN:[];
var hid=[];try{if(typeof driftHiddenTracks==='function')hid=driftHiddenTracks()||[];}catch(_h){}
for(i=0;i<BI.length;i++){if(hid.indexOf(BI[i][0])>=0)continue;
var nm=BI[i][1];
try{if(typeof driftTrackName==='function')nm=driftTrackName(BI[i][0],BI[i][1]);}catch(_n){}
out.push({id:BI[i][0],name:nm,custom:false,cur:BI[i][0]===cur});}
var cl={};try{if(typeof driftCustomList==='function')cl=driftCustomList()||{};}catch(_l){}
var ks=Object.keys(cl);
for(i=0;i<ks.length;i++){var n2=(cl[ks[i]]&&cl[ks[i]].name)||'Map';
try{if(typeof driftTrackName==='function')n2=driftTrackName(ks[i],n2);}catch(_n2){}
out.push({id:ks[i],name:n2,custom:true,cur:ks[i]===cur});}
return out;
}
function hwTitleOpenedAll(){try{var o=JSON.parse(__LS.getItem('rcgOpenedAt')||'{}');return (o&&typeof o==='object')?o:{};}catch(_e){return {};}}
function hwTitleOpened(id){
if(!id||id==='__build')return;
try{var o=hwTitleOpenedAll();o[id]=Date.now();var ks=Object.keys(o).sort(function(a,b){return o[b]-o[a];}).slice(40);
for(var i=0;i<ks.length;i++)delete o[ks[i]];__LS.setItem('rcgOpenedAt',JSON.stringify(o));}catch(_s){}
}
function driftWelcomeMapsFill(){
var g=document.getElementById('dwMapGrid');if(!g)return;
var L=driftWelcomeMapList(),h='',i,esc=(typeof escapeHtml==='function')?escapeHtml:function(x){return x;};
var q=function(v){return JSON.stringify(v).replace(/"/g,'&quot;');},at=hwTitleOpenedAll(),now=Date.now();
var ord=L.map(function(e,k){return {e:e,k:k,t:at[e.id]||0};}).sort(function(a,b){return (b.t-a.t)||(a.k-b.k);});
for(i=0;i<ord.length;i++){var m=ord[i].e,ago=hwTitleAgo(ord[i].t,now);
h+='<button type="button" class="dw-tile'+(m.cur?' on':'')+'" onclick="driftOpenTrack('+q(m.id)+')">'+
'<canvas class="dw-sk-s" width="150" height="74" data-map="'+_htmlAttr(m.id)+'" aria-hidden="true"></canvas><b>'+esc(m.name)+'</b><i>'+
(m.cur?('Last opened'+(ago?(' '+ago):'')):(ago?('Opened '+ago):(m.custom?'Your map':'Built-in track')))+'</i></button>';
}
var rec=driftWelcomeRecoverable();
h+='<button type="button" class="dw-tile dw-rec" onclick="driftWelcomeRecover()">'+
'<span class="dw-i">♻️</span><b>Missing a map?</b><i>'+
(rec.length?(rec.length+' can be brought back — deleted maps, and maps that fell out of the list')
:'Nothing found to bring back — tap to see what is on this device')+'</i></button>';
h+='<button type="button" class="dw-tile" onclick="driftWelcomeHome()">'+
'<span class="dw-i">←</span><b>Back</b><i>The ways in</i></button>';
g.innerHTML=h;
hwTitleSketchAll(g);
}
function hwTitleSketchAll(g){
var draw=function(){try{var cs=g.querySelectorAll('canvas[data-map]'),i;for(i=0;i<cs.length;i++)hwSketchCanvas(cs[i],cs[i].getAttribute('data-map'));}catch(_d){}};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(draw);else draw();
}
var _dwSyncSt=null,_dwSyncAt='';
function driftWelcomeSyncWrap(){
if(typeof rcgSyncUI!=='function'||rcgSyncUI._dw)return;
var f=rcgSyncUI;
rcgSyncUI=function(st){var r=f.apply(this,arguments);
try{if(!st&&_dwSyncSt==='syncing')_dwSyncAt=(new Date()).toTimeString().slice(0,5);_dwSyncSt=st||null;driftWelcomeSyncSub();}catch(_w){}return r;};
rcgSyncUI._dw=1;
}
window.__RCG_SYNC_AT_REST=function(){
if(window._driftMapUp)return false;
var w=document.getElementById('driftWelcome');if(!w||w.style.display==='none')return false;
var e=null;try{e=document.elementFromPoint((window.innerWidth||0)/2,(window.innerHeight||0)/2);}catch(_e){}
return !!e&&w.contains(e);
};
function driftWelcomeSyncSub(){
var el=document.getElementById('dwSyncSub');if(!el)return;
try{driftWelcomeSyncWrap();}catch(_wr){}
var txt='Share every map and your career across your devices';
try{
if(typeof _rcgSyncReady==='function'&&!_rcgSyncReady())txt='Not available in this copy of the app';
else if(typeof rcgSyncGetPass==='function'&&!rcgSyncGetPass())
txt='Not set up on this device — tap to turn it on with a passphrase';
else{
var id=(typeof _rcgSyncFp!=='undefined'&&_rcgSyncFp)?_rcgSyncFp:'',sid=id?(' · sync id '+id):'';
var err=(typeof _rcgSyncLastErr!=='undefined'&&_rcgSyncLastErr)?String(_rcgSyncLastErr):'';
if(_dwSyncSt==='syncing')txt='Syncing…'+sid;
else if(_dwSyncSt==='error')txt='Sync error'+(err?(' — '+err):'')+' — tap to try again';
else if(_dwSyncSt==='empty')txt='Synced, but sync id '+(id||'?')+' holds no maps — is it the id your other devices show?';
else if(typeof _rcgSyncPendingTs!=='undefined'&&_rcgSyncPendingTs)txt='Newer maps from another device are in the cloud — tap to review and bring them in';
else if(_dwSyncAt)txt='Synced at '+_dwSyncAt+sid+' — tap to sync again';
else txt='On'+(id?(' · sync id '+id+' — must match on your other devices'):'')+' — tap to sync now';
}
}catch(_e){}
el.textContent=txt;
var tl=document.getElementById('dwSync');if(tl){tl.title=txt;tl.classList.toggle('dw-why',_dwSyncSt==='error');}
var lb=document.querySelector('#dwSync b');if(!lb)return;
var on=false;try{on=!!(typeof rcgSyncGetPass==='function'&&rcgSyncGetPass());}catch(_g){}
lb.textContent=!on?'Sync':_dwSyncSt==='syncing'?'Syncing…':_dwSyncSt==='error'?'Sync failed':_dwSyncSt==='empty'?'Sync: no data'
:(typeof _rcgSyncPendingTs!=='undefined'&&_rcgSyncPendingTs)?'Sync ⬇️':_dwSyncAt?('Synced '+_dwSyncAt):'Sync';
}
function driftWelcomeRecoverable(){
var out=[],i,arch={},aid=[];
try{arch=(typeof driftArchiveList==='function')?driftArchiveList():{};aid=Object.keys(arch);}catch(_a){}
for(i=0;i<aid.length;i++){var e=arch[aid[i]]||{};
out.push({id:aid[i],name:e.name||aid[i],kind:'archived',
n:(e.keys?Object.keys(e.keys).length:0)});}
var orph=[];
try{orph=(typeof driftOrphanMaps==='function')?driftOrphanMaps():[];}catch(_o){}
for(i=0;i<orph.length;i++)out.push({id:orph[i].id,name:'Unlisted map',kind:'unlisted',n:orph[i].keys});
out.sort(function(a,b){return b.n-a.n;});
return out;
}
function driftWelcomeRecover(){driftWelcomeRecoverFill();driftWelcomePage('recover');}
function driftWelcomeRecoverFill(){
var g=document.getElementById('dwRecGrid');if(!g)return;
var L=driftWelcomeRecoverable(),h='',i,
esc=(typeof escapeHtml==='function')?escapeHtml:function(x){return x;},
q=function(v){return JSON.stringify(v).replace(/"/g,'&quot;');};
for(i=0;i<L.length;i++){var e=L[i],arch=(e.kind==='archived');
h+='<button type="button" class="dw-tile dw-rec" onclick="'+
(arch?('driftWelcomeRestore('+q(e.id)+')'):('driftWelcomeAdopt('+q(e.id)+')'))+'">'+
'<span class="dw-i">'+(arch?'♻️':'🔍')+'</span><b>'+esc(e.name)+'</b><i>'+
(arch?'Deleted':'Fell out of the list')+' · '+e.n+' piece'+(e.n===1?'':'s')+
' kept — tap to bring it back</i></button>';}
if(!L.length)h+='<div class="dw-tile" style="cursor:default"><span class="dw-i">✓</span>'+
'<b>Nothing to bring back</b><i>No deleted map is being kept, and no map data on this device '+
'is missing from the list. Read the report below — it says where the map is not.</i></div>';
h+='<button type="button" class="dw-tile dw-rec" onclick="driftWelcomeReport()">'+
'<span class="dw-i">🩺</span><b>What is on this device</b>'+
'<i>The full picture — and a Copy button, so you can send it on</i></button>';
h+='<button type="button" class="dw-tile" onclick="driftWelcomeMapsFill();driftWelcomePage(\'maps\')">'+
'<span class="dw-i">←</span><b>Back</b><i>Your maps</i></button>';
g.innerHTML=h;
}
function driftWelcomeReport(){
var g=document.getElementById('dwRecGrid');if(!g)return;
var txt='';try{txt=driftMapReport();}catch(_e){txt='The report could not be built: '+((_e&&_e.message)||_e);}
var esc=(typeof escapeHtml==='function')?escapeHtml:function(x){return x;};
window.__hwReport=txt;
g.innerHTML='<div class="dw-tile" style="cursor:default;grid-column:1/-1;text-align:left">'+
'<b>What is on this device</b>'+
'<pre id="dwRepTxt" style="white-space:pre-wrap;word-break:break-word;font-size:11px;'+
'line-height:1.45;max-height:52vh;overflow:auto;margin:8px 0 0;user-select:text;'+
'-webkit-user-select:text">'+esc(txt)+'</pre></div>'+
'<button type="button" class="dw-tile" onclick="driftWelcomeReportCopy()">'+
'<span class="dw-i">📋</span><b>Copy</b><i>Put it on the clipboard</i></button>'+
'<button type="button" class="dw-tile" onclick="driftWelcomeRecover()">'+
'<span class="dw-i">←</span><b>Back</b><i>Missing a map?</i></button>';
}
function driftWelcomeReportCopy(){
var t=window.__hwReport||'';
var done=function(ok){try{if(typeof showToast==='function')
showToast(ok?'📋 Copied — paste it wherever you need it'
:'Select the text above and copy it by hand');}catch(_t){}};
try{
if(navigator.clipboard&&navigator.clipboard.writeText)
{navigator.clipboard.writeText(t).then(function(){done(true);},function(){done(false);});return;}
}catch(_c){}
done(false);
}
function driftWelcomeRestore(id){
try{if(typeof driftArchiveRestoreData==='function')driftArchiveRestoreData(id);}catch(_r){}
driftWelcomeRecoverFill();driftWelcomeMapName();
}
function driftWelcomeAdopt(id){
try{if(typeof driftOrphanAdopt==='function')driftOrphanAdopt(id);}catch(_a){}
driftWelcomeRecoverFill();driftWelcomeMapName();
}
function driftOpenTrack(id){
if(window._driftMapUp){
try{if(typeof driftSetPattern==='function')driftSetPattern(id);}catch(_d){}
var w=document.getElementById('driftWelcome');if(w)w.style.display='none';return;}
try{__LS.setItem('rcgDriftPattern',id);}catch(_s){}
driftWelcomePage('');
driftLaunch('map');
}
(function(){
var inner=window.d101Practise;
if(typeof inner!=='function')return;
window.d101Practise=function(k){
try{
if(!(window._D3&&_D3.scene)&&typeof driftOpenMap==='function'){
var w=document.getElementById('driftWelcome');if(w)w.style.display='none';
driftOpenMap();
setTimeout(function(){try{inner(k);}catch(_i){}},700);
return;
}
}catch(_e){}
return inner(k);
};
})();
function hwTitleCareerLine(P,lvlOf,titleOf){
if(!P||typeof P!=='object')return 'A new career — Newcomer, $0 · place a farm or a mine to start it';
var xp=(P.xp>0)?P.xp:0,lvl=(typeof lvlOf==='function')?lvlOf(xp):1,ttl=(typeof titleOf==='function')?titleOf(lvl):'Newcomer';
var cash=Math.max(0,Math.round(P.cash||0)),play=(P.play>0)?P.play:0,pl='';
if(play>=5400)pl=Math.round(play/3600)+' h played';else if(play>=120)pl=Math.round(play/60)+' min played';
if(!xp&&!cash&&!play)return 'A new career — Newcomer, $0 · place a farm or a mine to start it';
return 'Level '+lvl+' '+ttl+' · $'+cash.toLocaleString()+(pl?(' · '+pl):'');
}
function hwTitleMapLine(L){
var o=[],n=function(a){return Array.isArray(a)?a.length:0;};if(!L)return '';
var b=n(L.village),lk=n(L.lakes),rv=n(L.rivers),rd=n(L.roads),mt=n(L.mountains);
if(L.track&&L.track.length>3)o.push('a drift track');
if(b)o.push(b+(b===1?' building':' buildings'));
if(lk)o.push(lk===1?((L.salt&&L.salt[0])?'the sea':'a lake'):(lk+' lakes'));
if(rv)o.push(rv===1?'a river':(rv+' rivers'));
if(L.rail&&L.rail.length>1)o.push('a railway');
if(rd)o.push('roads');if(mt)o.push(mt===1?'a mountain':(mt+' mountains'));
if(L.runway)o.push('a runway');if(L.harbour)o.push('a harbour');
return o.join(' · ');
}
function driftWelcomeMapName(){
var nm=document.getElementById('dwMapName'),sub=document.getElementById('dwMapSub'),ms=document.getElementById('dwMapsSub'),
cr=document.getElementById('dwCareer'),dv=document.getElementById('dwDevice'),bd=document.getElementById('dwBuild');
var L=driftWelcomeMapList(),i,cur=null,n=L.length,ptr='';
try{ptr=__LS.getItem('rcgDriftPattern')||'';}catch(_p){}
for(i=0;i<n;i++)if(L[i].cur)cur=L[i];
if(!cur&&!ptr){var first='';try{first=(typeof driftFirstTrack==='function')?driftFirstTrack():'';}catch(_f){}
for(i=0;i<n;i++)if(L[i].id===first)cur=L[i];}
var id=cur?cur.id:'',Ly=null;try{if(id)Ly=hwSketchLayers(id);}catch(_ly){}
var ago=hwTitleAgo(hwTitleOpenedAll()[id]||0,Date.now()),what=hwTitleMapLine(Ly);
if(nm)nm.textContent=cur?cur.name:(ptr?'Your last map isn’t on this device':'Open the map');
if(sub)sub.textContent=cur?((ago?('Opened '+ago+' · '):'')+(what||'Terrain, water, weather, a town — and a car you drive'))
:(ptr?('It opens empty — '+(n?(n+' map'+(n===1?'':'s')+' are here under Your maps'):'nothing is saved here yet'))
:'Terrain, water, weather, a town, a railway — and a car you drive');
if(ms)ms.textContent=n?(n+' map'+(n===1?'':'s')+' on this device — open a different one'):'Start a track of your own';
if(cr){var P=null;try{var v=__LS.getItem('rcgRpg');if(v)P=JSON.parse(v);}catch(_r){}
cr.textContent=hwTitleCareerLine(P,(typeof _d3rpgLevel==='function')?_d3rpgLevel:null,(typeof _d3rpgTitle==='function')?_d3rpgTitle:null);}
if(dv)dv.textContent=n?(n+' map'+(n===1?'':'s')+' on this device'):'No maps on this device yet';
if(bd){var b='';try{b=(typeof RCG_BUILD!=='undefined'&&RCG_BUILD)?('build '+String(RCG_BUILD).slice(0,7)):'';}catch(_b){}bd.textContent=b;}
var cv=document.getElementById('dwMapSk');
if(cv){var draw=function(){try{if(id)hwSketchCanvas(cv,id);else{var c2=cv.getContext('2d');if(c2){c2.clearRect(0,0,cv.width,cv.height);}cv.setAttribute('data-sketch','none');}}catch(_d){}};
if(typeof requestAnimationFrame==='function')requestAnimationFrame(draw);else draw();}
}
function driftWelcomeHome(){
driftWelcomePage('');
try{driftWelcomeSyncSub();}catch(_ss){}
var w=document.getElementById('driftWelcome');
if(w&&!window._driftMapUp)w.style.display='';
}
function driftStudio(fn){try{if(typeof window[fn]==='function')window[fn]();}catch(e){}}
function hwTitleApply(hour){
var w=document.getElementById('driftWelcome');if(!w)return null;
var S=hwTitleSky((typeof hour==='number')?hour:hwTitleHour()),V=hwTitleSkyVars(S),k;
for(k in V)if(Object.prototype.hasOwnProperty.call(V,k))w.style.setProperty(k,String(V[k]));
w.setAttribute('data-band',S.band);
var ic=document.getElementById('dwHourIcon'),tx=document.getElementById('dwHourTxt');
if(ic)ic.textContent=S.icon;if(tx)tx.textContent=S.label+' on the island';
return S;
}
function hwTitleFrame(){
var s=document.getElementById('hwScene');if(!s)return '';
var p=(window.innerHeight||1)>(window.innerWidth||1)*1.1,vb=p?'0 -20 1200 1000':'0 0 1200 700';
if(s.getAttribute('viewBox')!==vb)s.setAttribute('viewBox',vb);return vb;
}
function hwTitleLean(px,py){
var w=document.getElementById('driftWelcome');if(!w)return;
w.style.setProperty('--hw-px',String(Math.max(-1,Math.min(1,px))));w.style.setProperty('--hw-py',String(Math.max(-1,Math.min(1,py))));
}
function hwTitleStart(){
var w=document.getElementById('driftWelcome');if(!w||w._hwStarted)return;w._hwStarted=true;
hwTitleApply();hwTitleFrame();
try{if(typeof requestAnimationFrame==='function')requestAnimationFrame(function(){w.classList.add('dw-in');});else w.classList.add('dw-in');}catch(_i){}
try{w.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;
hwTitleLean((e.clientX/(window.innerWidth||1)-0.5)*2,(e.clientY/(window.innerHeight||1)-0.5)*2);},{passive:true});
w.addEventListener('pointerleave',function(){hwTitleLean(0,0);});
window.addEventListener('deviceorientation',function(e){if(typeof e.gamma!=='number'||typeof e.beta!=='number')return;
if(w.style.display==='none')return;hwTitleLean(e.gamma/30,(e.beta-45)/40);},{passive:true});
window.addEventListener('resize',hwTitleFrame);window.addEventListener('orientationchange',hwTitleFrame);
setInterval(function(){try{if(w.style.display!=='none')hwTitleApply();}catch(_t){}},60000);
}catch(_w){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hwTitleStart);else hwTitleStart();
var _HW_LIVE={fov:34,turn:360,dist:1.55,rise:0.62,look:0.1,fps:30,fogN:0.7,fogF:3.2,lodK:2};
function hwLiveCam(t,R,K,asp){K=K||_HW_LIVE;R=(R>0)?R:60;t=(t>0)?t:0;
var far=(asp>0&&asp<1)?Math.min(1.9,0.9/asp):1;
var a=0.691+t*2*Math.PI/K.turn,d=R*K.dist*far,h=R*K.rise*far*(1+0.06*Math.sin(t*2*Math.PI/(K.turn*0.41)));
return {x:Math.sin(a)*d,y:h,z:Math.cos(a)*d,lx:-Math.sin(a)*R*K.look,ly:R*0.02,lz:-Math.cos(a)*R*K.look,d:Math.sqrt(d*d+h*h)};}
function hwLivePx(lodH,depth,fov,h){return (lodH>0?lodH:0)*(h/2)/Math.tan(fov*Math.PI/360)/Math.max(1,depth);}
function hwLiveMay(){
if(window._HW_NO_LIVE)return false;
var D=(typeof _D3!=='undefined')?_D3:null;if(!D||!D.ren||!D.scene||!D._pre||D._pre.done==null)return false;
if(typeof _d3preOn==='function'&&!_d3preOn())return false;
if(D._building||D._buildPending||(D._settleQ|0)>0)return false;
if(typeof _d3tuneBusy==='function'&&_d3tuneBusy())return false;
var w=document.getElementById('driftWelcome');if(!w||w.style.display==='none')return false;
if(document.hidden||document.querySelector('.st-listbtn'))return false;
return true;
}
function hwLiveFps(own,cap){return (cap>0&&(!(own>0)||cap<own))?cap:(own>0?own:0);}
function hwLiveFrame(now){
if(!hwLiveMay())return false;
var D=_D3,K=_HW_LIVE,T=window.THREE;if(!T)return false;
if(D._hwlHold&&typeof hwHoldOn==='function'&&hwHoldOn(D._hwlHold,now))return false;
var fps=hwLiveFps(K.fps,(typeof _d3paceCardLvl==='function'&&typeof _D3_PACE!=='undefined')?_D3_PACE.caps[_d3paceCardLvl()]:0);
if(fps&&D._hwlT&&now-D._hwlT<1000/fps-3)return false;
var dt=D._hwlT?Math.min(0.2,(now-D._hwlT)/1000):0;D._hwlT=now;
var cv=D.ren.domElement,w=cv.clientWidth||cv.width,h=cv.clientHeight||cv.height;if(!(w>0&&h>0))return false;
var C=D._hwlCam||(D._hwlCam=new T.PerspectiveCamera(K.fov,w/h,0.5,6000));
if(Math.abs(C.aspect-w/h)>1e-3){C.aspect=w/h;C.updateProjectionMatrix();}
if(D._hwlT0==null)D._hwlT0=now;
var p=hwLiveCam((now-D._hwlT0)/1000,D.worldR,K,w/h),tp=null,R0=(D.worldR>0)?D.worldR:60;
try{if(typeof hwTourFrame==='function')tp=hwTourFrame((now-D._hwlT0)/1000,w/h);}catch(_tf){}
if(tp)p=tp;
var vo=(tp&&tp.up>0)?Math.round(h*tp.up):0;if((D._hwlVO|0)!==vo||D._hwlVW!==w||D._hwlVH!==h){D._hwlVO=vo;D._hwlVW=w;D._hwlVH=h;if(vo)C.setViewOffset(w,h,0,vo,w,h);else C.clearViewOffset();}
C.position.set(p.x,p.y,p.z);C.lookAt(p.lx,p.ly,p.lz);C.updateMatrixWorld(true);
try{if(typeof _d3lodApply==='function'&&!window._HW_NO_LIVE_LOD){var fw=C.getWorldDirection(D._hwlV||(D._hwlV=new T.Vector3()));
_d3lodApply(true,function(G){var e=G.matrixWorld.elements;return hwLivePx(G.userData.lodH,(e[12]-p.x)*fw.x+(e[13]-p.y)*fw.y+(e[14]-p.z)*fw.z,C.fov,h)*K.lodK;});}}catch(_lo){}
try{if(typeof _d3wfxStep==='function')_d3wfxStep(now);}catch(_w){}
try{if(typeof _d3lookStep==='function')_d3lookStep();}catch(_ls){}
try{if(typeof _d3cloudStep==='function')_d3cloudStep(now,dt);}catch(_c){}
try{if(typeof _d3roomStep==='function')_d3roomStep();}catch(_rs){}
var F=D.scene.fog,fn=F?F.near:0,ff=F?F.far:0;if(F&&F.isFog){F.near=tp?Math.max(p.d*K.fogN,R0*0.45):p.d*K.fogN;F.far=tp?Math.max(p.d*K.fogF,R0*2.4):p.d*K.fogF;}
try{D.ren.render(D.scene,C);}finally{if(F&&F.isFog){F.near=fn;F.far=ff;}}
D._hwlN=(D._hwlN|0)+1;
if(!document.body.classList.contains('hw-live'))document.body.classList.add('hw-live');
return true;
}
function hwLiveEnd(){try{document.body.classList.remove('hw-live');}catch(_b){}
try{if(typeof _D3!=='undefined'&&_D3){_D3._hwlT=0;_D3._hwlT0=null;if(_D3._hwTour){_D3._hwTour.shown=-2;_D3._hwTour.skip=0;}}}catch(_d){}
try{var f=document.getElementById('dwFade');if(f)f.style.opacity='0';var c=document.getElementById('dwShot');if(c)c.style.display='none';}catch(_f){}}
try{if(typeof indexedDB!=='undefined'&&indexedDB.deleteDatabase&&!(typeof __LS!=='undefined'&&__LS.getItem('hwShotsGone'))){
indexedDB.deleteDatabase('highwall-shots');if(typeof __LS!=='undefined')__LS.setItem('hwShotsGone','1');}}catch(_g){}
var _HW_TAPHOLD={max:450};
function hwHoldOn(until,now){return until>0&&now<until;}
function hwHoldWants(t,root,shown){
if(!t||!t.closest||!root||!shown||!(root===t||(root.contains&&root.contains(t))))return false;
return !!t.closest('button,a,input,select,textarea,label,[onclick],[role="button"]');
}
function hwHoldPress(e){
if(window._HW_NO_TAPHOLD||typeof _D3==='undefined'||!_D3)return;
var w=document.getElementById('driftWelcome');
if(!hwHoldWants(e&&e.target,w,!!(w&&w.style.display!=='none')))return;
_D3._hwlHold=performance.now()+_HW_TAPHOLD.max;_D3._hwlHolds=(_D3._hwlHolds|0)+1;
}
function hwHoldClick(){
if(typeof _D3==='undefined'||!_D3||!_D3._hwlHold)return;
var H=_D3._hwlHold;
requestAnimationFrame(function(){requestAnimationFrame(function(){if(_D3._hwlHold===H)_D3._hwlHold=0;});});
}
try{document.addEventListener('pointerdown',hwHoldPress,true);document.addEventListener('click',hwHoldClick,false);}catch(_hh){}
var _HW_TOUR={first:10,shot:9,fade:0.9,arc:0.55,dist:2.5,rise:0.42,push:0.12,max:7,town:0.11,minR:5,clear:1.6,under:4,tries:6,turn:1.05,up:0.09};
function hwTourSpots(W,K){
K=K||_HW_TOUR;W=W||{};var out=[],R=(W.R>0)?W.R:60,i,j,fin=function(v){return typeof v==='number'&&isFinite(v);};
var B=(W.bld||[]).filter(function(b){return b&&fin(b.x)&&fin(b.z)&&b.h>0;}),add=function(k,name,sub,x,y,z,r){
if(fin(x)&&fin(z)&&r>0)out.push({k:k,name:name,sub:sub||'',x:x,y:fin(y)?y:0,z:z,r:Math.max(K.minR,Math.min(r,R*0.3))});};
if(B.length>=3){var rr=K.town*R*2,best=null,bn=0;
for(i=0;i<B.length;i++){var n=0;for(j=0;j<B.length;j++)if(Math.hypot(B[j].x-B[i].x,B[j].z-B[i].z)<=rr)n++;if(n>bn){bn=n;best=B[i];}}
if(bn>=3){var sx=0,sy=0,sz=0,far=0,M=B.filter(function(b){return Math.hypot(b.x-best.x,b.z-best.z)<=rr;});
M.forEach(function(b){sx+=b.x;sy+=(b.y||0);sz+=b.z;});sx/=M.length;sy/=M.length;sz/=M.length;
M.forEach(function(b){far=Math.max(far,Math.hypot(b.x-sx,b.z-sz));});
add('town','The town',M.length+' buildings',sx,sy,sz,far*0.75+4);}}
var S=B.slice().sort(function(a,b){return b.h-a.h||(a.n<b.n?-1:1);}),top=S[0]||null;
if(top)add('bld',top.n||'A landmark','',top.x,top.y,top.z,Math.min(top.h*1.9,R*0.1));
var P=(W.pads||[]),hb=P.filter(function(p){return p&&p.kind==='harbour';})[0];
if(hb)add('harbour','The harbour','',hb.x,hb.y,hb.z,hb.r*0.8);
var L=(W.lakes||[]).filter(function(l){return l&&l.r>0;}).sort(function(a,b){return b.r-a.r;})[0];
if(L)add('lake',L.salt?'The bay':'The lake','',L.x,L.y,L.z,L.r*0.7);
if(top&&S.length>1){var s2=null,d2=-1;for(i=1;i<Math.min(6,S.length);i++){var d=Math.hypot(S[i].x-top.x,S[i].z-top.z);if(d>d2&&S[i].n!==top.n){d2=d;s2=S[i];}}
if(s2&&d2>R*0.08)add('bld',s2.n||'A landmark','',s2.x,s2.y,s2.z,Math.min(s2.h*1.9,R*0.1));}
if(W.rail)add('rail','The railway','',W.rail.x,W.rail.y,W.rail.z,R*0.06);
var rw=P.filter(function(p){return p&&p.kind==='runway';}).sort(function(a,b){return b.r-a.r;})[0];
if(rw)add('runway','The airfield','',rw.x,rw.y,rw.z,rw.r*0.45);
if(out.length<3&&W.track&&W.track.r>0)add('track','The circuit','',W.track.sx!=null?W.track.sx:W.track.x,W.track.sy!=null?W.track.sy:W.track.y,W.track.sz!=null?W.track.sz:W.track.z,W.track.r*0.35);
return out.slice(0,K.max);
}
function hwTourAt(t,n,K){
K=K||_HW_TOUR;t=(t>0)?t:0;n=n|0;
var edge=function(a,b){var d=Math.min(t-a,b-t);return Math.max(0,1-d/(K.fade/2));};
if(n<1)return {i:-1,u:0,dark:t<K.fade/2?1-t/(K.fade/2):0,k:0};
if(t<K.first)return {i:-1,u:t/K.first,dark:edge(0,K.first),k:0};
var q=(t-K.first)/K.shot,k=Math.floor(q),c=k%(n+1),a=K.first+k*K.shot;
return {i:c<n?c:-1,u:q-k,dark:edge(a,a+K.shot),k:k+1};
}
function hwTourCam(s,u,i,K,asp){
K=K||_HW_TOUR;u=u<0?0:(u>1?1:u);var e=u*u*(3-2*u),far=(asp>0&&asp<1)?Math.min(1.8,0.95/asp):1;
var a=(i|0)*2.39996+0.6+(+s.oa||0)+(e-0.5)*K.arc*((i&1)?-1:1),d=s.r*K.dist*far*(1-K.push*e),h=d*K.rise;
return {x:s.x+Math.sin(a)*d,y:s.y+h,z:s.z+Math.cos(a)*d,lx:s.x,ly:s.y+s.r*0.12,lz:s.z,d:Math.sqrt(d*d+h*h)};
}
function hwTourWorld(){
var D=_D3,W={R:D.worldR,bld:[],pads:[],lakes:[],track:null,rail:null},m=null,i;
try{m=_d3map();}catch(_m){}
var gy=function(x,z){var g=0;try{g=_d3drawnH(x,z);}catch(_g){}if(!(g===g))g=0;try{var w=_d3waterLevelAt(x,z);if(w!=null&&w>g)g=w;}catch(_w){}return g;};
var ring=function(pts){if(!m||!pts||pts.length<3)return null;var sx=0,sz=0,n=0,r=0,k;
for(k=0;k<pts.length;k++){var p=pts[k];if(!p)continue;var x=((p.x!=null?p.x:p[0])-m.cx)*m.s,z=((p.y!=null?p.y:p[1])-m.cy)*m.s;if(x===x&&z===z){sx+=x;sz+=z;n++;}}
if(!n)return null;sx/=n;sz/=n;
for(k=0;k<pts.length;k++){var q=pts[k];if(!q)continue;var qx=((q.x!=null?q.x:q[0])-m.cx)*m.s,qz=((q.y!=null?q.y:q[1])-m.cy)*m.s;if(qx===qx&&qz===qz)r=Math.max(r,Math.hypot(qx-sx,qz-sz));}
return {x:sx,y:gy(sx,sz),z:sz,r:r};};
try{var V=(typeof _d3bldDrawn==='function')?_d3bldDrawn():((_da&&_da.village)||[]),G=D.bldMeshes||[];
for(i=0;i<G.length;i++){var g=G[i];if(!g||g.visible===false)continue;var e=g.matrixWorld.elements,t=(typeof BLD_TYPES!=='undefined'&&V[i])?BLD_TYPES[V[i].k]:null;
W.bld.push({n:(t&&t.label)||'',x:e[12],y:e[13],z:e[14],h:+g.userData.lodH||0});}}catch(_b){}
try{(_d3sitePadList()||[]).forEach(function(p){if(p&&p.kind&&p.kind!=='building')W.pads.push({kind:p.kind,x:p.x,y:gy(p.x,p.z),z:p.z,r:p.r});});}catch(_p){}
try{((_da&&_da.lakes)||[]).forEach(function(lk,li){var c=ring(lk);if(c){c.salt=!!(_da.lakeSalt&&_da.lakeSalt[li]);W.lakes.push(c);}});}catch(_l){}
try{W.track=ring(_da&&_da.pts);if(W.track&&m){var p0=_da.pts[0],tx=((p0.x!=null?p0.x:p0[0])-m.cx)*m.s,tz=((p0.y!=null?p0.y:p0[1])-m.cy)*m.s;if(tx===tx&&tz===tz){W.track.sx=tx;W.track.sz=tz;W.track.sy=gy(tx,tz);}}}catch(_t){}
try{var rl=_da&&_da.rail;if(m&&rl&&rl.length>=2){var p=rl[rl.length>>1],x=((p.x!=null?p.x:p[0])-m.cx)*m.s,z=((p.y!=null?p.y:p[1])-m.cy)*m.s;if(x===x&&z===z)W.rail={x:x,y:gy(x,z),z:z};}}catch(_r){}
return W;
}
function hwTourState(){
var D=_D3,S=D._hwTour;
if(!S||S.bc!==(D.buildCount|0)){var sp=[];try{sp=hwTourSpots(hwTourWorld());}catch(_s){sp=[];}
S=D._hwTour={bc:D.buildCount|0,spots:sp,skip:0,shown:-2,k:-1,name:''};
try{var id=(typeof __LS!=='undefined'&&__LS.getItem('rcgDriftPattern'))||'';S.name=(typeof driftTrackName==='function')?driftTrackName(id,''):'';}catch(_n){}}
return S;
}
function hwTourCeil(){
var D=_D3,L=D._cloudL;return (L&&L.base>0&&L.cover>0&&!(typeof _da!=='undefined'&&_da&&_da.clouds===false))?L.base-_HW_TOUR.under:Infinity;
}
function hwTourBlocked(p,s,g,n){
n=n||14;var b=0,i;for(i=1;i<n;i++){var u=i/n,x=p.x+(p.lx-p.x)*u,z=p.z+(p.lz-p.z)*u,y=p.y+(p.ly-p.y)*u,h=g(x,z);if(h===h&&h>y-0.6)b++;}
return b;
}
function hwTourFit(s,i,asp){
if(s.fit)return s;s.fit=1;var K=_HW_TOUR,cap=hwTourCeil(),g=function(x,z){try{return _d3drawnH(x,z);}catch(_e){return NaN;}},best=0,bb=1e9,k;
for(k=0;k<K.tries;k++){s.oa=k*K.turn;var p=hwTourCam(s,0.5,i,K,asp);if(p.y>cap)p.y=cap;var gh=g(p.x,p.z);if(gh===gh&&p.y<gh+K.clear)p.y=gh+K.clear;
var b=hwTourBlocked(p,s,g);if(b<bb){bb=b;best=s.oa;}if(!b)break;}
s.oa=best;return s;
}
function hwTourFrame(t,asp){
if(window._HW_NO_TOUR){try{var c0=document.getElementById('dwShot'),f0=document.getElementById('dwFade');if(c0&&c0.style.display!=='none')c0.style.display='none';if(f0&&f0.style.opacity!=='0')f0.style.opacity='0';if(_D3._hwTour)_D3._hwTour.shown=-2;}catch(_n){}return null;}
var S=hwTourState(),K=_HW_TOUR,A=hwTourAt(t+S.skip,hwTourHeld()?0:S.spots.length,K),s=A.i>=0?S.spots[A.i]:null;
try{var f=document.getElementById('dwFade');if(f){var o=A.dark.toFixed(2);if(f.style.opacity!==o)f.style.opacity=o;}}catch(_f){}
if(S.shown!==A.i||S.k!==A.k){S.shown=A.i;S.k=A.k;hwTourCaption(s,S);}
if(!s)return null;
try{hwTourFit(s,A.i,asp);}catch(_ft){}
var p=hwTourCam(s,A.u,A.i,K,asp),cap=hwTourCeil();
if(p.y>cap)p.y=cap;
try{var g=_d3drawnH(p.x,p.z);if(g===g&&p.y<g+K.clear)p.y=g+K.clear;}catch(_g){}
p.up=K.up;
return p;
}
function hwTourHeld(){try{return typeof _d3standTitleHeld==='function'&&_d3standTitleHeld();}catch(_h){return false;}}
function hwTourCaption(s,S){
var c=document.getElementById('dwShot');if(!c)return;
var eye=document.getElementById('dwShotEye'),nm=document.getElementById('dwShotName'),sub=document.getElementById('dwShotSub');
c.classList.remove('dw-shot-in');void c.offsetWidth;
if(eye)eye.textContent=s?(S.name||'Your map'):'Your island';
if(nm)nm.textContent=s?s.name:(S.name||'');
if(sub)sub.textContent=s?s.sub:'';
c.style.display=(s||S.name)?'':'none';c.classList.add('dw-shot-in');
}
function hwTourNext(){
var D=(typeof _D3!=='undefined')?_D3:null,S=D&&D._hwTour;if(!S||!S.spots.length||D._hwlT0==null||window._HW_NO_TOUR||hwTourHeld())return false;
var K=_HW_TOUR,t=(performance.now()-D._hwlT0)/1000+S.skip,to=t<K.first?K.first:K.first+(Math.floor((t-K.first)/K.shot)+1)*K.shot;
S.skip+=to-t+K.fade/2;return true;
}
try{document.addEventListener('click',function(ev){var c=document.getElementById('dwCard');
if(c&&ev.target===c&&c.classList.contains('dw-home')&&document.body.classList.contains('hw-live'))hwTourNext();});}catch(_e){}
var _HW_LOAD={every:120,first:22000,near:0.9,end:0.985,wait:5000,after:4000,key:'hwLoad',ahead:2500};
var _HW_LOAD_PHASE={'road+water':'Laying out the roads and the water','carve':'Carving the land','rail':'Laying the railway','roads':'Paving the roads',
'mtn':'Raising the mountains','bld+':'Raising the town','bld':'Raising the town','tree':'Planting the forest','props':'Dressing the land',
'settle':'Seating the town on its ground','decor':'Dressing the streets','sea':'Filling the sea','cars':'Parking the cars','banim':'Waking the town',
'track':'Laying the circuit','merge':'Folding it all together','bridge':'Spanning the water','crowd':'Bringing in the people',
'lattice':'Shaping the hills','grid':'Shaping the hills','sheet':'Laying the ground','rock':'Cutting the rock','rockscatter':'Scattering the rock',
'clusters':'Planting the forest','near':'Planting the forest','far':'Planting the far forest','lakelife':'Stocking the lakes'};
function hwLoadFrac(el,last,K){
K=K||_HW_LOAD;el=(el>0)?el:0;
if(!(last>0))return K.end*(1-Math.exp(-el/K.first));
var x=el/last;return x<K.near?x:K.near+(K.end-K.near)*(1-Math.exp(-(x-K.near)*4));
}
function hwLoadStageOf(s,P){
P=P||_HW_LOAD_PHASE;
if(!s||!s.on)return ['Opening the map',''];
if(s.done){var T=s.tune;
if(T&&!T.done)return ['Tuning the game to this device','Timing '+(T.n|0)+' frames of your map on the graphics card'];
if(T&&T.med!=null)return ['Ready',(T.lvl>0?'Tuned to this graphics card: '+T.cap+' frames a second':'Tuned to this graphics card: every frame the screen shows')];
return ['Ready',''];}
if(s.ring&&!s.busy)return ['Planting the forest','The trees out to the island\u2019s edge'];
if(s.reef&&!s.busy)return ['Growing the reef','Coral, kelp and what lives among them'];
if(s.progs&&!s.busy)return ['Warming up the graphics','Its shaders compiled: '+Math.max(0,s.progs.all-s.progs.left)+' of '+s.progs.all];
if(s.builds>0)return s.busy?['Seating the town on its ground','']:['Warming up the graphics','Every shader and buffer the map draws with'];
return [P[s.phase]||'Building the map',''];
}
function hwLoadWill(){
if(window._HW_NO_LOAD||window._HW_NO_LIVE)return false;
try{if(window._noPrebuild||(typeof __LS!=='undefined'&&__LS.getItem('rcgNoPrebuild')==='1'))return false;}catch(_s){}
try{if(navigator.webdriver&&!window.__RCG_PREBUILD)return false;}catch(_w){}
var w=document.getElementById('driftWelcome');return !!(w&&w.style.display!=='none'&&!window._driftMapUp);
}
function hwLoadMem(){try{var v=JSON.parse(__LS.getItem(_HW_LOAD.key)||'null'),m=__LS.getItem('rcgDriftPattern');return (v&&v.v===2&&v.m===m&&v.ms>0)?v.ms:0;}catch(_e){return 0;}}
function hwLoadKeep(ms){try{__LS.setItem(_HW_LOAD.key,JSON.stringify({m:__LS.getItem('rcgDriftPattern'),ms:Math.round(ms),v:2}));}catch(_e){}}
function hwLoadEl(S,now){var a=S.away||0;if(S.goneAt!=null)a+=now-S.goneAt;return now-S.t0-a;}
function hwLoadVis(){
var S=window._hwLoad;if(!S||S.over)return;var now=performance.now();
if(document.hidden){if(S.goneAt==null)S.goneAt=now;S.left=1;}
else if(S.goneAt!=null){S.away=(S.away||0)+(now-S.goneAt);S.goneAt=null;}
}
try{document.addEventListener('visibilitychange',hwLoadVis);}catch(_v){}
function hwLoadState(){
var D=(typeof _D3!=='undefined')?_D3:null,s={on:!!window._driftPre,phase:'',builds:0,busy:false,reef:false,done:false,tune:null};
if(!D)return s;
try{var L=D._sliceN&&D._sliceN.log,i;if(L)for(i=L.length-1;i>=0;i--)if(typeof L[i]==='string'){s.phase=L[i];break;}}catch(_l){}
s.busy=!!(D._building||D._buildPending||(D._settleQ|0)>0);s.builds=Math.max(0,(D.buildCount|0)-(D._building?1:0));
s.reef=!!(D._pre&&D._pre.reefT0&&D._pre.done==null);s.done=!!(D._pre&&D._pre.done!=null);s.ring=!!(D._forestLater&&!s.done);
try{if(typeof _d3preWaiting==='function'&&_d3preWaiting(D)){var W=D._pre.fin.wait;s.progs={all:W.all,left:W.left};}}catch(_pw){}
var T=D._tune;if(T)s.tune={done:T.done,n:T.n,med:T.med,lvl:T.lvl,cap:(typeof _D3_PACE!=='undefined')?_D3_PACE.caps[T.lvl|0]:0};
return s;
}
function hwLoadEnd(){var S=window._hwLoad;if(S){if(S.iv)clearInterval(S.iv);S.iv=0;S.over=1;}try{document.body.classList.remove('hw-loading');}catch(_b){}}
function hwLoadTick(){
var S=window._hwLoad,K=_HW_LOAD;if(!S||S.over)return;var now=performance.now(),el=hwLoadEl(S,now);
var w=document.getElementById('driftWelcome');
if(window._driftMapUp||!w||w.style.display==='none'||window._HW_NO_LOAD){hwLoadEnd();return;}
var live=document.body.classList.contains('hw-live'),st=hwLoadState();
if(!st.on&&!live){if(el>K.wait)hwLoadEnd();return;}
if(st.done&&!(st.tune&&!st.tune.done)){if(!S.doneAt)S.doneAt=now;}
var f=live?1:Math.max(S.f,hwLoadFrac(el,S.last));S.f=f;
var sg=hwLoadStageOf(st),pc=Math.round(f*100);
try{
var fill=document.getElementById('dwLoadFill'),a=document.getElementById('dwLoadStage'),b=document.getElementById('dwLoadNote'),c=document.getElementById('dwLoadPct'),n=document.getElementById('dwLoadName');
if(fill){var fa=live?1:Math.max(S.fa||0,hwLoadFrac(el+K.ahead,S.last));S.fa=fa;if(live)fill.style.transitionDuration='0.3s';fill.style.transform='scaleX('+fa.toFixed(4)+')';}
if(a&&a.textContent!==sg[0])a.textContent=sg[0];if(b&&b.textContent!==sg[1])b.textContent=sg[1];
if(c&&c.textContent!==pc+'%')c.textContent=pc+'%';
if(n&&!n.textContent){var m=document.getElementById('dwMapName');n.textContent=(m&&m.textContent&&m.textContent!=='Open the map')?m.textContent:'HighWall';}
}catch(_d){}
if(live){if(!S.left)hwLoadKeep(el);hwLoadEnd();return;}
if(S.doneAt&&now-S.doneAt>K.after)hwLoadEnd();
}
function hwLoadStart(){
if(window._hwLoad||!hwLoadWill())return false;
var t0=performance.now(),hid=!!document.hidden;
window._hwLoad={t0:t0,f:0,last:hwLoadMem(),doneAt:0,over:0,iv:0,away:0,goneAt:hid?t0:null,left:hid?1:0};
try{document.body.classList.add('hw-loading');}catch(_b){}
window._hwLoad.iv=setInterval(hwLoadTick,_HW_LOAD.every);hwLoadTick();return true;
}
var _HW_NEW_FLAG='hwNewGame';
function hwNewIslandName(names){
var have={},i;for(i=0;i<(names||[]).length;i++)have[String(names[i]).trim().toLowerCase()]=1;
for(i=1;i<10000;i++)if(!have['island '+i])return 'Island '+i;
return 'Island';
}
function hwNewGame(o){
o=o||{};var steps=[],map='',who=null;
if(o.island){var cl=driftCustomList(),n=[],k,isl;for(k in cl)if(cl[k])n.push(cl[k].name||'');
isl=_driftMapNew(hwNewIslandName(n));steps.push(isl.set);map=isl.id;}
if(o.play||o.char){who=o.play?_d3charPlay(o.play):_d3charNew();
if(!who){hwNewSay('That character is not on this device any more');return false;}
steps=steps.concat(who.steps);map=map||who.map;}
if(map)steps.push({rcgDriftPattern:map});
if(!_driftMove(steps))return _driftFull('that could not be started, so nothing was changed.');
if(who)_d3charDrop();
try{sessionStorage.setItem(_HW_NEW_FLAG,JSON.stringify({creator:!!(o.char&&!o.play)}));}catch(_s){}
try{location.reload();}catch(_r){}
return true;
}
function hwNewWhen(at,now){now=now||Date.now();var d=Math.floor((now-(+at||0))/86400000);
if(!(+at>0))return 'before';if(d<1)return 'today';if(d<2)return 'yesterday';if(d<14)return d+' days ago';
try{return new Date(+at).toLocaleDateString();}catch(_d){return 'before';}}
function hwNewSay(t){try{if(typeof showToast==='function')showToast(t,6000);}catch(_t){}}
function hwNewGameBoot(){
var f=null;try{f=JSON.parse(sessionStorage.getItem(_HW_NEW_FLAG)||'null');sessionStorage.removeItem(_HW_NEW_FLAG);}catch(_f){}
if(!f)return false;
var id='';try{id=__LS.getItem('rcgDriftPattern')||'';}catch(_p){}
if(id&&typeof driftOpenTrack==='function')driftOpenTrack(id);else driftLaunch('map');
if(f.creator){var t0=Date.now(),iv=setInterval(function(){var up=false;
try{up=!!(typeof _D3!=='undefined'&&_D3&&_D3.buildCount>0&&!_D3._building);}catch(_u){}
if(up||Date.now()-t0>180000){clearInterval(iv);try{if(up&&typeof _d3meCreatorOpen==='function')_d3meCreatorOpen();}catch(_o){}}},400);}
return true;
}
function hwNewFill(){
var g=document.getElementById('dwNewGrid');if(!g)return;
var esc=(typeof escapeHtml==='function')?escapeHtml:function(x){return String(x);},q=function(v){return JSON.stringify(v).replace(/"/g,'&quot;');};
var K=(typeof _d3charKeys==='function')?_d3charKeys():['rcgRpg','rcgMe','rcgDrift'],live=(typeof _d3charLive==='function')?_d3charLive():{};
var me=_d3charWho(live,K[0],K[1]),line=function(P){return hwTitleCareerLine(P,(typeof _d3rpgLevel==='function')?_d3rpgLevel:null,(typeof _d3rpgTitle==='function')?_d3rpgTitle:null);};
var maps=[],cur=null,i;try{maps=driftWelcomeMapList();}catch(_m){}for(i=0;i<maps.length;i++)if(maps[i].cur)cur=maps[i];
var nameOf=function(id){for(var j=0;j<maps.length;j++)if(maps[j].id===id)return maps[j].name;return '';};
var tile=function(on,ic,b,it,cls){return '<button type="button" class="dw-tile'+(cls||'')+'" onclick="'+on+'"><span class="dw-i">'+ic+'</span><b>'+esc(b)+'</b><i>'+esc(it)+'</i></button>';};
var anon=(me.name==='You'),kept=anon?'the character you play now is kept to play again':(me.name+' is kept to play again');
var h=tile('hwNewGame({char:1,island:1})','🌱','Fresh start','A new island and a new character — '+kept)+
tile('hwNewGame({island:1})','🏝️','A new island','Keep playing as '+(anon?'yourself':me.name)+' · '+line(me.P))+
tile('hwNewGame({char:1})','🧑','A new character','On '+(cur?cur.name:'the map you were on')+' — '+kept);
var L=(typeof _d3charList==='function')?_d3charList():[];
for(i=L.length-1;i>=0;i--){var c=_d3charWho(L[i].keys,K[0],K[1]),mn=nameOf(L[i].map);
h+=tile('hwNewGame({play:'+q(L[i].id)+'})','▶️','Play as '+(c.name==='You'?('your character from '+hwNewWhen(L[i].at)):c.name),line(c.P)+(mn?(' · last on '+mn):''));}
h+=tile('hwNewBack()','←','Back',window._driftMapUp?'To the map':'The ways in');
g.innerHTML=h;
}
function driftNewGameOpen(){
var w=document.getElementById('driftWelcome');hwNewFill();driftWelcomePage('new');if(w)w.style.display='';
}
function hwNewBack(){var w=document.getElementById('driftWelcome');if(window._driftMapUp){driftWelcomePage('');if(w)w.style.display='none';}else driftWelcomeHome();}
var _HW_LOST={gap:180000,wait:1200,read:5000,n:0,said:0,at:0,t:0,key:'',
msg:'\u26a0\ufe0f Storage is full \u2014 your latest changes are not being saved. '+_DRIFT_ROOM};
function hwSaveLost(k){
var d=__LS.getItem('hwDraft');
if(!_driftBackupPick([d?String(k).replace(d,'cust_0'):k]).length)return false;
_HW_LOST.n++;_HW_LOST.key=k;
if(_HW_LOST.t||(_HW_LOST.said&&Date.now()-_HW_LOST.at<_HW_LOST.gap))return false;
_HW_LOST.t=setTimeout(_hwSaveLostSay,_HW_LOST.wait);return true;
}
function _hwSaveLostSay(){
var L=_HW_LOST,t=document.getElementById('toast');if(!t){L.t=0;return;}
var up=t.classList.contains('show'),hid=document.hidden;
if(up&&!hid&&t.textContent===L.msg){L.t=0;L.at=Date.now();L.said++;return;}
if(!up&&!hid)showToast(L.msg,9000);
L.t=setTimeout(_hwSaveLostSay,up||hid?L.wait:L.read);
}
window.__LS_LOST=hwSaveLost;
function driftOpenMap(pre){
if(window._driftMapUp)return;
if(!pre&&typeof _d3preTake==='function'&&_d3preTake())return;
if(!pre){window._driftMapUp=true;
try{if(typeof _d3lrTap==='function')_d3lrTap();}catch(_lr){}}
var b=document.getElementById('driftBoot');if(b&&!pre)b.style.display='flex';
var st=document.getElementById('driftStage');
if(st&&!st.innerHTML)st.innerHTML=DRIFT_BODY();
try{if(typeof driftStart==='function')driftStart();}catch(e){}
try{if(typeof _d3bldGlbEarly==='function')_d3bldGlbEarly();}catch(_eg){}
try{if(window._rcgGroupBar)window._rcgGroupBar();}catch(e){}
setTimeout(function(){
try{if(typeof _da!=='undefined'&&_da&&!_da.view3d&&typeof window.THREE!=='undefined'
&&typeof drift3DToggle==='function')drift3DToggle();}catch(e){}
if(pre)return;
try{if((typeof _D3!=='undefined'&&_D3&&_D3._noBootHold)||typeof _da==='undefined'||!_da||!_da.view3d)driftBootDone();
else setTimeout(driftBootDone,90000);}catch(e){driftBootDone();}
},60);
}
function driftBootDone(){var b=document.getElementById('driftBoot');if(b&&b.style.display!=='none')b.style.display='none';}
function driftStudiosPop(e){
try{if(e&&e.stopPropagation)e.stopPropagation();}catch(_){}
var sb=document.getElementById('topNavStudiosBtn');
if(sb&&typeof driftGrpMenu==='function'&&typeof _d3studioRows==='function'){driftGrpMenu('studios',sb);return;}
var p=document.getElementById('studiosPop');if(!p)return;
p.style.display=(p.style.display==='block')?'none':'block';
try{if(p.style.display==='block'&&typeof _d3sheet==='function'){p.setAttribute('data-shname','Studios');p.setAttribute('data-shmenu','1');_d3sheet(p);_d3shFit(p);}}catch(_sh){}
}
document.addEventListener('click',function(e){
var p=document.getElementById('studiosPop');if(!p||p.style.display!=='block')return;
try{if(e.target&&e.target.closest&&e.target.closest('#studiosPop .btn')){p.style.display='none';return;}}catch(_){}
try{if(e.target&&e.target.closest&&e.target.closest('#studiosPop,#topNavStudiosBtn,.dw-tile'))return;}catch(_){}
p.style.display='none';});
function driftAppBoot(){
window._driftBooted=true;
try{if(typeof loadData==='function')loadData();}catch(e){}
try{if(typeof initImageStore==='function')initImageStore();}catch(_ii){}
try{driftWelcomeMapName();}catch(_mn){}
try{driftWelcomeSyncSub();setTimeout(driftWelcomeSyncSub,1800);}catch(_ss){}
try{if(typeof hwNewGameBoot==='function'&&hwNewGameBoot())return;}catch(_ng){}
try{if(typeof hwLoadStart==='function')hwLoadStart();}catch(_hl){}
try{if(typeof driftPrebuildSoon==='function')driftPrebuildSoon();}catch(_pb){}
}
function driftAppStart(){var g=window.__hwGate;if(g&&typeof g.then==='function')g.then(driftAppBoot);else driftAppBoot();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',driftAppStart);
else driftAppStart();
try{if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');}catch(e){}
