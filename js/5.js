
window._rwSt=null;
var _RW_GRP_ORDER=['\u2728 Signature Collection','\ud83c\udfe1 Countryside','\ud83c\udfd8 Village','\ud83e\uddda Storybook & Fantasy','\ud83c\udff0 Castles & Forts','\ud83d\udee0 Industrial & Motor','\ud83d\ude92 Civic & Services','\ud83c\udfd9 Town & City','\ud83c\udf34 Resort & Villas','\u2605 My Buildings','Other'];
var _RW_GRP_PATCH={kingscastle:'\ud83c\udff0 Castles & Forts',islandresort:'\ud83c\udf34 Resort & Villas'};
function _rwGrpOverride(key){try{return __LS.getItem('rcgBldGrp_'+key)||'';}catch(_e){return '';}}
function _rwSetGrpOverride(key,g){try{if(g)__LS.setItem('rcgBldGrp_'+key,g);else __LS.removeItem('rcgBldGrp_'+key);}catch(_e){}}
function _rwBldName(key,def){try{var v=__LS.getItem('rcgBldName_'+key);if(v!=null&&v!=='')return v;}catch(_e){}return def;}
function _rwSetBldName(key,v){try{if(v)__LS.setItem('rcgBldName_'+key,v);else __LS.removeItem('rcgBldName_'+key);}catch(_e){}}
function _rwSlug(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);}
function _rwBldFile(key,def){try{var v=__LS.getItem('rcgBldFile_'+key);if(v!=null&&v!=='')return v;}catch(_e){}return def;}
function _rwSetBldFile(key,v){try{if(v)__LS.setItem('rcgBldFile_'+key,v);else __LS.removeItem('rcgBldFile_'+key);}catch(_e){}}
function _rwCustomGroups(){try{var v=JSON.parse(__LS.getItem('rcgCustomGroups')||'[]');return (v&&v.length!==undefined)?v:[];}catch(_e){return [];}}
function _rwSaveCustomGroups(a){try{__LS.setItem('rcgCustomGroups',JSON.stringify(a));}catch(_e){}}
function _rwAddCustomGroup(g){var c=_rwCustomGroups();if(g&&c.indexOf(g)<0){c.push(g);_rwSaveCustomGroups(c);}}
function _rwAllGroups(){var s=[],seen={};function add(g){if(g&&!seen[g]&&g!==_RW_GRP_NEED){seen[g]=1;s.push(g);}}
add('\u2728 Signature Collection');
try{if(typeof BLD_GROUPS!=='undefined')for(var i=0;i<BLD_GROUPS.length;i++)add(BLD_GROUPS[i][0]);}catch(_e){}
var co=_rwCustomGroups();for(var j=0;j<co.length;j++)add(co[j]);
add('\u2605 My Buildings');add('Other');return s;}
function _rwBldGroup(key){
var _ov=_rwGrpOverride(key);if(_ov)return _ov;
if(/^imgbld\d$/.test(key))return '\u2728 Signature Collection';
if(/^cust:/.test(key))return '\u2605 My Buildings';
if(_RW_GRP_PATCH[key])return _RW_GRP_PATCH[key];
try{if(typeof BLD_GROUPS!=='undefined'){for(var i=0;i<BLD_GROUPS.length;i++)if(BLD_GROUPS[i][1].indexOf(key)>=0)return BLD_GROUPS[i][0];}}catch(_e){}
return 'Other';}
var _RW_GRP_NEED='📌 NEED REFERENCE';
function _rwGrpRankMap(){var m={r:{},n:0};try{var all=_rwAllGroups();for(var i=0;i<all.length;i++)if(m.r[all[i]]==null)m.r[all[i]]=i;m.n=all.length;}catch(_e){}return m;}
function _rwGrpRank(g,map){if(g===_RW_GRP_NEED)return -1;
var m=map||_rwGrpRankMap();
if(m.r[g]!=null)return m.r[g];
if(!m.n){var r=_RW_GRP_ORDER.indexOf(g);return r<0?_RW_GRP_ORDER.length:r;}
return m.n;}
function _rwStCollapsed(){try{var v=JSON.parse(__LS.getItem('rcgStudioCollapsed')||'[]');return v&&v.length!==undefined?v:[];}catch(_e){return [];}}
function rcgStudioGrpToggle(gi){var st=window._rwSt;if(!st||!st._grps||st._grps[gi]==null)return;var g=st._grps[gi];
var c=_rwStCollapsed(),ix=c.indexOf(g);if(ix<0)c.push(g);else c.splice(ix,1);
try{__LS.setItem('rcgStudioCollapsed',JSON.stringify(c));}catch(_e){}
rcgStudioFilter(true);}
function _rcgStRebuildKeepSel(){var st=window._rwSt;if(!st)return;
var curKey=(st.list[st.idx]&&st.list[st.idx].key)||null;st.list=rcgStudioList();
var ni=0;for(var i=0;i<st.list.length;i++)if(st.list[i].key===curKey){ni=i;break;}st.idx=ni;
rcgStudioFilter(true);}
function _rcgStEditKey(){var st=window._rwSt;if(!st)return null;
if(st.edit&&st.edit.key)return st.edit.key;return (st.list[st.idx]&&st.list[st.idx].key)||null;}
function rcgStudioDragStart(e,i,el){var st=window._rwSt;if(!st)return;var L=st.flt||st.list,t=L[i];if(!t)return;
st._dragKey=t.key;try{e.dataTransfer.setData('text/plain',t.key);e.dataTransfer.effectAllowed='move';}catch(_e){}
if(el)el.classList.add('dragging');}
function rcgStudioDragEnd(el){var st=window._rwSt;if(st)st._dragKey=null;if(el)el.classList.remove('dragging');
try{var hs=document.querySelectorAll('#stList .st-grphd.drop');for(var i=0;i<hs.length;i++)hs[i].classList.remove('drop');}catch(_e){}}
function rcgStudioDragOver(e,el){var st=window._rwSt;if(!st||!st._dragKey)return;e.preventDefault();
try{e.dataTransfer.dropEffect='move';}catch(_e){}if(el)el.classList.add('drop');}
function rcgStudioDragLeave(el){if(el)el.classList.remove('drop');}
function rcgStudioDrop(e,gi,el){e.preventDefault();if(el)el.classList.remove('drop');
var st=window._rwSt;if(!st||!st._grps)return;var g=st._grps[gi],key=st._dragKey;st._dragKey=null;
if(!g||!key||g===_RW_GRP_NEED)return;
if(g==='✨ Signature Collection'&&!/^imgbld\d$/.test(key)){ }
_rwSetGrpOverride(key,g);_rcgStRebuildKeepSel();
try{if(st.edit&&st.edit.key===key)rcgStudioPanel();}catch(_p){}}
function _rwRenameGroup(g,nn){var st=window._rwSt;if(!st)return;nn=(nn||'').trim();if(!g||!nn||nn===g)return;
var L=st.list,i;for(i=0;i<L.length;i++)if(L[i].grp===g)_rwSetGrpOverride(L[i].key,nn);
var co=_rwCustomGroups(),cix=co.indexOf(g);if(cix>=0){co.splice(cix,1);_rwSaveCustomGroups(co);}
_rwAddCustomGroup(nn);
try{var cs=_rwStCollapsed(),csi=cs.indexOf(g);if(csi>=0){cs.splice(csi,1);__LS.setItem('rcgStudioCollapsed',JSON.stringify(cs));}}catch(_c){}
_rcgStRebuildKeepSel();try{if(st.edit)rcgStudioPanel();}catch(_p){}}
function rcgStudioGrpRename(gi){var st=window._rwSt;if(!st||!st._grps)return;var g=st._grps[gi];
if(!g||g===_RW_GRP_NEED)return;
var hds=document.querySelectorAll('#stList .st-grphd'),hd=hds[gi];if(!hd)return;
var gl=hd.querySelector('.gl');if(!gl||hd.querySelector('.grename'))return;
var inp=document.createElement('input');inp.type='text';inp.className='grename';inp.value=g;inp.maxLength=40;
var done=false;function fin(save){if(done)return;done=true;if(save)_rwRenameGroup(g,inp.value);else _rcgStRebuildKeepSel();}
inp.onclick=function(e){e.stopPropagation();};inp.onmousedown=function(e){e.stopPropagation();};
inp.onkeydown=function(e){e.stopPropagation();if(e.key==='Enter'){e.preventDefault();fin(true);}else if(e.key==='Escape'){e.preventDefault();fin(false);}};
inp.onblur=function(){fin(true);};
gl.textContent='';gl.appendChild(inp);setTimeout(function(){try{inp.focus();inp.select();}catch(_f){}},0);}
var _rcgLastClick={key:null,t:0};
function rcgStudioItemClick(e,i,key){
var now=(e&&e.timeStamp)||((new Date()).getTime());
if(_rcgLastClick.key===key&&(now-_rcgLastClick.t)<600){_rcgLastClick.key=null;_rcgLastClick.t=0;rcgStudioRenameInline(key);return;}
_rcgLastClick.key=key;_rcgLastClick.t=now;_rcgStSel(i);}
function rcgStudioRenameInline(key){
var st=window._rwSt;if(!st||!key)return;
var rows=document.querySelectorAll('#stList .st-item'),row=null,ri;
for(ri=0;ri<rows.length;ri++){if(rows[ri].getAttribute('data-key')===key){row=rows[ri];break;}}
if(!row||row.querySelector('.st-rename'))return;
var span=row.querySelector('span');if(!span)return;
var base=_rwBldBaseLabel(key),cur=_rwBldName(key,base),prevDrag=row.getAttribute('draggable');
row.setAttribute('draggable','false');
var inp=document.createElement('input');inp.type='text';inp.className='st-rename';inp.value=cur;inp.maxLength=40;
var done=false;
function fin(save){if(done)return;done=true;
if(save){var nv=inp.value.trim();_rwSetBldName(key,(nv&&nv!==base)?nv:'');}
row.setAttribute('draggable',prevDrag||'true');_rcgStRebuildKeepSel();
try{if(st.edit&&st.edit.key===key)rcgStudioPanel();}catch(_p){}}
inp.onmousedown=function(ev){ev.stopPropagation();};
inp.onclick=function(ev){ev.stopPropagation();};
inp.ondblclick=function(ev){ev.stopPropagation();};
inp.onkeydown=function(ev){ev.stopPropagation();if(ev.key==='Enter'){ev.preventDefault();fin(true);}else if(ev.key==='Escape'){ev.preventDefault();fin(false);}};
inp.onblur=function(){fin(true);};
span.textContent='';span.appendChild(inp);
setTimeout(function(){try{inp.focus();inp.select();}catch(_f){}},0);}
function rcgStudioRename(v){var k=_rcgStEditKey();if(!k)return;_rwSetBldName(k,String(v||'').trim());_rcgStRebuildKeepSel();}
function rcgStudioSetFile(v){var k=_rcgStEditKey();if(!k)return;var sl=_rwSlug(v);_rwSetBldFile(k,sl);
var f=document.getElementById('edIdFile');if(f&&f.value!==sl)f.value=sl;_rcgStRebuildKeepSel();}
function rcgStudioSyncFile(){var k=_rcgStEditKey();if(!k)return;var nm=_rwBldName(k,'');var sl=_rwSlug(nm)||k;
_rwSetBldFile(k,sl);var f=document.getElementById('edIdFile');if(f)f.value=sl;_rcgStRebuildKeepSel();}
function rcgStudioSetGroup(v){var k=_rcgStEditKey();if(!k)return;
if(v==='__new__'){var row=document.getElementById('edNewGrpRow');var sel=document.getElementById('edIdGrp');
if(sel)sel.value=_rwBldGroup(k);
if(row){row.style.display='';var inp=document.getElementById('edNewGrpName');if(inp){inp.value='';setTimeout(function(){try{inp.focus();}catch(_f){}},0);}}
return;}
_rwSetGrpOverride(k,v);_rcgStRebuildKeepSel();rcgStudioPanel();}
function rcgStudioCreateGroup(){var k=_rcgStEditKey();if(!k)return;var inp=document.getElementById('edNewGrpName');if(!inp)return;
var nn=(inp.value||'').trim();if(!nn){try{inp.focus();}catch(_f){}return;}
_rwAddCustomGroup(nn);_rwSetGrpOverride(k,nn);_rcgStRebuildKeepSel();rcgStudioPanel();}
function rcgStudioNewGroupCancel(){var row=document.getElementById('edNewGrpRow');if(row)row.style.display='none';}
function _rwBldBaseLabel(key){try{if(typeof BLD_TYPES!=='undefined')for(var i=0;i<BLD_TYPES.length;i++)if(BLD_TYPES[i].key===key)return BLD_TYPES[i].label||key;}catch(_e){}return key;}
function _rwIdentityHTML(key,withName){var nm=_rwBldName(key,_rwBldBaseLabel(key)),file=_rwBldFile(key,key),cur=_rwBldGroup(key);
var h='<h4>Identity</h4>';
if(withName)h+='<div class="ed-row"><label>Name</label><input type="text" id="edIdName" value="'+_htmlAttr(nm)+'" placeholder="Building name" oninput="event.stopPropagation();rcgStudioRename(this.value)"></div>';
h+='<div class="ed-row"><label>Filename</label><input type="text" id="edIdFile" value="'+_htmlAttr(file)+'" onchange="event.stopPropagation();rcgStudioSetFile(this.value)"><button type="button" class="st-btn" title="Match the filename to the name" onclick="rcgStudioSyncFile()" style="flex:0 0 30px;padding:4px 0">↻</button></div>';
h+='<div class="ed-row"><label>Group</label><select id="edIdGrp" onchange="event.stopPropagation();rcgStudioSetGroup(this.value)">';
var gs=_rwAllGroups(),gi,has=false;for(gi=0;gi<gs.length;gi++){if(gs[gi]===cur)has=true;h+='<option'+(gs[gi]===cur?' selected':'')+'>'+escapeHtml(gs[gi])+'</option>';}
if(!has)h+='<option selected>'+escapeHtml(cur)+'</option>';
h+='<option value="__new__">➕ New group…</option></select></div>';
h+='<div class="ed-row" id="edNewGrpRow" style="display:none"><label>New group</label>'
+'<input type="text" id="edNewGrpName" placeholder="Type a name, press Enter" maxlength="40" onkeydown="event.stopPropagation();if(event.key===\'Enter\'){event.preventDefault();rcgStudioCreateGroup();}else if(event.key===\'Escape\'){event.preventDefault();rcgStudioNewGroupCancel();}">'
+'<button type="button" class="st-btn primary" onclick="rcgStudioCreateGroup()" style="flex:0 0 auto">Create</button></div>';
return h;}
window._RW_NO3D={};
function _rwBldHidden(k){try{if(!window._RW_NO3D||!window._RW_NO3D[k])return false;
if(typeof _rwRefGet==='function'&&_rwRefGet(k))return false;
if(typeof _rwSty==='function'&&_rwSty(k))return false;
if(typeof _rwOv==='function'&&_rwOv(k))return false;
return true;}catch(_e){return false;}}
function rcgStudioList(){var out=[];try{if(typeof BLD_TYPES!=='undefined'){for(var i=0;i<BLD_TYPES.length;i++){var t=BLD_TYPES[i];if(t&&t.key&&!t.deleted&&!t.miss){if(_rwBldHidden(t.key))continue;var _hasG=_rwGrpOverride(t.key);var g=_rwBldGroup(t.key);try{if(!_hasG&&!_rwRefGet(t.key))g=_RW_GRP_NEED;}catch(_r){}out.push({key:t.key,label:_rwBldName(t.key,t.label||t.key),grp:g,file:_rwBldFile(t.key,t.key)});}}}}catch(_e){}
var _rk=_rwGrpRankMap();
out.sort(function(a,b){var ga=_rwGrpRank(a.grp,_rk),gb=_rwGrpRank(b.grp,_rk);
if(ga!==gb)return ga-gb;
if(a.grp!==b.grp)return String(a.grp).localeCompare(String(b.grp));
return a.label.localeCompare(b.label);});
return out;}
function rcgStudioOpen(startKey){try{if(document.getElementById('rcgStudio'))return;
if(typeof rcgWelcomeClose==='function')rcgWelcomeClose();
var d=document.createElement('div');d.id='rcgStudio';
d.innerHTML=''
+'<div class="st-head"><h2>\ud83c\udfd7\ufe0f Building Studio</h2><div class="st-swap" title="Switch studio"><button type="button" class="on">\ud83c\udfd7\ufe0f Buildings</button><button type="button" onclick="rcgStudioClose();carStudioOpen();">\ud83c\udfce\ufe0f Cars</button><button type="button" onclick="rcgStudioClose();vehStudioOpen();">\ud83d\ude9a Vehicles</button><button type="button" onclick="rcgStudioClose();trainStudioOpen();">\ud83d\ude82 Trains</button><button type="button" onclick="rcgStudioClose();boatStudioOpen();">\u26f5 Boats</button><button type="button" onclick="rcgStudioClose();airStudioOpen();">\u2708\ufe0f Aircraft</button><button type="button" onclick="rcgStudioClose();landStudioOpen();">\u26f0\ufe0f Landforms</button><button type="button" onclick="rcgStudioClose();mineStudioOpen();">\u26cf\ufe0f Mining</button></div><span class="st-qcount" id="stQCount" style="display:none" onclick="rcgStudioFilterQueue()" title="Show only queued buildings"></span>'
+'<button type="button" class="st-listbtn" onclick="rcgStudioListTog()">\u2630 Buildings</button>'
+'<div class="st-search"><span>\ud83d\udd0d</span><input id="stQ" type="text" placeholder="Filter '+rcgStudioList().length+' buildings\u2026" autocomplete="off" oninput="if(window._rwSt)window._rwSt._qOnly=false;rcgStudioFilter();"></div>'
+'<button type="button" class="st-btn primary" onclick="rcgStudioNew()">\u2795 New building</button><span class="hint">drag spin \u00b7 shift-drag pan \u00b7 wheel zoom \u00b7 Esc close</span>'
+'<div class="st-navgrp" title="Switch building"><button type="button" class="st-nav" onclick="rcgStudioPrev()" aria-label="Previous building">\u2039</button><button type="button" class="st-nav" onclick="rcgStudioNext()" aria-label="Next building">\u203a</button></div>'
+'<button type="button" class="st-x" onclick="rcgStudioClose()">\u2715</button></div>'
+'<div class="st-body"><div class="st-list" id="stList"></div>'
+'<div class="st-main"><div class="st-canvasWrap"><canvas id="stCv"></canvas><img id="stRefO" class="st-refimg" alt=""><div class="st-vctl" id="stVctl"><button type="button" class="st-vbtn" id="stPauseBtn" onclick="rcgStudioTogSpin()" title="Pause auto-rotation">⏸️</button><button type="button" class="st-vbtn" id="stPanBtn" onclick="rcgStudioTogPan()" title="Pan mode — drag to move the view">🖐️</button><button type="button" class="st-vbtn" id="stTopBtn" onclick="rcgStudioTogTop()" title="Top-down view">⬇️</button><button type="button" class="st-vbtn" onclick="rcgStudioResetView()" title="Reset view">🎯</button></div></div>'
+'<div class="st-side" id="stSide"><span class="none">No reference image yet.<br>\ud83d\udcce Upload one below to compare.</span></div><div class="st-edit" id="stEdit"></div></div></div>'
+'<div class="st-foot"><span class="st-name" id="stName">\u2026</span><span class="st-badge" id="stMesh">\u2026</span>'
+'<button type="button" class="st-btn" data-fresh onclick="document.getElementById(\'stFile\').click()">\ud83d\udcce Reference</button>'
+'<input type="file" id="stFile" accept="image/*" style="display:none" onchange="rcgStudioRef(this)">'
+'<button type="button" class="st-btn" id="stMode" onclick="rcgStudioMode()">\ud83d\udc41 Side-by-side</button>'
+'<button type="button" class="st-btn" onclick="rcgStudioRefClear()">\u2716 Clear ref</button><button type="button" class="st-btn" id="stMatchBtn" onclick="rcgStudioMatchRef()" style="display:none">\u2728 Match reference</button>'
+'<button type="button" class="st-btn" id="stEditBtn" onclick="rcgStudioEdit()">\u270f\ufe0f Edit</button><button type="button" class="st-btn primary" onclick="rcgStudioPlace()">Open in Drift 101 palette \u2192</button>'
+'<span class="st-note" id="stNote"></span></div>';
document.body.appendChild(d);
var st=window._rwSt={list:rcgStudioList(),flt:null,idx:0,ren:null,sc:null,cam:null,holder:null,g:null,raf:0,dead:false,mode:'side',zoom:1};
if(startKey){for(var i=0;i<st.list.length;i++)if(st.list[i].key===startKey){st.idx=i;break;}}
document.addEventListener('keydown',_rcgStKey,true);
rcgStudioFilter();_rwQCountSync();
try{if(typeof _rwRefBankLoad==='function')_rwRefBankLoad().then(function(){
try{var st2=window._rwSt;if(!st2||st2.dead)return;_rcgStRegroup();_rcgStRefShow();}catch(_rr){}});}catch(_rl){}
_rcgStudioListAuto();
setTimeout(_rcgStGL,60);
}catch(_e){}}
function rcgStudioClose(){var d=document.getElementById('rcgStudio');if(!d)return;d.classList.add('bye');var st=window._rwSt;if(st){st.dead=true;try{if(st.raf)cancelAnimationFrame(st.raf);}catch(_a){}try{if(st.ro)st.ro.disconnect();}catch(_ro){}try{if(st.g)st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_g){}try{if(st.ren){st.ren.dispose();if(st.ren.forceContextLoss)st.ren.forceContextLoss();}}catch(_r){}window._rwSt=null;}
document.removeEventListener('keydown',_rcgStKey,true);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},240);}
function _rcgStKey(e){if(!document.getElementById('rcgStudio'))return;var k=e.key;var q=document.getElementById('stQ');
if(k==='Escape'){rcgStudioClose();return;}
var ae=document.activeElement;if(ae===q||(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName)))return;
var st=window._rwSt;if(!st)return;var L=st.flt||st.list;
if(k==='ArrowDown'){e.preventDefault();_rcgStSel(Math.min(L.length-1,_rcgStPos()+1));}
else if(k==='ArrowUp'){e.preventDefault();_rcgStSel(Math.max(0,_rcgStPos()-1));}}
function _rcgStPos(){var st=window._rwSt,L=st.flt||st.list;for(var i=0;i<L.length;i++)if(L[i].key===st.list[st.idx].key)return i;return 0;}
function rcgStudioPrev(){var st=window._rwSt;if(!st)return;var L=st.flt||st.list;if(!L.length)return;_rcgStSel((_rcgStPos()-1+L.length)%L.length);}
function rcgStudioNext(){var st=window._rwSt;if(!st)return;var L=st.flt||st.list;if(!L.length)return;_rcgStSel((_rcgStPos()+1)%L.length);}
function _rcgStudioRoot(){try{var bs=document.querySelectorAll('.st-listbtn'),i,d,dying=null;
for(i=0;i<bs.length;i++){d=bs[i];
while(d&&d.parentNode&&d.parentNode!==document.body)d=d.parentNode;
if(!d||d===document.body||!d.classList)continue;
if(d.classList.contains('bye')){if(!dying)dying=d;continue;}
return d;}
return dying;}catch(_sr){}return null;}
function _rcgStudioListAuto(){try{if(window.innerWidth<=760){var d=_rcgStudioRoot();if(d)d.classList.add('st-listopen');}}catch(_la){}}
function rcgStudioListTog(){try{var d=_rcgStudioRoot();if(d)d.classList.toggle('st-listopen');}catch(_t){}}
function _rcgStudioListClose(){try{if(window.innerWidth<=760){var d=_rcgStudioRoot();if(d)d.classList.remove('st-listopen');}}catch(_lc){}}
function _rcgStSel(p){var st=window._rwSt,L=st.flt||st.list;if(!L[p])return;_rcgStudioListClose();
if(st.edit&&st.edit.dirty){var _nm2=(st.edit.mode==='style')?(st.list[st.idx]&&st.list[st.idx].label):(st.edit.spec&&st.edit.spec.name);
if(!confirm('Discard unsaved changes to "'+(_nm2||'building')+'"?'))return;}
st.edit=null;var ep=document.getElementById('stEdit');if(ep)ep.className='st-edit';for(var i=0;i<st.list.length;i++)if(st.list[i].key===L[p].key){st.idx=i;break;}
try{var _g3=st.list[st.idx].grp,_c3=_rwStCollapsed(),_ix3=_c3.indexOf(_g3);if(_ix3>=0){_c3.splice(_ix3,1);__LS.setItem('rcgStudioCollapsed',JSON.stringify(_c3));}}catch(_ce){}
rcgStudioFilter(true);_rcgStLoad();}
function rcgStudioFilter(keep){var st=window._rwSt;if(!st)return;var q=(document.getElementById('stQ').value||'').toLowerCase().trim();
if(st._qOnly){var qk=_rwRebuildQueue();st.flt=st.list.filter(function(t){return qk.indexOf(t.key)>=0;});}
else{st.flt=q?st.list.filter(function(t){return (t.label+' '+t.key).toLowerCase().indexOf(q)>=0;}):null;}
_rwQCountSync();
var L=st.flt||st.list,cur=st.list[st.idx].key,h='',lastGrp=null;
var noColl=!!st.flt,coll=noColl?[]:_rwStCollapsed();st._grps=[];
var _cn={},_ci;for(_ci=0;_ci<L.length;_ci++)_cn[L[_ci].grp]=(_cn[L[_ci].grp]||0)+1;
for(var i=0;i<L.length;i++){
var _isC=coll.indexOf(L[i].grp)>=0;
if(L[i].grp!==lastGrp){lastGrp=L[i].grp;var _gi=st._grps.length;st._grps.push(lastGrp);
h+='<div class="st-grphd tog'+(_isC?' closed':'')+'" onclick="rcgStudioGrpToggle('+_gi+')" ondragover="rcgStudioDragOver(event,this)" ondragleave="rcgStudioDragLeave(this)" ondrop="rcgStudioDrop(event,'+_gi+',this)" title="'+(_isC?'Expand':'Collapse')+' \u00b7 drop a building here to move it into this group"><span class="car">'+(_isC?'\u25b8':'\u25be')+'</span><span class="gl">'+escapeHtml(lastGrp)+'</span><span class="gedit" onclick="event.stopPropagation();rcgStudioGrpRename('+_gi+')" title="Rename this group">\u270e</span><span class="n">'+_cn[lastGrp]+'</span></div>';}
if(_isC)continue;
var _mk=/^cust:/.test(L[i].key)?'\u2605 ':((_rwRebuildQueue().indexOf(L[i].key)>=0)?'\ud83d\udd27 ':((_rwSty(L[i].key)||_rwOv(L[i].key))?'\u270f\ufe0f ':''));
h+='<div class="st-item'+(L[i].key===cur?' on':'')+'" draggable="true" data-key="'+_htmlAttr(L[i].key)+'" ondragstart="rcgStudioDragStart(event,'+i+',this)" ondragend="rcgStudioDragEnd(this)" onclick="rcgStudioItemClick(event,'+i+',\''+_jsAttr(L[i].key)+'\')" title="double-click to rename · drag to another group"><span>'+_mk+escapeHtml(L[i].label)+'</span><span class="k">'+escapeHtml(L[i].file||L[i].key)+'</span></div>';}
document.getElementById('stList').innerHTML=h||'<div class="st-item">no match</div>';
if(!keep&&st.flt&&st.flt.length&&st.flt.map(function(t){return t.key;}).indexOf(cur)<0)_rcgStSel(0);
if(!keep)_rcgStLoad();
var on=document.querySelector('#stList .st-item.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'});}
function _rcgStGL(){var st=window._rwSt;if(!st||st.dead)return;try{
if(typeof THREE==='undefined'||typeof _d3sig!=='function'||typeof _D3==='undefined')throw new Error('no3d');
var cv=document.getElementById('stCv'),wrap=cv.parentNode;
var W=wrap.clientWidth||700,H=wrap.clientHeight||480;
st.ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
st.ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));st.ren.setSize(W,H,false);
st.ren.shadowMap.enabled=true;st.ren.shadowMap.type=THREE.PCFSoftShadowMap;
try{st.ren.outputEncoding=THREE.sRGBEncoding;}catch(_oe){}
try{st.ren.toneMapping=THREE.ACESFilmicToneMapping;st.ren.toneMappingExposure=0.6;}catch(_tm){}
st.sc=new THREE.Scene();st.VS=2.6;var asp=W/H;
if(!window._d3EnvTex&&typeof THREE.PMREMGenerator==='function'){try{var _pm=new THREE.PMREMGenerator(st.ren);_pm.compileEquirectangularShader();var _es=new THREE.Scene();_es.add(new THREE.Mesh(new THREE.SphereGeometry(50,16,16),new THREE.MeshBasicMaterial({color:0xbfe0f5,side:THREE.BackSide})));var _eg=new THREE.Mesh(new THREE.CircleGeometry(50,16),new THREE.MeshBasicMaterial({color:0x9aa87a}));_eg.rotation.x=-Math.PI/2;_eg.position.y=-8;_es.add(_eg);var _esun=new THREE.Mesh(new THREE.SphereGeometry(6,8,8),new THREE.MeshBasicMaterial({color:0xfff4d8}));_esun.position.set(20,25,15);_es.add(_esun);window._d3EnvTex=_pm.fromScene(_es,0.04).texture;_pm.dispose();}catch(_pe){}}
if(!_D3.aoTex&&typeof _d3aoTex==='function'){try{_D3.aoTex=_d3aoTex();}catch(_at){}}
st.cam=new THREE.OrthographicCamera(-st.VS*asp,st.VS*asp,st.VS,-st.VS,0.1,100);
st.camPersp={pos:new THREE.Vector3(4.4,3.7,4.4),look:new THREE.Vector3(0,1.0,0),up:new THREE.Vector3(0,1,0)};
st.camTop={pos:new THREE.Vector3(0.0001,9,0.0001),look:new THREE.Vector3(0,1.0,0),up:new THREE.Vector3(0,0,-1)};
if(!st.panOff)st.panOff=new THREE.Vector3(0,0,0);
st.setBasis=function(){var b=st.topDown?st.camTop:st.camPersp;st.camBasePos=b.pos;st.camBaseLook=b.look;st.camUp=b.up;
var _cdir=st.camBaseLook.clone().sub(st.camBasePos).normalize();
st.panR=new THREE.Vector3().crossVectors(_cdir,st.camUp).normalize();
st.panU=new THREE.Vector3().crossVectors(st.panR,_cdir).normalize();
_rcgStFit(st);};
st.applyCam=function(){var p=st.camBasePos,o=st.panOff;if(st.camUp)st.cam.up.copy(st.camUp);st.cam.position.set(p.x+o.x,p.y+o.y,p.z+o.z);st.cam.lookAt(st.camBaseLook.x+o.x,st.camBaseLook.y+o.y,st.camBaseLook.z+o.z);};
var _ed=st.camPersp.pos.clone().sub(st.camPersp.look).normalize();st.eye={s:_ed.y,c:Math.sqrt(1-_ed.y*_ed.y),y:st.camPersp.look.y};
st.setBasis();st.applyCam();
try{var _skc=document.createElement('canvas');_skc.width=8;_skc.height=256;var _skg=_skc.getContext('2d'),_grd=_skg.createLinearGradient(0,0,0,256);
_grd.addColorStop(0,'#cfe4f4');_grd.addColorStop(0.5,'#e7eef1');_grd.addColorStop(1,'#f6ecdd');_skg.fillStyle=_grd;_skg.fillRect(0,0,8,256);
var _skt=new THREE.CanvasTexture(_skc);try{_skt.colorSpace=THREE.SRGBColorSpace;}catch(_e1){}try{_skt.encoding=THREE.sRGBEncoding;}catch(_e2){}st.sc.background=_skt;}catch(_ske){}
var _rig=_d3dayRig(st.sc,{dist:10});
var dl=_rig.key;dl.castShadow=true;
dl.shadow.mapSize.set(2048,2048);dl.shadow.camera.near=0.5;dl.shadow.camera.far=30;dl.shadow.camera.left=-4.2;dl.shadow.camera.right=4.2;dl.shadow.camera.top=4.2;dl.shadow.camera.bottom=-4.2;dl.shadow.bias=-0.0006;dl.shadow.normalBias=0.02;dl.shadow.radius=7;st.sun=dl;st.sc.add(dl);
st.shPlane=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:0.28}));st.shPlane.rotation.x=-Math.PI/2;st.shPlane.position.y=0;st.shPlane.receiveShadow=false;st.shPlane.visible=false;st.sc.add(st.shPlane);
st.stage=new THREE.Mesh(new THREE.CircleGeometry(14,48),new THREE.MeshStandardMaterial({color:0x8fb46a,roughness:0.98}));st.stage.rotation.x=-Math.PI/2;st.stage.position.y=-0.006;st.stage.receiveShadow=false;st.sc.add(st.stage);
cv.style.touchAction='none';
st.pts={};st.pinch=null;st.pinched=false;
function _stNP(){var n=0,k;for(k in st.pts)n++;return n;}
function _stDist(){var k=Object.keys(st.pts);if(k.length<2)return 0;var a=st.pts[k[0]],b=st.pts[k[1]];return Math.hypot(a.x-b.x,a.y-b.y);}
function _stMid(ax){var k=Object.keys(st.pts);if(!k.length)return 0;var s=0,i;for(i=0;i<k.length;i++)s+=st.pts[k[i]][ax];return s/k.length;}
function _stPanBy(dpx,dpy){var Hc=cv.clientHeight||H,upp=(2*st.VS/Hc)/(st.zoom||1);
st.panOff.addScaledVector(st.panR,-dpx*upp);st.panOff.addScaledVector(st.panU,dpy*upp);st.applyCam();}
cv.addEventListener('pointerdown',function(e){st.pts[e.pointerId]={x:e.clientX,y:e.clientY};st.moved=false;
if(_stNP()>=2){st.drag=null;st.pan=null;st.pinch={d:_stDist(),z:st.zoom,mx:_stMid('x'),my:_stMid('y')};st.pinched=true;}
else{var _wp=st.panMode||e.shiftKey||e.button===2||(e.buttons&2)===2;
if(_wp){st.pan={x:e.clientX,y:e.clientY,ox:st.panOff.x,oy:st.panOff.y,oz:st.panOff.z};st.drag=null;}
else{st.drag={x:e.clientX,r:st.g?st.g.rotation.y:0};st.pan=null;}
st.pinched=false;}
try{cv.setPointerCapture(e.pointerId);}catch(_p){}});
cv.addEventListener('pointermove',function(e){if(st.pts[e.pointerId]){st.pts[e.pointerId].x=e.clientX;st.pts[e.pointerId].y=e.clientY;}
if(st.pinch&&_stNP()>=2){var nd=_stDist();
if(nd>10&&st.pinch.d>10){st.zoom=Math.max(0.5,Math.min(3,st.pinch.z*(nd/st.pinch.d)));st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();}
var _mx=_stMid('x'),_my=_stMid('y');_stPanBy(_mx-st.pinch.mx,_my-st.pinch.my);st.pinch.mx=_mx;st.pinch.my=_my;return;}
if(st.pan){var _dx=e.clientX-st.pan.x,_dy=e.clientY-st.pan.y;if(Math.abs(_dx)+Math.abs(_dy)>2)st.moved=true;
st.panOff.set(st.pan.ox,st.pan.oy,st.pan.oz);_stPanBy(_dx,_dy);return;}
if(st.drag&&st.g)st.g.rotation.y=st.drag.r+(e.clientX-st.drag.x)*0.012;});
cv.addEventListener('pointerup',function(e){delete st.pts[e.pointerId];if(_stNP()<2)st.pinch=null;
var st2=window._rwSt;if(st2&&st2.drag&&!st2.pinched&&!st2.moved&&Math.abs(e.clientX-st2.drag.x)<6&&!st2.edit){rcgStudioEdit();}
if(st2)st2.pan=null;});
cv.addEventListener('pointercancel',function(e){delete st.pts[e.pointerId];if(_stNP()<2)st.pinch=null;st.pan=null;});
cv.addEventListener('contextmenu',function(e){e.preventDefault();});
window.addEventListener('pointerup',function(){if(window._rwSt){window._rwSt.drag=null;window._rwSt.pan=null;}});
cv.addEventListener('wheel',function(e){e.preventDefault();st.zoom=Math.max(0.5,Math.min(3,st.zoom*(e.deltaY>0?0.92:1.08)));st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();},{passive:false});
var RO=window.ResizeObserver;
if(RO){st.ro=new RO(function(){if(st.dead||!st.ren||!st.cam)return;
var Wn=Math.max(50,wrap.clientWidth||W),Hn=Math.max(50,wrap.clientHeight||H);
st.ren.setSize(Wn,Hn,false);var aspN=Wn/Hn;
st.cam.left=-st.VS*aspN;st.cam.right=st.VS*aspN;st.cam.top=st.VS;st.cam.bottom=-st.VS;
st.cam.updateProjectionMatrix();_rcgStFit(st);});
st.ro.observe(wrap);}
(function loop(){if(st.dead)return;st.raf=requestAnimationFrame(loop);var _nw9=performance.now(),_dt9=Math.min(0.05,(_nw9-(st._at||_nw9))/1000);st._at=_nw9;if(st.g&&!st.drag&&!st.spinPaused)st.g.rotation.y+=0.004;try{_rcgStAnim(st,_dt9,_nw9);}catch(_an9){}if(st.wait)_rcgStWaiting(st);st.ren.render(st.sc,st.cam);})();
_rcgStLoad();
}catch(_e){var n=document.getElementById('stNote');if(n)n.textContent='3D preview needs WebGL \u2014 reference panel still works.';_rcgStLoad(true);}}
function rcgStudioTogSpin(){var st=window._rwSt;if(!st)return;st.spinPaused=!st.spinPaused;
var b=document.getElementById('stPauseBtn');if(b){b.textContent=st.spinPaused?'\u25b6\ufe0f':'\u23f8\ufe0f';b.title=st.spinPaused?'Resume auto-rotation':'Pause auto-rotation';b.classList.toggle('active',st.spinPaused);}}
function rcgStudioTogPan(){var st=window._rwSt;if(!st)return;st.panMode=!st.panMode;
var b=document.getElementById('stPanBtn');if(b)b.classList.toggle('active',st.panMode);
var cv=document.getElementById('stCv');if(cv)cv.style.cursor=st.panMode?'move':'';}
function rcgStudioTogTop(){var st=window._rwSt;if(!st)return;st.topDown=!st.topDown;
if(st.setBasis)st.setBasis();if(st.applyCam)st.applyCam();
var b=document.getElementById('stTopBtn');if(b){b.classList.toggle('active',st.topDown);b.title=st.topDown?'Back to 3D view':'Top-down view';}}
function rcgStudioResetView(){var st=window._rwSt;if(!st)return;
if(st.panOff)st.panOff.set(0,0,0);st.zoom=1;
st.topDown=false;if(st.setBasis)st.setBasis();var tb=document.getElementById('stTopBtn');if(tb){tb.classList.remove('active');tb.title='Top-down view';}
if(st.cam){st.cam.zoom=1;st.cam.updateProjectionMatrix();if(st.applyCam)st.applyCam();}
if(st.g)st.g.rotation.y=0;
st.spinPaused=false;var pb=document.getElementById('stPauseBtn');if(pb){pb.textContent='\u23f8\ufe0f';pb.title='Pause auto-rotation';pb.classList.remove('active');}}
var _RCG_ST_LONG=3.6,_RCG_ST_PAD=0.94;
function _rcgStMeasure(g,eye){
var T=window.THREE,bb=_d3solidBB(g,T),c=bb.getCenter(new T.Vector3()),s=bb.getSize(new T.Vector3()),y0=isFinite(bb.min.y)?bb.min.y:0;
var f={g:g,s0:g.scale.clone(),p0:g.position.clone(),eye:eye,c:c,y0:y0,long:Math.max(s.x,s.y,s.z)||1,r:0.5*Math.sqrt(s.x*s.x+s.z*s.z)||1,up:0,
sz:(g.userData&&g.userData.stySize)||1};
var V=new T.Vector3(),M=new T.Matrix4(),q=[0,0];
function at(o,m,x,y,z){V.set(x,y,z).applyMatrix4(m);var r=Math.sqrt((V.x-c.x)*(V.x-c.x)+(V.z-c.z)*(V.z-c.z)),u=(V.y-y0)*eye.c+r*eye.s;if(r>o[0])o[0]=r;if(u>o[1])o[1]=u;}
function box(o,m,b){for(var i=0;i<8;i++)at(o,m,i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z);}
g.traverse(function(o){
var ge=o.geometry,P=ge&&ge.attributes&&ge.attributes.position,i,h;
if(!o.isMesh||!P||!P.count||o.isSkinnedMesh||(o.userData&&o.userData.puff))return;
if(!ge.boundingBox)ge.computeBoundingBox();
if(o.isInstancedMesh){for(i=0;i<o.count;i++){o.getMatrixAt(i,M);M.premultiply(o.matrixWorld);box(q,M,ge.boundingBox);}return;}
h=[0,0];box(h,o.matrixWorld,ge.boundingBox);if(h[0]<=Math.max(f.r,q[0])&&h[1]<=q[1])return;
for(i=0;i<P.count;i++)at(q,o.matrixWorld,P.getX(i),P.getY(i),P.getZ(i));});
f.r=Math.max(f.r,q[0]);f.up=q[1]||f.long;
return f;}
function _rcgStFitK(f,right,top,over){
var room=Math.min(_RCG_ST_PAD*right/f.r,over?0.98*top/f.r:(_RCG_ST_PAD*top+f.eye.y*f.eye.c)/f.up);
return Math.min(_RCG_ST_LONG*f.sz/f.long,room*Math.min(1,f.sz));}
function _rcgStFit(st){
var f=st&&st.fit,c=st&&st.cam;if(!f||!c)return false;
var k=_rcgStFitK(f,c.right,c.top,!!st.topDown);if(!(k>0)||!isFinite(k))return false;
f.g.scale.copy(f.s0).multiplyScalar(k);f.g.position.set((f.p0.x-f.c.x)*k,(f.p0.y-f.y0)*k,(f.p0.z-f.c.z)*k);
return true;}
function _rcgStWaitFor(g){
var n=null;if(g)g.traverse(function(o){var u=o.userData;if(u&&u.bldGlb&&!u.glbReady){u.glbAsk=1;n='buildings/'+u.bldGlb;}});
return n;}
function _rcgStGone(st){return !!(st.wait&&_D3._bldGlbDead&&_D3._bldGlbDead[st.wait]);}
function _rcgStWaitBadge(st){var mb=document.getElementById('stMesh');if(!mb)return;
mb.textContent=_rcgStGone(st)?'model could not be downloaded':'loading model\u2026';mb.className='st-badge warn';}
function _rcgStWaiting(st){
var e=(typeof _D3GLB!=='undefined')?_D3GLB[st.wait]:null;
if(e&&e.state==='ok'&&e.scene){st.wait=null;_rcgStLoad();return;}
if(!st.waitGone&&_rcgStGone(st)){st.waitGone=true;_rcgStWaitBadge(st);}}
function _rcgStNotYet(st){
if(!st.wait)return false;var n=document.getElementById('stNote');
if(n){n.textContent=_rcgStGone(st)?'This building\u2019s model could not be downloaded, so there is nothing to edit yet. Refresh the app to try again.':'This building\u2019s model is still downloading. Try again when it is here.';
setTimeout(function(){n.textContent='';},5200);}
return true;}
function _rcgStNoB(v,d){
if(!v||d>4)return;
if(v.isObject3D){v.traverse(function(c){c.userData=c.userData||{};c.userData._noB=1;});return;}
if(Array.isArray(v)){for(var i=0;i<v.length;i++)_rcgStNoB(v[i],d+1);return;}
if(typeof v==='object'){for(var k in v){if(Object.prototype.hasOwnProperty.call(v,k))_rcgStNoB(v[k],d+1);}}}
function _rcgStAnim(st,dt,now){
if(st&&st.g&&typeof _d3glbMixTree==='function')_d3glbMixTree(st.g,dt);
var A=st&&st.anim;if(!A||!(dt>0))return;var i;
if(A.spin3d)for(i=0;i<A.spin3d.length;i++){var _sk=A.spin3d[i];_sk.grp.rotation[_sk.ax]+=dt*_sk.sp;}
if(A.movers)for(i=0;i<A.movers.length;i++){var _mv=A.movers[i];_mv.d=(_mv.d+dt*_mv.sp)%_mv.total;var _dd=_mv.d,_lo=0,_hi=_mv.cum.length-1;while(_lo<_hi-1){var _md=(_lo+_hi)>>1;if(_mv.cum[_md]<=_dd)_lo=_md;else _hi=_md;}var _pa=_mv.poly[_lo],_pb=_mv.poly[(_lo+1)%_mv.poly.length],_sl=_mv.cum[_lo+1]-_mv.cum[_lo],_ff=_sl>0?(_dd-_mv.cum[_lo])/_sl:0;_mv.grp.position.set(_pa.x+(_pb.x-_pa.x)*_ff,_mv.y+(_mv.bob?Math.sin(_mv.d*(_mv.bobk||6))*_mv.bob:0),_pa.y+(_pb.y-_pa.y)*_ff);if(!_mv.noRot)_mv.grp.rotation.y=Math.atan2(-(_pb.y-_pa.y),(_pb.x-_pa.x));if(_mv.bob&&_mv.wings){_mv.wings.rotation.y=Math.sin(_mv.d*22)*0.7;}if(_mv.load){var _lv8=_mv.d>_mv.total*0.5;for(var _li8=0;_li8<_mv.load.length;_li8++)_mv.load[_li8].visible=_lv8;}}
if(A.walkers){var _wt=now*0.001;for(i=0;i<A.walkers.length;i++){var _wk=A.walkers[i],_sw;if(_wk.path){_wk.d=(_wk.d||0)+_wk.sp*dt*1.6*(_wk.dir||1);if(_wk.d>=_wk.len){_wk.d=_wk.len;_wk.dir=-1;}else if(_wk.d<=0){_wk.d=0;_wk.dir=1;}var _pp=_d3pathAt(_wk.path,_wk.cum,_wk.d);_wk.obj.position.set(_pp.x,_wk.y0+Math.abs(Math.sin(_wt*7+(_wk.ph||0)))*_wk.bob,_pp.z);_wk.obj.rotation.y=_pp.head+(((_wk.dir||1)<0)?Math.PI:0);_sw=Math.sin(_wt*5+(_wk.ph||0))*(_wk.swing||0);}else if(_wk.graze){ if(_wk.px==null){_wk.px=_wk.cx;_wk.pz=_wk.cz;_wk.gmode=1;_wk.gt=2+Math.random()*7;_wk.gx=_wk.cx;_wk.gz=_wk.cz;}_wk.gt-=dt;if(_wk.gmode===1){_sw=0;if(_wk.gt<=0){_wk.gmode=0;var _ga=Math.random()*6.2832,_gr=_wk.r*(0.28+Math.random()*0.5);_wk.gx=_wk.cx+Math.cos(_ga)*_gr;_wk.gz=_wk.cz+Math.sin(_ga)*_gr;_wk.gt=5+Math.random()*6;if(_wk.stbl&&(_D3.dusk||(typeof _da!=='undefined'&&_da&&_da.biome===10))){_wk.gx=_wk.stbl[0]+(Math.random()-0.5)*_wk.stbl[2];_wk.gz=_wk.stbl[1]+(Math.random()-0.5)*_wk.stbl[3];_wk.gt=7+Math.random()*6;}else if(_wk.rb){for(var _rj=0;_rj<8;_rj++){if(_wk.gx<_wk.rb[0])_wk.gx=_wk.rb[0];else if(_wk.gx>_wk.rb[1])_wk.gx=_wk.rb[1];if(_wk.gz<_wk.rb[2])_wk.gz=_wk.rb[2];else if(_wk.gz>_wk.rb[3])_wk.gz=_wk.rb[3];if(!(_wk.nogo&&_d3NoGoHit(_wk.nogo,_wk.gx,_wk.gz)))break;var _rja=Math.random()*6.2832,_rjr=_wk.r*(0.4+Math.random());_wk.gx=_wk.cx+Math.cos(_rja)*_rjr;_wk.gz=_wk.cz+Math.sin(_rja)*_rjr;}}}}else{var _dx=_wk.gx-_wk.px,_dz=_wk.gz-_wk.pz,_dd=Math.hypot(_dx,_dz);if(_dd<0.03||_wk.gt<=0){_wk.gmode=1;_wk.gt=9+Math.random()*11;_sw=0; }else{var _mv=Math.min(_wk.sp*dt*(_wk.stbl&&(_D3.dusk||(typeof _da!=='undefined'&&_da&&_da.biome===10))?1.25:0.45),_dd);_wk.px+=(_dx/_dd)*_mv;_wk.pz+=(_dz/_dd)*_mv;_wk.obj.rotation.y=Math.atan2(-_dz,_dx);_sw=Math.sin(_wt*6+_wk.ph)*(_wk.swing||0);}}if(_wk.nogo){var _po=_d3PushOut(_wk.nogo,_wk.px,_wk.pz);if(_po){_wk.px=_po[0];_wk.pz=_po[1];}}_wk.obj.position.set(_wk.px,_wk.y0+(_wk.gmode===0?Math.abs(Math.sin(_wt*7+_wk.ph))*_wk.bob:0),_wk.pz);}else{var _wa=_wt*_wk.sp+_wk.ph;_wk.obj.position.set(_wk.cx+Math.cos(_wa)*_wk.r,_wk.y0+Math.abs(Math.sin(_wa*7))*_wk.bob,_wk.cz+Math.sin(_wa)*_wk.r);_wk.obj.rotation.y=Math.atan2(-Math.cos(_wa),-Math.sin(_wa));_sw=Math.sin(_wt*5+_wk.ph)*(_wk.swing||0);}if(_wk.legL){_wk.legL.rotation.z=_sw;_wk.legR.rotation.z=-_sw;if(_wk.armL){_wk.armL.rotation.z=-_sw;_wk.armR.rotation.z=_sw;}}else if(_wk.legFL){_wk.legFL.rotation.z=_sw;_wk.legBR.rotation.z=_sw;_wk.legFR.rotation.z=-_sw;_wk.legBL.rotation.z=-_sw;}}}
if(A.flags){var _ft=now*0.001;for(i=0;i<A.flags.length;i++){var _fg=A.flags[i];_fg.grp.rotation.y=Math.sin(_ft*2.3+_fg.phase)*0.42;_fg.grp.rotation.z=Math.sin(_ft*3.3+_fg.phase*1.3)*0.14;}}
if(A.smoke3d)for(i=0;i<A.smoke3d.length;i++){var _em=A.smoke3d[i];_em.t-=dt;if(_em.t<=0){_em.t=0.3+Math.random()*0.28;var _pk=_em.puffs[_em.idx];_em.idx=(_em.idx+1)%_em.puffs.length;_pk.life=1;_pk.sp.position.set(_em.x+(Math.random()-0.5)*_em.fw*0.05,_em.y,_em.z+(Math.random()-0.5)*_em.fw*0.05);}for(var _pj=0;_pj<_em.puffs.length;_pj++){var _pf=_em.puffs[_pj];if(_pf.life>0){_pf.life-=dt*0.3;var _sc=_em.fw*(0.22+(1-_pf.life)*0.78);_pf.sp.scale.set(_sc,_sc,1);_pf.sp.position.y+=dt*_em.fw*0.32;_pf.sp.position.x+=dt*_em.fw*0.05;_pf.sp.material.opacity=Math.max(0,_pf.life*0.96);}else{_pf.sp.material.opacity=0;}}}
if(A.pulse3d){var _pt9=performance.now()*0.004;for(i=0;i<A.pulse3d.length;i++){var _pe9=A.pulse3d[i],_pf9=Math.floor(_pt9+(_pe9.ph||0))%2===0;for(var _pm9=0;_pm9<_pe9.m.length;_pm9++){try{_pe9.m[_pm9].material.emissiveIntensity=((_pm9%2===0)===_pf9)?2.6:0.08;}catch(_px9){}}}}
if(A.puffs3d){var _kt=now*0.001;for(i=0;i<A.puffs3d.length;i++){var _ke=A.puffs3d[i],_kn=_ke.ms.length;for(var _kj=0;_kj<_kn;_kj++){var _kp=((_kt*_ke.sp+_kj/_kn)%1),_km=_ke.ms[_kj];_km.position.set(_ke.bx+Math.sin(_kp*6.2+_kj)*_ke.drift,_ke.by+_kp*_ke.rise,_ke.bz+Math.cos(_kp*5+_kj)*_ke.drift*0.6);_km.scale.setScalar(0.4+_kp*1.7);if(_km.material)_km.material.opacity=Math.max(0,(1-_kp)*0.72);}}}
if(A.angler){for(i=0;i<A.angler.length;i++)_rcgAngler(A.angler[i],now*0.001);}
if(A.parkRides&&A.parkRides.length&&typeof _d3parkRidesStep==='function'){var _sv9=_D3.parkRides;_D3.parkRides=A.parkRides;try{_d3parkRidesStep(dt);}catch(_pr9){}_D3.parkRides=_sv9;}}
function _rcgStLoad(noGl){var st=window._rwSt;if(!st||st.dead)return;
var editing=!!st.edit;
var t=st.list[st.idx];
var _nm=editing?((st.edit.mode==='style')?(t.label+(st.edit.dirty?' *':'')):((st.edit.spec.name||'Custom building')+(st.edit.dirty?' *':''))):t.label;
document.getElementById('stName').textContent=_nm;
var eb=document.getElementById('stEditBtn');if(eb)eb.textContent=editing?'\u2715 Close editor':'\u270f\ufe0f Edit';
try{var _sr=document.getElementById('rcgStudio');if(_sr)_sr.classList.toggle('st-editing',editing);}catch(_ee){}
if(!st.sc&&!noGl){_rcgStRefShow();return;}
try{
var who=editing?(st.edit.key||'new'):t.key,keepRot=(st.g&&st.shown===who)?st.g.rotation.y:0;
if(st.holder&&st.sc){try{st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_d){}st.sc.remove(st.holder);st.holder=null;st.g=null;}
var g=null,_rm9=_d3regMark();st.anim=null;st.fit=null;
if(editing&&st.edit.mode==='style'){
window._rwLiveLayout=(st.edit.style&&st.edit.style.layout)||null;
try{g=_rwRealModel(st.edit.key,1.4);
if(g){_rwApplyStyle(g,st.edit.style,1.4);_rwGrounds(g,st.edit.key,1.4);if(typeof _d3tkDressAsked==='function')_d3tkDressAsked(g);}}catch(_bs){g=null;}
window._rwLiveLayout=null;}
else if(editing){try{g=_rwBuildCustom(st.edit.spec,1.4);_rwGrounds(g,'cust:preview',1.4);}catch(_be){g=null;}}
else{try{g=_d3sig(t.key,1.4);}catch(_se){g=null;}}
st.anim=_d3regTake(_rm9);if(!g)st.anim=null;
else ['spin3d','movers','walkers','flags','pulse3d','parkRides','puffs3d','angler'].forEach(function(_ak9){(st.anim[_ak9]||[]).forEach(function(_en9){_rcgStNoB(_en9,0);});});
var n=0,tris=0;if(g)g.traverse(function(o){if(o.isMesh){var inst=(o.isInstancedMesh&&o.count)?o.count:1;n+=inst;var ge=o.geometry;if(ge){var tc=ge.index?ge.index.count/3:(ge.attributes&&ge.attributes.position?ge.attributes.position.count/3:0);tris+=tc*inst;}}});
var mb=document.getElementById('stMesh');
if(st.sun){var _heavy=n>40000;st.sun.castShadow=!_heavy;}
function _fmtTri(t){return t>=1e6?(t/1e6).toFixed(t>=1e7?0:1)+'M':t>=1e3?Math.round(t/1e3)+'K':(''+t);}
st.wait=noGl?null:_rcgStWaitFor(g);st.waitGone=_rcgStGone(st);
if(st.wait)_rcgStWaitBadge(st);
else if(g&&(n>=12||editing)){mb.textContent=_fmtTri(tris)+' tris \u00b7 '+n.toLocaleString()+' parts';mb.className='st-badge';}
else{mb.textContent='facade-built type \u2014 full form appears on the map';mb.className='st-badge warn';}
if(g)try{_d3batchStatic(g);}catch(_bb8){}
if(g&&st.sc&&!noGl){var T=window.THREE,holder=new T.Group();
st.fit=_rcgStMeasure(g,st.eye);_rcgStFit(st);
holder.add(g);holder.rotation.y=keepRot;st.sc.add(holder);st.holder=holder;st.g=holder;st.shown=who;}
}catch(_le){}
_rcgStRefShow();}
function _rcgStRefShow(){var st=window._rwSt;if(!st)return;var key=st.list[st.idx].key,src=null;
try{src=_rwRefGet(key);}catch(_e){}
var _mbtn=document.getElementById('stMatchBtn');if(_mbtn)_mbtn.style.display=src?'':'none';
var side=document.getElementById('stSide'),ov=document.getElementById('stRefO');
if(st.mode==='side'){ov.className='st-refimg';side.className='st-side on';
side.innerHTML=src?'<img src="'+src+'" alt="">'
:_rwRefEmptyHtml(window._rwRefState,
'<span class="none">No reference image yet.<br>\ud83d\udcce Upload one below to compare.</span>');}
else{side.className='st-side';ov.src=src||'';ov.className=src?'st-refimg overlay':'st-refimg';}}
function _rcgStPalette(key,n){var m=_d3regMark();try{var g=_rwRealModel(key,1.4);return g?_rwExtractPalette(g,n):[];}finally{_d3regCut(m);}}
function rcgStudioMatchRef(){try{var st=window._rwSt;if(!st||_rcgStNotYet(st))return;var key=st.list[st.idx].key;
var src=null;try{src=_rwRefGet(key);}catch(_e){}
if(!src)return;
var note=document.getElementById('stNote');
if(note)note.textContent='Reading the reference\u2026';
_rwSampleImage(src,function(refPal){
try{
if(!refPal||!refPal.length){if(note)note.textContent='Could not read the image pixels in this browser \u2014 rebuild still queued for the next session.';_rwRebuildQueueAdd(key);rcgStudioFilter(true);return;}
var mpal=_rcgStPalette(key,8).map(function(p){return p.hex;});
var remap=_rwPalMap(mpal,refPal);
var sty=_rwSty(key)||{colors:{},props:[],scale:1};
sty.colors=sty.colors||{};var k2;for(k2 in remap)if(remap.hasOwnProperty(k2))sty.colors[k2]=remap[k2];
sty.detail=2;
_rwStySave(key,sty);
_rwRebuildQueueAdd(key);
if(st.edit&&st.edit.mode==='style'&&st.edit.key===key){st.edit.style=JSON.parse(JSON.stringify(sty));st.edit.orig=JSON.parse(JSON.stringify(sty));st.edit.dirty=false;rcgStudioPanel();}
rcgStudioFilter(true);_rcgStLoad();
if(note){note.textContent='Colors matched to the reference + mesh floor doubled. Full geometry rebuild is queued \u2014 hand the file back to Claude and it gets built to the pic.';setTimeout(function(){if(note)note.textContent='';},7000);}
}catch(_me){if(note)note.textContent='Match failed \u2014 nothing was changed.';}
});
}catch(_e){}}
function rcgStudioMode(){var st=window._rwSt;if(!st)return;st.mode=(st.mode==='side')?'overlay':'side';
document.getElementById('stMode').textContent=(st.mode==='side')?'\ud83d\udc41 Side-by-side':'\ud83d\udc41 Overlay';_rcgStRefShow();}
function _rcgStRegroup(){
try{var st=window._rwSt;if(!st)return;var _ck=st.list[st.idx].key;st.list=rcgStudioList();
for(var _i2=0;_i2<st.list.length;_i2++)if(st.list[_i2].key===_ck){st.idx=_i2;break;}
rcgStudioFilter(true);}catch(_e){}}
function rcgStudioRef(inp){try{var f=inp.files&&inp.files[0];if(!f)return;var st=window._rwSt;var key=st.list[st.idx].key;
_rwRefAttach(f,'rcgBldRef_'+key,'rcgBldRefClr_'+key,function(){_rcgStRefShow();_rcgStRegroup();},null);
inp.value='';}catch(_e){}}
function rcgStudioRefClear(){try{var st=window._rwSt;_rwRefDrop('rcgBldRef_'+st.list[st.idx].key);try{__LS.setItem('rcgBldRefClr_'+st.list[st.idx].key,'1');}catch(_t){}_rcgStRefShow();_rcgStRegroup();}catch(_e){}}
function rcgStudioPlace(){var st=window._rwSt;rcgStudioClose();
try{if(typeof driftLaunch==='function')driftLaunch('map');}catch(_m){}
var _n=0,_t=setInterval(function(){
var up=(typeof _da!=='undefined'&&_da&&_da.view3d)||(typeof driftLaunch!=='function');
if(!up&&++_n<120)return;
clearInterval(_t);
try{if(typeof openAnatomy==='function')openAnatomy();
setTimeout(function(){try{if(typeof driftBldPopToggle==='function')driftBldPopToggle();}catch(_p){}},700);}catch(_e){}
},250);}
var _FARM_LAYOUT_DEFAULTS={
cornField:{x:-4.35,z:-3.0},hayField:{x:4.55,z:-3.25},sunflowerField:{x:2.6,z:5.15},
pumpkinPatch:{x:-2.2,z:4.5},farmhouse:{x:-0.4,z:-4.4},
eastBarn:{x:2.75,z:0.15},spireHouse:{x:-3.35,z:0.4},stable:{x:5.0,z:1.5},swBarn:{x:-2.45,z:2.55},
redSilo:{x:1.12,z:-0.5},whiteSilo:{x:3.05,z:-0.72},coop:{x:-1.35,z:1.35},
pigPen:{x:-5.67,z:1.55},hayStack:{x:1.45,z:2.05}
};
var _FARM_PIECES=[['cornField','\ud83c\udf3d Corn field'],['hayField','\ud83c\udf3e Hay field'],['sunflowerField','\ud83c\udf3b Sunflower field'],['pumpkinPatch','\ud83c\udf83 Pumpkin patch'],
['farmhouse','\ud83c\udfe1 Farmhouse'],['eastBarn','\ud83d\udfe9 East barn'],['spireHouse','\u26ea Spire house'],['stable','\ud83d\udc0e Stable'],['swBarn','\ud83d\udd34 SW barn'],
['redSilo','\ud83d\udd34 Red silo'],['whiteSilo','\u26aa White silo'],['coop','\ud83d\udc14 Chicken coop'],['pigPen','\ud83d\udc16 Pig pen'],['hayStack','\ud83c\udf3e Hay stack']];
var _RW_PROPS=[['tree','\ud83c\udf33 Tree'],['bush','\ud83c\udf3f Bush'],['person','\ud83e\uddcd Person'],['rock','\ud83e\udea8 Rock'],['lamp','\ud83d\udca1 Lamp'],['bench','\ud83e\ude91 Bench'],['chimney','\ud83e\uddf1 Chimney'],['planter','\ud83e\udeb4 Planter'],['antenna','\ud83d\udce1 Antenna'],['ac','\u2744\ufe0f AC unit']];
function _rwPropIco(t){for(var i=0;i<_RW_PROPS.length;i++)if(_RW_PROPS[i][0]===t)return _RW_PROPS[i][1].split(' ')[0];return '\u25aa';}
function rcgStudioNew(){var st=window._rwSt;if(!st)return;if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes?'))return;
st.edit={id:null,spec:_rwCBDefault(),dirty:true};rcgStudioPanel();_rcgStLoad();}
function _rwSampleBld(key){var out={w:0.9,d:0.68,fl:2,rcol:0xc2543a,wall:0xefe9dc};try{
var T=window.THREE;var _rm9=_d3regMark();
var g=null;try{g=_d3sig(key,1.4);}catch(_se){g=null;}
_d3regCut(_rm9);
if(!g)return out;
g.updateMatrixWorld(true);
var bb=new T.Box3().setFromObject(g);if(!isFinite(bb.min.x))return out;
var H=bb.max.y-bb.min.y||0.3;
out.w=Math.max(0.5,Math.min(1.6,(bb.max.x-bb.min.x)/1.4));
out.d=Math.max(0.4,Math.min(1.4,(bb.max.z-bb.min.z)/1.4));
out.fl=Math.max(1,Math.min(6,Math.round(H/(0.3*1.4))));
var lowV={},topV={};
g.traverse(function(o){if(!o.isMesh||!o.material||!o.material.color)return;
var mb;try{mb=new T.Box3().setFromObject(o);}catch(_be){return;}if(!isFinite(mb.min.x))return;
var sz=mb.getSize(new T.Vector3());var vol=Math.max(1e-6,sz.x*sz.y*sz.z);
var cy=(mb.min.y+mb.max.y)/2,frac=(cy-bb.min.y)/H;
var hex=o.material.color.getHex();
if(frac<0.62){lowV[hex]=(lowV[hex]||0)+vol;}else{topV[hex]=(topV[hex]||0)+vol;}});
function top(obj,fb){var best=null,bv=-1;for(var k in obj)if(obj.hasOwnProperty(k)){if(obj[k]>bv){bv=obj[k];best=k;}}return best!=null?parseInt(best,10):fb;}
out.wall=top(lowV,out.wall);out.rcol=top(topV,out.rcol);
}catch(_e){}return out;}
function rcgStudioEdit(){var st=window._rwSt;if(!st)return;
if(st.edit){if(st.edit.dirty&&!confirm('Discard unsaved changes?'))return;st.edit=null;document.getElementById('stEdit').className='st-edit';_rcgStLoad();return;}
if(_rcgStNotYet(st))return;
var key=st.list[st.idx].key,label=st.list[st.idx].label,note=null;
if(/^cust:/.test(key)){
var id=key.slice(5);var sp=_rwCB(id);if(!sp)return;
st.edit={mode:'custom',key:key,id:id,spec:JSON.parse(JSON.stringify(sp)),orig:JSON.parse(JSON.stringify(sp)),dirty:false};
}else{
var pal=[];try{pal=_rcgStPalette(key,12);}catch(_r){pal=[];}
var saved=_rwSty(key);
var sty=saved?JSON.parse(JSON.stringify(saved)):{colors:{},props:[],scale:1};
if(!sty.colors)sty.colors={};if(!sty.props)sty.props=[];if(!sty.scale)sty.scale=1;
st.edit={mode:'style',key:key,id:null,style:sty,palette:pal,orig:saved?JSON.parse(JSON.stringify(saved)):null,dirty:false};
if(!saved)note='Editing '+label+' itself \u2014 recolor its real palette, add props, resize. Save applies everywhere it\u2019s used.';
}
rcgStudioPanel();_rcgStLoad();
if(note){var n0=document.getElementById('stNote');if(n0){n0.textContent=note;setTimeout(function(){if(n0)n0.textContent='';},5200);}}}
function rcgStudioPanel(){var st=window._rwSt;if(!st||!st.edit)return;
function cl(v){return _rwHex(v);}
if(st.edit.mode==='style'){
var sty=st.edit.style,pal=st.edit.palette||[];
var h2=(st.edit.key?_rwIdentityHTML(st.edit.key,true):'')+'<h4>Colors \u2014 the building\u2019s own palette</h4>';
if(!pal.length)h2+='<div style="font-size:10.5px;color:#8a8a84;padding:4px 2px">Could not read this building\u2019s materials.</div>';
for(var ci=0;ci<pal.length;ci++){var oh=pal[ci].hex;var cur=(sty.colors&&sty.colors[oh]!=null)?sty.colors[oh]:oh;
h2+='<div class="ed-row"><label style="flex:0 0 30px"><span style="display:inline-block;width:14px;height:14px;border-radius:4px;border:1px solid #0002;background:'+cl(oh)+'"></span></label>'
+'<input type="color" class="ed-swatch" data-hex="'+oh+'" value="'+cl(cur)+'">'
+'<span style="font-size:10px;color:#8a8a84">'+Math.round(pal[ci].frac*100)+'% of building'+((cur!==oh)?' \u00b7 edited':'')+'</span></div>';}
h2+='<h4>Size</h4><div class="ed-row"><label>Scale</label><input type="range" id="edScale" min="0.6" max="1.6" step="0.02" value="'+(sty.scale||1)+'"></div>';
if(st.edit.key==='farmstead'){
var lay=sty.layout||{};
h2+='<h4>Layout — drag the numbers to reorganize the farm</h4><div style="font-size:10.5px;color:#8a8a84;padding:0 2px 4px">Each piece’s X / Z position in the farm’s own units (± nudges 0.2). Buildings also have a rotation ↻ in degrees (± nudges 15°).</div>';
var _ROT={farmhouse:1,eastBarn:1,spireHouse:1,stable:1,swBarn:1,coop:1};
for(var lpi=0;lpi<_FARM_PIECES.length;lpi++){var lk=_FARM_PIECES[lpi][0],ll=_FARM_PIECES[lpi][1];
var lv=lay[lk]||_FARM_LAYOUT_DEFAULTS[lk];
h2+='<div class="ed-row ed-layout" data-piece="'+lk+'"><label style="flex:0 0 104px">'+ll+'</label>'
+'<button type="button" class="st-btn ed-lnudge" onclick="rcgStudioLayoutNudge(this)" data-piece="'+lk+'" data-ax="x" data-d="-0.2" style="flex:0 0 22px;padding:2px 0">−</button>'
+'<input type="number" step="0.1" class="ed-lx" data-piece="'+lk+'" value="'+(+lv.x.toFixed(2))+'" style="flex:0 0 52px">'
+'<button type="button" class="st-btn ed-lnudge" onclick="rcgStudioLayoutNudge(this)" data-piece="'+lk+'" data-ax="x" data-d="0.2" style="flex:0 0 22px;padding:2px 0">+</button>'
+'<button type="button" class="st-btn ed-lnudge" onclick="rcgStudioLayoutNudge(this)" data-piece="'+lk+'" data-ax="z" data-d="-0.2" style="flex:0 0 22px;padding:2px 0">−</button>'
+'<input type="number" step="0.1" class="ed-lz" data-piece="'+lk+'" value="'+(+lv.z.toFixed(2))+'" style="flex:0 0 52px">'
+'<button type="button" class="st-btn ed-lnudge" onclick="rcgStudioLayoutNudge(this)" data-piece="'+lk+'" data-ax="z" data-d="0.2" style="flex:0 0 22px;padding:2px 0">+</button>'
+(_ROT[lk]?('<button type="button" class="st-btn ed-lnudge" onclick="rcgStudioLayoutNudge(this)" data-piece="'+lk+'" data-ax="r" data-d="-15" title="rotate left 15°" style="flex:0 0 22px;padding:2px 0">↺</button><input type="number" step="5" class="ed-lr" data-piece="'+lk+'" value="'+(+(lv.r||0).toFixed(0))+'" title="rotation, degrees" style="flex:0 0 46px"><button type="button" class="st-btn ed-lnudge" onclick="rcgStudioLayoutNudge(this)" data-piece="'+lk+'" data-ax="r" data-d="15" title="rotate right 15°" style="flex:0 0 22px;padding:2px 0">↻</button>'):'')
+'</div>';}
h2+='<div class="ed-row"><button type="button" class="st-btn" onclick="rcgStudioLayoutReset()">↺ Reset all positions</button></div>';
}
h2+='<h4>Props</h4><div class="ed-row"><select id="edPT">';
for(var pi2=0;pi2<_RW_PROPS.length;pi2++)h2+='<option value="'+_RW_PROPS[pi2][0]+'">'+_RW_PROPS[pi2][1]+'</option>';
h2+='</select><button type="button" class="st-btn" onclick="rcgStudioPropAdd()">\u2795 Add</button></div>'
+'<div id="edProps"></div>'
+'<div class="ed-actions">'
+'<button type="button" class="st-btn primary" onclick="rcgStudioSaveBld(false)">\ud83d\udcbe Save</button>'
+'<button type="button" class="st-btn" onclick="rcgStudioRevert()">\u21ba Revert</button>'
+'<button type="button" class="st-btn" id="edDelB" style="color:#b5722a"></button>'
+'</div>';
var ep2=document.getElementById('stEdit');ep2.innerHTML=h2;ep2.className='st-edit on';
ep2.oninput=rcgStudioInput;ep2.onchange=rcgStudioInput;
var delB2=document.getElementById('edDelB');
delB2.textContent='\u21ba Restore original';delB2.onclick=rcgStudioDelBld;
delB2.style.display=(_rwSty(st.edit.key)||_rwOv(st.edit.key))?'':'none';
var side2=document.getElementById('stSide');if(side2)side2.className='st-side';st.mode='overlay';var mb2=document.getElementById('stMode');if(mb2)mb2.textContent='\ud83d\udc41 Overlay';
rcgStudioProps();return;
}
var sp=st.edit.spec;
var wn=sp.win||{},dr=sp.door||{};
var h=''
+(st.edit.key?_rwIdentityHTML(st.edit.key,false):'')
+'<h4>Building</h4>'
+'<div class="ed-row"><label>Name</label><input type="text" id="edName" value="'+String(sp.name||'').replace(/"/g,'&quot;')+'"></div>'
+'<div class="ed-row"><label>Width</label><input type="range" id="edW" min="0.5" max="1.6" step="0.02" value="'+(sp.w||0.9)+'"></div>'
+'<div class="ed-row"><label>Depth</label><input type="range" id="edD" min="0.4" max="1.4" step="0.02" value="'+(sp.d||0.68)+'"></div>'
+'<div class="ed-row"><label>Floors</label><input type="number" id="edFl" min="1" max="6" value="'+(sp.fl||2)+'"><label style="flex:0 0 52px;text-align:right">Floor h</label><input type="range" id="edFh" min="0.2" max="0.45" step="0.01" value="'+(sp.fh||0.3)+'"></div>'
+'<div class="ed-row"><label>Walls</label><input type="color" id="edWall" value="'+cl(sp.wall)+'"><label style="flex:0 0 40px;text-align:right">Trim</label><input type="color" id="edTrim" value="'+cl(sp.trim)+'"></div>'
+'<h4>Roof</h4>'
+'<div class="ed-row"><label>Type</label><select id="edRT"><option value="gable"'+(sp.rtype==='gable'?' selected':'')+'>Gable</option><option value="hip"'+(sp.rtype==='hip'?' selected':'')+'>Hip</option><option value="pyramid"'+(sp.rtype==='pyramid'?' selected':'')+'>Pyramid</option><option value="flat"'+(sp.rtype==='flat'?' selected':'')+'>Flat</option></select>'
+'<input type="color" id="edRC" value="'+cl(sp.rcol)+'"><label style="flex:0 0 44px;text-align:right">Height</label><input type="range" id="edRH" min="0.08" max="0.4" step="0.01" value="'+(sp.rh||0.2)+'" style="width:70px"></div>'
+'<h4>Windows</h4>'
+'<div class="ed-row"><label>Frame</label><input type="color" id="edFrame" value="'+cl(sp.frame)+'"><label style="flex:0 0 40px;text-align:right">Glass</label><input type="color" id="edGlass" value="'+cl(sp.glass)+'"><label style="flex:0 0 26px;text-align:right">Lit</label><input type="checkbox" id="edLit"'+(sp.lit?' checked':'')+'></div>';
var FN={f:'Front',b:'Back',l:'Left',r:'Right'};
for(var fk in FN){var w2=wn[fk]||{r:0,c:0};
h+='<div class="ed-win"><span>'+FN[fk]+'</span><span>rows <input type="number" id="edWr_'+fk+'" min="0" max="6" value="'+(w2.r||0)+'"></span><span>cols <input type="number" id="edWc_'+fk+'" min="0" max="6" value="'+(w2.c||0)+'"></span></div>';}
h+='<h4>Door</h4>'
+'<div class="ed-row"><label>Door</label><input type="checkbox" id="edDon"'+(dr.on?' checked':'')+'><select id="edDf"><option value="f"'+(dr.face==='f'?' selected':'')+'>Front</option><option value="b"'+(dr.face==='b'?' selected':'')+'>Back</option><option value="l"'+(dr.face==='l'?' selected':'')+'>Left</option><option value="r"'+(dr.face==='r'?' selected':'')+'>Right</option></select>'
+'<input type="color" id="edDc" value="'+cl(dr.col!=null?dr.col:0x6b4b2f)+'"><label style="flex:0 0 40px;text-align:right">Steps</label><input type="checkbox" id="edDs"'+(dr.steps?' checked':'')+'></div>'
+'<div class="ed-row"><label>Position</label><input type="range" id="edDp" min="-1" max="1" step="0.05" value="'+(dr.pos||0)+'"></div>'
+'<h4>Plot</h4>'
+'<div class="ed-row"><label>Ground</label><select id="edPlot"><option value="grass"'+(sp.plot==='grass'?' selected':'')+'>Grass</option><option value="sand"'+(sp.plot==='sand'?' selected':'')+'>Sand</option><option value="stone"'+(sp.plot==='stone'?' selected':'')+'>Stone</option></select></div>'
+'<h4>Props</h4>'
+'<div class="ed-row"><select id="edPT">';
for(var pi=0;pi<_RW_PROPS.length;pi++)h+='<option value="'+_RW_PROPS[pi][0]+'">'+_RW_PROPS[pi][1]+'</option>';
h+='</select><button type="button" class="st-btn" onclick="rcgStudioPropAdd()">\u2795 Add</button></div>'
+'<div id="edProps"></div>'
+'<div class="ed-actions">'
+'<button type="button" class="st-btn primary" onclick="rcgStudioSaveBld(false)">\ud83d\udcbe Save</button>'
+'<button type="button" class="st-btn" onclick="rcgStudioSaveBld(true)">Save copy</button>'
+'<button type="button" class="st-btn" onclick="rcgStudioRevert()">\u21ba Revert</button>'
+'<button type="button" class="st-btn" id="edDelB" style="color:#b5722a"></button>'
+'</div>';
var ep=document.getElementById('stEdit');ep.innerHTML=h;ep.className='st-edit on';
ep.oninput=rcgStudioInput;ep.onchange=rcgStudioInput;
var delB=document.getElementById('edDelB');
if(st.edit.mode==='override'){delB.textContent='\u21ba Restore original';delB.onclick=rcgStudioDelBld;delB.style.display=_rwOv(st.edit.key)?'':'none';}
else{delB.textContent='\ud83d\uddd1 Delete';delB.onclick=rcgStudioDelBld;delB.style.display=st.edit.id?'':'none';}
var side=document.getElementById('stSide');if(side)side.className='st-side';st.mode='overlay';var mb=document.getElementById('stMode');if(mb)mb.textContent='\ud83d\udc41 Overlay';
rcgStudioProps();}
function _rwQCountSync(){try{var n=_rwRebuildQueue().length;var el=document.getElementById('stQCount');if(!el)return;
if(n>0){el.textContent='\ud83d\udd27 '+n+' queued';el.style.display='';}else{el.style.display='none';}}catch(_e){}}
function rcgStudioFilterQueue(){var st=window._rwSt;if(!st)return;st._qOnly=!st._qOnly;
var q=document.getElementById('stQ');if(q)q.value='';rcgStudioFilter();}
function _rwEdProps(){var st=window._rwSt;if(!st||!st.edit)return null;
if(st.edit.mode==='style'){st.edit.style.props=st.edit.style.props||[];return st.edit.style.props;}
st.edit.spec.props=st.edit.spec.props||[];return st.edit.spec.props;}
function rcgStudioProps(){var st=window._rwSt;if(!st||!st.edit)return;var P=_rwEdProps()||[];var h='';
for(var i=0;i<P.length;i++){var p=P[i];
h+='<div class="ed-prop" data-i="'+i+'"><span class="pi">'+_rwPropIco(p.t)+'</span>'
+'X <input type="range" class="p-x" min="-1" max="1" step="0.05" value="'+(p.x||0)+'">'
+'Z <input type="range" class="p-z" min="-1" max="1" step="0.05" value="'+(p.z||0)+'">'
+'S <input type="range" class="p-s" min="0.5" max="2.2" step="0.1" value="'+(p.s||1)+'">'
+'<button type="button" class="px2" onclick="rcgStudioPropDel('+i+')">\u2715</button></div>';}
document.getElementById('edProps').innerHTML=h||'<div style="font-size:10.5px;color:#8a8a84;padding:4px 2px">No props yet \u2014 add trees, people, lamps\u2026</div>';}
function rcgStudioPropAdd(){var st=window._rwSt;if(!st||!st.edit)return;var t=document.getElementById('edPT').value;
_rwEdProps().push({t:t,x:(Math.random()*1.4-0.7),z:(Math.random()*1.4-0.7),s:1});
st.edit.dirty=true;rcgStudioProps();_rcgStSched();}
function rcgStudioPropDel(i){var st=window._rwSt;if(!st||!st.edit)return;_rwEdProps().splice(i,1);st.edit.dirty=true;rcgStudioProps();_rcgStSched();}
function rcgStudioLayoutNudge(btn){var pk=btn.getAttribute('data-piece'),ax=btn.getAttribute('data-ax'),d=parseFloat(btn.getAttribute('data-d'));
var row=btn.closest?btn.closest('.ed-layout'):null;if(!row){var rows=document.querySelectorAll('.ed-layout');for(var i=0;i<rows.length;i++)if(rows[i].getAttribute('data-piece')===pk){row=rows[i];break;}}
if(!row)return;var el=row.querySelector(ax==='x'?'.ed-lx':(ax==='z'?'.ed-lz':'.ed-lr'));if(!el)return;
el.value=(+((parseFloat(el.value)||0)+d).toFixed(ax==='r'?0:2));
rcgStudioInput();}
function rcgStudioLayoutReset(){var st=window._rwSt;if(!st||!st.edit||st.edit.mode!=='style')return;
if(!confirm('Reset every farm piece to its original position?'))return;
st.edit.style.layout={};st.edit.dirty=true;rcgStudioPanel();_rcgStLoad();}
function rcgStudioInput(e){var st=window._rwSt;if(!st||!st.edit)return;
if(st.edit.mode==='style'){var sty=st.edit.style;
var sws=document.querySelectorAll('#stEdit .ed-swatch');
sty.colors=sty.colors||{};
for(var si=0;si<sws.length;si++){var oh=parseInt(sws[si].getAttribute('data-hex'),10);var nv=_rwInt(sws[si].value);
if(nv===oh)delete sty.colors[oh];else sty.colors[oh]=nv;}
var sc2=document.getElementById('edScale');if(sc2)sty.scale=parseFloat(sc2.value)||1;
var rows2=document.querySelectorAll('#edProps .ed-prop');var PP=_rwEdProps();
for(var ri=0;ri<rows2.length;ri++){var ii2=parseInt(rows2[ri].getAttribute('data-i'),10);var p2=PP[ii2];if(!p2)continue;
p2.x=parseFloat(rows2[ri].querySelector('.p-x').value);p2.z=parseFloat(rows2[ri].querySelector('.p-z').value);p2.s=parseFloat(rows2[ri].querySelector('.p-s').value);}
var lrows=document.querySelectorAll('#stEdit .ed-layout');
if(lrows.length){sty.layout=sty.layout||{};
for(var lri=0;lri<lrows.length;lri++){var lpk=lrows[lri].getAttribute('data-piece');
var lxEl=lrows[lri].querySelector('.ed-lx'),lzEl=lrows[lri].querySelector('.ed-lz'),lrEl=lrows[lri].querySelector('.ed-lr');
var lxv=parseFloat(lxEl.value),lzv=parseFloat(lzEl.value),lrv=lrEl?(parseFloat(lrEl.value)||0):0;
if(!isFinite(lxv)||!isFinite(lzv))continue;
var ld=_FARM_LAYOUT_DEFAULTS[lpk];
if(Math.abs(lxv-ld.x)<1e-6&&Math.abs(lzv-ld.z)<1e-6&&Math.abs(lrv)<1e-6)delete sty.layout[lpk];
else{var _lo={x:lxv,z:lzv};if(Math.abs(lrv)>1e-6)_lo.r=lrv;sty.layout[lpk]=_lo;}}}
st.edit.dirty=true;_rcgStSched();return;}
var sp=st.edit.spec;
function V(id){var el=document.getElementById(id);return el?el.value:null;}
function N(id,d){var v=parseFloat(V(id));return isFinite(v)?v:d;}
function C(id,d){var el=document.getElementById(id);return el?_rwInt(el.value):d;}
function B(id){var el=document.getElementById(id);return !!(el&&el.checked);}
sp.name=V('edName')||sp.name;sp.w=N('edW',sp.w);sp.d=N('edD',sp.d);sp.fl=Math.round(N('edFl',sp.fl));sp.fh=N('edFh',sp.fh);
sp.wall=C('edWall',sp.wall);sp.trim=C('edTrim',sp.trim);
sp.rtype=V('edRT')||sp.rtype;sp.rcol=C('edRC',sp.rcol);sp.rh=N('edRH',sp.rh);
sp.frame=C('edFrame',sp.frame);sp.glass=C('edGlass',sp.glass);sp.lit=B('edLit')?1:0;
sp.win={f:{r:Math.round(N('edWr_f',0)),c:Math.round(N('edWc_f',0))},b:{r:Math.round(N('edWr_b',0)),c:Math.round(N('edWc_b',0))},l:{r:Math.round(N('edWr_l',0)),c:Math.round(N('edWc_l',0))},r:{r:Math.round(N('edWr_r',0)),c:Math.round(N('edWc_r',0))}};
sp.door={on:B('edDon')?1:0,face:V('edDf')||'f',pos:N('edDp',0),col:C('edDc',0x6b4b2f),steps:B('edDs')?1:0};
sp.plot=V('edPlot')||sp.plot;
var rows=document.querySelectorAll('#edProps .ed-prop');
for(var i=0;i<rows.length;i++){var ii=parseInt(rows[i].getAttribute('data-i'),10);var p=sp.props[ii];if(!p)continue;
p.x=parseFloat(rows[i].querySelector('.p-x').value);p.z=parseFloat(rows[i].querySelector('.p-z').value);p.s=parseFloat(rows[i].querySelector('.p-s').value);}
st.edit.dirty=true;_rcgStSched();}
var _rwEdT=0;function _rcgStSched(){if(_rwEdT)clearTimeout(_rwEdT);_rwEdT=setTimeout(function(){_rwEdT=0;_rcgStLoad();},130);}
function rcgStudioSaveBld(asCopy){var st=window._rwSt;if(!st||!st.edit)return;
if(st.edit.mode==='style'){
_rwStySave(st.edit.key,st.edit.style);
st.edit.orig=JSON.parse(JSON.stringify(st.edit.style));st.edit.dirty=false;
rcgStudioPanel();rcgStudioFilter(true);_rcgStLoad();
var n3=document.getElementById('stNote');if(n3){n3.textContent='Saved \u2014 '+(st.list[st.idx].label)+' now looks like this everywhere it\u2019s used. Open maps update on rebuild/reload.';setTimeout(function(){if(n3)n3.textContent='';},5200);}
return;
}
var sp=st.edit.spec;
if(!sp.name||!sp.name.trim()){alert('Give the building a name first.');return;}
if(!asCopy&&st.edit.mode==='override'){
_rwOvSave(st.edit.key,sp);st.edit.orig=JSON.parse(JSON.stringify(sp));st.edit.dirty=false;
rcgStudioFilter(true);_rcgStLoad();
var n1=document.getElementById('stNote');if(n1){n1.textContent='Saved \u2014 '+(st.list[st.idx].label)+' is edited everywhere it\u2019s placed. Open maps pick it up on next rebuild/reload.';setTimeout(function(){if(n1)n1.textContent='';},5200);}
return;
}
var id=(!asCopy&&st.edit.id)?st.edit.id:('cb_'+Date.now().toString(36));
_rwCBSave(id,sp);_rwCBRegister(id);
st.edit.mode='custom';st.edit.id=id;st.edit.key='cust:'+id;st.edit.orig=JSON.parse(JSON.stringify(sp));st.edit.dirty=false;
st.list=rcgStudioList();
for(var i=0;i<st.list.length;i++)if(st.list[i].key==='cust:'+id){st.idx=i;break;}
rcgStudioFilter(true);_rcgStLoad();
var n=document.getElementById('stNote');if(n){n.textContent=asCopy?'Saved as a new building in the palette.':'Saved \u2014 available in the Drift 101 building palette.';setTimeout(function(){if(n)n.textContent='';},3500);}}
function rcgStudioRevert(){var st=window._rwSt;if(!st||!st.edit)return;
if(st.edit.mode==='style'){
st.edit.style=st.edit.orig?JSON.parse(JSON.stringify(st.edit.orig)):{colors:{},props:[],scale:1};
st.edit.dirty=false;rcgStudioPanel();_rcgStLoad();return;}
if(st.edit.orig){st.edit.spec=JSON.parse(JSON.stringify(st.edit.orig));st.edit.dirty=false;}
else{var samp=_rwSampleBld(st.edit.key);var d2=_rwCBDefault();d2.name=st.edit.spec.name;d2.w=samp.w;d2.d=samp.d;d2.fl=samp.fl;d2.wall=samp.wall;d2.rcol=samp.rcol;st.edit.spec=d2;st.edit.dirty=true;}
rcgStudioPanel();_rcgStLoad();}
function rcgStudioDelBld(){var st=window._rwSt;if(!st||!st.edit)return;
if(st.edit.mode==='style'){
if(!confirm('Restore '+(st.list[st.idx].label)+' to its original design? Your color, prop, and size edits will be discarded.'))return;
_rwStyDel(st.edit.key);_rwOvDel(st.edit.key);
st.edit=null;document.getElementById('stEdit').className='st-edit';
rcgStudioFilter(true);_rcgStLoad();
var n4=document.getElementById('stNote');if(n4){n4.textContent='Restored to the original design.';setTimeout(function(){if(n4)n4.textContent='';},3000);}
return;
}
if(st.edit.mode==='override'){
if(!confirm('Restore '+(st.list[st.idx].label)+' to its original built-in design? Your edits will be discarded.'))return;
_rwOvDel(st.edit.key);
st.edit=null;document.getElementById('stEdit').className='st-edit';
rcgStudioFilter(true);_rcgStLoad();
var n2=document.getElementById('stNote');if(n2){n2.textContent='Restored to the original design.';setTimeout(function(){if(n2)n2.textContent='';},3000);}
return;
}
if(!st.edit.id)return;
if(!confirm('Delete "'+(st.edit.spec.name||'building')+'" permanently? Placed copies on maps will lose their model.'))return;
var id=st.edit.id;_rwCBDel(id);_rwCBUnregister(id);
st.edit=null;document.getElementById('stEdit').className='st-edit';
st.list=rcgStudioList();st.idx=Math.min(st.idx,st.list.length-1);
rcgStudioFilter(true);_rcgStLoad();}
function _rwCBAll(){try{return JSON.parse(__LS.getItem('rcgCustomBlds')||'{}');}catch(_e){return{};}}
function _rwCB(id){var s=_rwCBAll()[id];return (s&&!s.deleted)?s:null;}
function _rwCBSave(id,spec){var a=_rwCBAll();a[id]=spec;try{__LS.setItem('rcgCustomBlds',JSON.stringify(a));}catch(_e){}}
function _rwCBDel(id){var a=_rwCBAll();if(!a.hasOwnProperty(id))return;a[id]={deleted:1};try{__LS.setItem('rcgCustomBlds',JSON.stringify(a));}catch(_e){}}
function _rwCBGhost(id){return {key:'deleted:'+id,label:'(Deleted building)',deleted:1};}
function _rwCBDefault(){return{name:'My Building',w:0.9,d:0.68,fl:2,fh:0.3,wall:0xefe9dc,trim:0x2b2f33,rtype:'gable',rcol:0xc2543a,rh:0.2,frame:0x2b2f33,glass:0x2b3540,lit:1,
win:{f:{r:2,c:3},b:{r:2,c:2},l:{r:1,c:2},r:{r:1,c:2}},
door:{on:1,face:'f',pos:0,col:0x6b4b2f,steps:1},plot:'grass',
props:[{t:'tree',x:-0.72,z:0.5,s:1},{t:'person',x:0.5,z:0.72,s:1},{t:'lamp',x:0.78,z:0.34,s:1}]};}
function _rwHex(n){return '#'+('00000'+(n>>>0).toString(16)).slice(-6);}
function _rwInt(h){return parseInt(String(h).replace('#',''),16)>>>0;}
function _rwBuildCustom(spec,fw){var T=window.THREE,G=new T.Group();
function MV(w,h,d,col,x,y,z,o){var m=new T.Mesh(new T.BoxGeometry(w,h,d),_mat(col,o||{r:0.65}));m.position.set(x,y,z);G.add(m);return m;}
function MC(rt,rb,h,sg,col,x,y,z,o){var m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,sg),_mat(col,o||{r:0.7}));m.position.set(x,y,z);G.add(m);return m;}
function MS(r,col,x,y,z,o){var m=new T.Mesh(new T.SphereGeometry(r,8,6),_mat(col,o||{r:0.8}));m.position.set(x,y,z);G.add(m);return m;}
var W=(spec.w||0.9)*fw,D=(spec.d||0.68)*fw,FL=Math.max(1,Math.min(6,spec.fl||2)),FH=(spec.fh||0.3)*fw,H=FL*FH;
var wall=spec.wall!=null?spec.wall:0xefe9dc,trim=spec.trim!=null?spec.trim:0x2b2f33,frameC=spec.frame!=null?spec.frame:0x2b2f33,glassC=spec.glass!=null?spec.glass:0x2b3540;
var lit=!!spec.lit,warm=0xffb45e;
var PW=Math.max(W*1.5,fw*1.05),PD=Math.max(D*1.6,fw*0.95);
var PT={grass:[0x2e3136,0x8fbf7e],sand:[0x3a3d42,0xe8d7b4],stone:[0x55585e,0xc4c8cc]}[spec.plot||'grass']||[0x2e3136,0x8fbf7e];
MV(PW,fw*0.05,PD,PT[0],0,fw*0.025,0,{r:0.85});
MV(PW*0.985,fw*0.026,PD*0.985,PT[1],0,fw*0.062,0,{r:0.92});
var Y0=fw*0.075;
MV(W*1.08,fw*0.024,D*1.08,0xb9b4a8,0,Y0+fw*0.012,0,{r:0.8});
var BY=Y0+fw*0.024;
MV(W,H,D,wall,0,BY+H/2,0,{r:0.55});
var fl2;for(fl2=1;fl2<FL;fl2++){var by2=BY+fl2*FH;
MV(W+0.004,fw*0.012,fw*0.012,_dkc(wall),0,by2,D/2,{r:0.6});MV(W+0.004,fw*0.012,fw*0.012,_dkc(wall),0,by2,-D/2,{r:0.6});
MV(fw*0.012,fw*0.012,D+0.004,_dkc(wall),W/2,by2,0,{r:0.6});MV(fw*0.012,fw*0.012,D+0.004,_dkc(wall),-W/2,by2,0,{r:0.6});}
function _dkc(c){return ((((c>>16)&255)*0.82|0)<<16)|((((c>>8)&255)*0.82|0)<<8)|(((c&255)*0.82)|0);}
var ci;for(ci=0;ci<4;ci++){MV(fw*0.028,H+fw*0.01,fw*0.028,trim,(ci%2?1:-1)*W/2,(BY+H/2),(ci<2?1:-1)*D/2,{r:0.55});}
var FACES={f:{fx:0,fz:D/2+0.006,ax:'x',fWd:W,nz:1},b:{fx:0,fz:-D/2-0.006,ax:'x',fWd:W,nz:-1},l:{fx:-W/2-0.006,fz:0,ax:'z',fWd:D,nz:0},r:{fx:W/2+0.006,fz:0,ax:'z',fWd:D,nz:0}};
var dr=spec.door||{on:0},doorFace=dr.on?(dr.face||'f'):null;
var doorW=fw*0.105,doorX=0;
if(doorFace){var Fd=FACES[doorFace];var usableD=Fd.fWd*0.76;doorX=(dr.pos||0)*usableD*0.42;}
var fk;for(fk in FACES){if(!FACES.hasOwnProperty(fk))continue;var F=FACES[fk];var wc=(spec.win&&spec.win[fk])||{r:0,c:0};
var R=Math.max(0,Math.min(6,wc.r||0)),C=Math.max(0,Math.min(6,wc.c||0));if(!R||!C)continue;
var mgn=F.fWd*0.12,usable=F.fWd-2*mgn,st2=usable/C,ww=st2*0.6;
var vm=H*0.13,vst=(H-2*vm)/R,wh=Math.min(vst*0.62,FH*0.6);
var rr,cc;for(rr=0;rr<R;rr++)for(cc=0;cc<C;cc++){
var off=-usable/2+st2*(cc+0.5),wy=BY+vm+vst*(rr+0.5);
if(doorFace===fk&&rr===0&&Math.abs(off-doorX)<(doorW*0.5+ww*0.5))continue;
var px=(F.ax==='x')?off:F.fx,pz=(F.ax==='x')?F.fz:off;
var gm=(F.ax==='x')?MV(ww,wh,fw*0.012,glassC,px,wy,pz,{r:0.12,m:0.55,e:lit?warm:0x33505f,ei:lit?0.3:0.12}):MV(fw*0.012,wh,ww,glassC,px,wy,pz,{r:0.12,m:0.55,e:lit?warm:0x33505f,ei:lit?0.3:0.12});
if(F.ax==='x'){MV(fw*0.012,wh*1.06,fw*0.02,frameC,px-ww/2,wy,pz,{r:0.4});MV(fw*0.012,wh*1.06,fw*0.02,frameC,px+ww/2,wy,pz,{r:0.4});MV(ww*1.1,fw*0.012,fw*0.024,frameC,px,wy-wh/2,pz,{r:0.4});}
else{MV(fw*0.02,wh*1.06,fw*0.012,frameC,px,wy,pz-ww/2,{r:0.4});MV(fw*0.02,wh*1.06,fw*0.012,frameC,px,wy,pz+ww/2,{r:0.4});MV(fw*0.024,fw*0.012,ww*1.1,frameC,px,wy-wh/2,pz,{r:0.4});}
}}
if(doorFace){var F2=FACES[doorFace];var dh=Math.min(H*0.62,FH*0.9);
var dx=(F2.ax==='x')?doorX:F2.fx,dz=(F2.ax==='x')?F2.fz:doorX;
if(F2.ax==='x'){MV(doorW,dh,fw*0.016,dr.col!=null?dr.col:0x6b4b2f,dx,BY+dh/2,dz,{r:0.55});
MV(fw*0.014,dh*1.05,fw*0.024,frameC,dx-doorW/2,BY+dh/2,dz,{r:0.4});MV(fw*0.014,dh*1.05,fw*0.024,frameC,dx+doorW/2,BY+dh/2,dz,{r:0.4});MV(doorW*1.16,fw*0.014,fw*0.024,frameC,dx,BY+dh,dz,{r:0.4});
MS(fw*0.006,0xd9c07a,dx+doorW*0.3,BY+dh*0.5,dz+0.008,{m:0.6,r:0.3});}
else{MV(fw*0.016,dh,doorW,dr.col!=null?dr.col:0x6b4b2f,dx,BY+dh/2,dz,{r:0.55});
MV(fw*0.024,dh*1.05,fw*0.014,frameC,dx,BY+dh/2,dz-doorW/2,{r:0.4});MV(fw*0.024,dh*1.05,fw*0.014,frameC,dx,BY+dh/2,dz+doorW/2,{r:0.4});MV(fw*0.024,fw*0.014,doorW*1.16,frameC,dx,BY+dh,dz,{r:0.4});
MS(fw*0.006,0xd9c07a,dx+0.008*( F2.fx>0?1:-1 ),BY+dh*0.5,dz+doorW*0.3,{m:0.6,r:0.3});}
if(dr.steps){var s3,sgn;for(s3=0;s3<3;s3++){
if(F2.ax==='x'){sgn=(F2.fz>0)?1:-1;MV(doorW*(1.6-s3*0.18),fw*0.013,fw*0.05,0xcdd2d6,dx,Y0+fw*0.008+s3*fw*0.012,dz+sgn*(fw*0.035+s3*fw*0.03),{r:0.8});}
else{sgn=(F2.fx>0)?1:-1;MV(fw*0.05,fw*0.013,doorW*(1.6-s3*0.18),0xcdd2d6,dx+sgn*(fw*0.035+s3*fw*0.03),Y0+fw*0.008+s3*fw*0.012,dz,{r:0.8});}
}}}
var RY=BY+H,ov=fw*0.06,rh=(spec.rh||0.2)*fw,rcol=spec.rcol!=null?spec.rcol:0xc2543a;
if(spec.rtype==='flat'){MV(W+ov,fw*0.026,D+ov,rcol,0,RY+fw*0.013,0,{r:0.6});
MV(W+ov,fw*0.03,fw*0.03,_dkc(rcol),0,RY+fw*0.04,(D+ov)/2,{r:0.6});MV(W+ov,fw*0.03,fw*0.03,_dkc(rcol),0,RY+fw*0.04,-(D+ov)/2,{r:0.6});
MV(fw*0.03,fw*0.03,D+ov,_dkc(rcol),(W+ov)/2,RY+fw*0.04,0,{r:0.6});MV(fw*0.03,fw*0.03,D+ov,_dkc(rcol),-(W+ov)/2,RY+fw*0.04,0,{r:0.6});}
else if(spec.rtype==='pyramid'){var pm=new T.Mesh(new T.ConeGeometry(Math.max(W,D)*0.74+ov*0.5,rh*1.4,4),_mat(rcol,{r:0.6}));pm.position.set(0,RY+rh*0.7,0);pm.rotation.y=Math.PI/4;G.add(pm);MS(fw*0.02,_dkc(rcol),0,RY+rh*1.4+fw*0.015,0,{r:0.5});}
else{var rows=9,q;for(q=0;q<rows;q++){var t2=1-q/rows;
var rw2=(spec.rtype==='gable')?(W+ov):((W+ov)*t2+fw*0.05);
var rd2=(D+ov)*t2+fw*0.05;
MV(rw2,rh/rows+0.002,rd2,(q%2)?rcol:_dkc(rcol),0,RY+q*(rh/rows),0,{r:0.6});}
MV((spec.rtype==='gable')?(W+ov):W*0.42,fw*0.02,fw*0.045,_dkc(rcol),0,RY+rh,0,{r:0.55});}
var pi,PR2=spec.props||[];
for(pi=0;pi<PR2.length;pi++){var pp=PR2[pi];if(!pp||!pp.t)continue;
var px2=(pp.x||0)*PW*0.46,pz2=(pp.z||0)*PD*0.46,ps=(pp.s||1);
_rwPropG(G,pp.t,px2,Y0,pz2,ps,fw,pi);}
return G;
}
function _rwPropG(G2,t,x,y0,z,sc,fw2,seedI,pH){var T=window.THREE;
function MV(w,h,d,col,px,py,pz,o){var m=new T.Mesh(new T.BoxGeometry(w,h,d),_mat(col,o||{r:0.65}));m.position.set(px,py,pz);G2.add(m);return m;}
function MC(rt,rb,h,sg,col,px,py,pz,o){var m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,sg),_mat(col,o||{r:0.7}));m.position.set(px,py,pz);G2.add(m);return m;}
function MS(r,col,px,py,pz,o){var m=new T.Mesh(new T.SphereGeometry(r,8,6),_mat(col,o||{r:0.8}));m.position.set(px,py,pz);G2.add(m);return m;}
var seed=(seedI*2654435761)>>>0;function R2(){seed=(seed*1103515245+12345)&2147483647;return seed/2147483647;}
if(t==='tree'){var th=fw2*0.1*sc;MC(fw2*0.012*sc,fw2*0.016*sc,th,7,0x7a5a3a,x,y0+th/2,z,{r:0.85});var q2;for(q2=0;q2<8;q2++){var qa=R2()*6.283,qr=R2()*fw2*0.04*sc;MS(fw2*(0.028+R2()*0.018)*sc,[0x5a8e60,0x6da072,0x4f7f47][q2%3],x+Math.cos(qa)*qr,y0+th+fw2*(0.01+R2()*0.045)*sc,z+Math.sin(qa)*qr,{r:0.9});}}
else if(t==='bush'){var b2;for(b2=0;b2<4;b2++)MS(fw2*(0.02+R2()*0.012)*sc,[0x5a8e60,0x6da072][b2%2],x+(R2()-0.5)*fw2*0.05*sc,y0+fw2*0.02*sc,z+(R2()-0.5)*fw2*0.05*sc,{r:0.9});}
else if(t==='rock'){var rk=new T.Mesh(new T.IcosahedronGeometry(fw2*0.035*sc,1),_mat(0xb8b0a4,{r:0.9,flat:true}));rk.position.set(x,y0+fw2*0.02*sc,z);rk.rotation.set(R2()*3,R2()*3,R2()*3);G2.add(rk);}
else if(t==='lamp'){MC(fw2*0.006,fw2*0.007,fw2*0.14*sc,6,0x2b2f33,x,y0+fw2*0.07*sc,z,{r:0.5});MS(fw2*0.016*sc,0xffd98c,x,y0+fw2*0.15*sc,z,{e:0xffc86a,ei:0.95,r:0.5});}
else if(t==='bench'){MV(fw2*0.1*sc,fw2*0.012,fw2*0.036*sc,0x8a6f4d,x,y0+fw2*0.03*sc,z,{r:0.7});MV(fw2*0.1*sc,fw2*0.036*sc,fw2*0.01,0x8a6f4d,x,y0+fw2*0.055*sc,z-fw2*0.016*sc,{r:0.7});MV(fw2*0.012,fw2*0.03*sc,fw2*0.03*sc,0x6b5844,x-fw2*0.04*sc,y0+fw2*0.015*sc,z,{r:0.7});MV(fw2*0.012,fw2*0.03*sc,fw2*0.03*sc,0x6b5844,x+fw2*0.04*sc,y0+fw2*0.015*sc,z,{r:0.7});}
else if(t==='chimney'){MV(fw2*0.05*sc,fw2*0.1*sc,fw2*0.05*sc,0x8a5a44,x,y0+fw2*0.05*sc,z,{r:0.75});MV(fw2*0.062*sc,fw2*0.014,fw2*0.062*sc,0x6b4636,x,y0+fw2*0.105*sc,z,{r:0.75});}
else if(t==='planter'){MV(fw2*0.07*sc,fw2*0.03*sc,fw2*0.045*sc,0x9a8f7c,x,y0+fw2*0.016*sc,z,{r:0.7});var l3;for(l3=0;l3<4;l3++)MS(fw2*0.013*sc,0x5a8e60,x+(R2()-0.5)*fw2*0.04*sc,y0+fw2*0.04*sc,z+(R2()-0.5)*fw2*0.025*sc,{r:0.9});}
else if(t==='antenna'){MC(fw2*0.003,fw2*0.003,fw2*0.12*sc,5,0x55585e,x,y0+fw2*0.06*sc,z,{r:0.5});MV(fw2*0.04*sc,fw2*0.003,fw2*0.003,0x55585e,x,y0+fw2*0.1*sc,z,{r:0.5});MS(fw2*0.006,0xd0342b,x,y0+fw2*0.122*sc,z,{e:0xb01a12,ei:0.6});}
else if(t==='ac'){MV(fw2*0.055*sc,fw2*0.035*sc,fw2*0.05*sc,0xb9b4a8,x,y0+fw2*0.02*sc,z,{r:0.6});MV(fw2*0.045*sc,fw2*0.004,fw2*0.04*sc,0x8f897d,x,y0+fw2*0.04*sc,z,{r:0.6});}
else if(t==='person'){var pg=null;try{if(typeof _d3person==='function'){pg=_d3person([0xd0342b,0x2f6fb0,0x37ae46,0xf2c235][seedI%4],{});if(pg&&pg.grp)pg=pg.grp; if(!pg||typeof pg.traverse!=='function')pg=null;}}catch(_pe){pg=null;}
var ok=false;
if(pg){try{var bb2=new T.Box3().setFromObject(pg);var hgt=Math.max(0.001,bb2.max.y-bb2.min.y);var k2=(((pH>0)?pH:fw2*0.14)*sc)/hgt;pg.scale.setScalar(k2);pg.position.set(x,y0-bb2.min.y*k2,z);pg.rotation.y=R2()*6.283;G2.add(pg);ok=true;}catch(_pb){ok=false;}}
if(!ok){MV(fw2*0.016*sc,fw2*0.05*sc,fw2*0.012*sc,[0xd0342b,0x2f6fb0][seedI%2],x,y0+fw2*0.05*sc,z,{r:0.7});MS(fw2*0.013*sc,0xe8b894,x,y0+fw2*0.09*sc,z,{r:0.8});}}
}
function _rwCBRegister(id){try{if(typeof BLD_TYPES==='undefined')return;var raw=_rwCBAll()[id];if(!raw)return;var key='cust:'+id,i,t;
for(i=0;i<BLD_TYPES.length;i++){t=BLD_TYPES[i];if(t&&(t.key===key||t.key==='deleted:'+id||t.miss===key))break;}
t=BLD_TYPES[i];
if(raw.deleted){if(!t||t.miss)BLD_TYPES[i]=_rwCBGhost(id);return;}
if(t&&t.key===key){t.label=raw.name||'Custom';return;}
BLD_TYPES[i]={key:key,label:raw.name||'Custom building',custom:1};
var g=document.getElementById('bldPopGrid');if(g)g._initStyle='';
}catch(_e){}}
function _rwCBUnregister(id){try{if(typeof BLD_TYPES==='undefined')return;var key='cust:'+id,i;
for(i=BLD_TYPES.length-1;i>=0;i--)if(BLD_TYPES[i]&&BLD_TYPES[i].key===key)BLD_TYPES[i]=_rwCBGhost(id);
var g=document.getElementById('bldPopGrid');if(g)g._initStyle='';}catch(_e){}}
setTimeout(function(){try{var a=_rwCBAll(),k;for(k in a)if(a.hasOwnProperty(k))_rwCBRegister(k);}catch(_e){}},250);
function _rwCLAll(){try{return JSON.parse(__LS.getItem('rcgCustomCarLiveries')||'{}');}catch(_e){return{};}}
function _rwCL(id){var s=_rwCLAll()[id];return (s&&!s.deleted)?s:null;}
function _rwCLSave(id,spec){var a=_rwCLAll();a[id]=spec;try{__LS.setItem('rcgCustomCarLiveries',JSON.stringify(a));}catch(_e){}
try{var ix=_rwCLIdx(id);if(ix>=0){var th=_d3thumbRenderer&&_d3thumbRenderer();if(th&&th.cache)delete th.cache['__car'+ix];}}catch(_t){}}
function _rwCLDel(id){var a=_rwCLAll();if(!a.hasOwnProperty(id))return;a[id]={deleted:1};try{__LS.setItem('rcgCustomCarLiveries',JSON.stringify(a));}catch(_e){}}
function _rwCLGhost(id){return {name:'(deleted)',custom:1,clId:null,delId:id,build:function(){return D3_CARS[0].build();}};}
function _rwCLDefault(baseIdx){var bi=(baseIdx>=0&&baseIdx<_D3_BASE_CARS)?baseIdx:0;
return {name:(D3_CARS[bi]&&D3_CARS[bi].name?D3_CARS[bi].name+' Livery':'My Livery'),baseIdx:bi,colors:{},
number:{on:0,text:'00',bg:0xffffff,fg:0x111111},stripe:{on:0,color:0xffffff}};}
var _rwCarNumTexCache={};
function _rwCarNumTex(numSpec){try{var T=window.THREE;
var key=String(numSpec.text||'00')+'|'+numSpec.bg+'|'+numSpec.fg;
if(_rwCarNumTexCache[key])return _rwCarNumTexCache[key];
var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d');if(!x)return null;
x.fillStyle=_rwHex(numSpec.bg!=null?numSpec.bg:0xffffff);x.beginPath();x.arc(64,64,58,0,Math.PI*2);x.fill();
x.lineWidth=7;x.strokeStyle='rgba(0,0,0,0.28)';x.stroke();
x.fillStyle=_rwHex(numSpec.fg!=null?numSpec.fg:0x111111);x.font='800 60px system-ui,-apple-system,sans-serif';
x.textAlign='center';x.textBaseline='middle';x.fillText(String(numSpec.text||'00').slice(0,3),64,68);
var t=new T.CanvasTexture(c);t.needsUpdate=true;_rwCarNumTexCache[key]=t;return t;
}catch(_e){return null;}}
function _rwBuildCarLivery(spec){var T=window.THREE;spec=spec||{};
var bi=(spec.baseIdx>=0&&spec.baseIdx<_D3_BASE_CARS)?spec.baseIdx:0;
var base=D3_CARS[bi];if(!base)return null;
var g=null;try{g=base.build();}catch(_be){g=null;}
if(!g)return null;
try{
if(spec.colors){var map={},k;for(k in spec.colors)if(spec.colors.hasOwnProperty(k))map[parseInt(k,10)]=spec.colors[k];
g.traverse(function(o){if(!o.isMesh||!o.material||!o.material.color)return;
var h=o.material.color.getHex();if(map[h]!=null&&map[h]!==h)o.material.color.setHex(map[h]);});}
g.updateMatrixWorld(true);
var wheels=g.userData.wheels||[];
var wx=[],wy=[],wz=[],T2=window.THREE;
wheels.forEach(function(w){var p=w.getWorldPosition(new T2.Vector3());wx.push(p.x);wy.push(p.y);wz.push(p.z);});
if(wx.length){
var cx=(Math.min.apply(null,wx)+Math.max.apply(null,wx))/2;
var cz=(Math.min.apply(null,wz)+Math.max.apply(null,wz))/2;
var wheelY=wy.reduce(function(a,b){return a+b;},0)/wy.length;
var wheelbase=Math.max(0.2,Math.max.apply(null,wx)-Math.min.apply(null,wx));
var trackW=Math.max(0.2,Math.max.apply(null,wz)-Math.min.apply(null,wz));
var bodyHalfW=trackW*0.43;
if(spec.number&&spec.number.on){
var tex=_rwCarNumTex(spec.number);
if(tex){var pm=new T2.MeshBasicMaterial({map:tex,transparent:true,side:T2.DoubleSide,depthTest:false});
[1,-1].forEach(function(s){var pl=new T2.Mesh(new T2.PlaneGeometry(wheelbase*0.16,wheelbase*0.16),pm);
pl.position.set(cx-wheelbase*0.02,wheelY+wheelbase*0.09,cz+s*(bodyHalfW+0.004));pl.rotation.y=(s>0?Math.PI/2:-Math.PI/2);
pl.renderOrder=5;g.add(pl);});}}
if(spec.stripe&&spec.stripe.on){
var sm=_mat(spec.stripe.color!=null?spec.stripe.color:0xffffff,{r:0.32,m:0.08});
var stp=new T2.Mesh(new T2.BoxGeometry(wheelbase*0.72,0.005,trackW*0.3),sm);
stp.position.set(cx,wheelY+wheelbase*0.3,cz);g.add(stp);}
}
}catch(_le){}
return g;}
function _rwCLIdx(id){for(var i=0;i<D3_CARS.length;i++)if(D3_CARS[i]&&D3_CARS[i].clId===id)return i;return -1;}
function _rwCLRegister(id){try{var raw=_rwCLAll()[id];if(!raw)return -1;
var ix=_rwCLIdx(id),gi;
if(raw.deleted){
for(gi=0;gi<D3_CARS.length;gi++)if(D3_CARS[gi]&&D3_CARS[gi].delId===id)return gi;
if(ix>=0){D3_CARS[ix]=_rwCLGhost(id);return ix;}
D3_CARS.push(_rwCLGhost(id));return D3_CARS.length-1;}
var spec=raw;
var entry={name:spec.name||'Custom Livery',custom:1,clId:id,build:function(){return _rwBuildCarLivery(_rwCL(id));}};
if(ix>=0)D3_CARS[ix]=entry;else{D3_CARS.push(entry);ix=D3_CARS.length-1;}
try{var th=_d3thumbRenderer&&_d3thumbRenderer();if(th&&th.cache)delete th.cache['__car'+ix];}catch(_t){}
if(typeof driftCarRowsRefresh==='function'){try{driftCarRowsRefresh();}catch(_pr){}}
return ix;
}catch(_e){return -1;}}
function _rwCLUnregister(id){try{var ix=_rwCLIdx(id);if(ix<0)return;
D3_CARS[ix]=_rwCLGhost(id);
if(typeof driftCarRowsRefresh==='function'){try{driftCarRowsRefresh();}catch(_pr){}}
}catch(_e){}}
function _rwCarRefName(ix){var k=(typeof _d3carKey==='function')?_d3carKey(ix):null;
if(!k){var c=D3_CARS[ix];k=c&&c.name;}
return k?('car:'+k):null;}
function _rwCarRefKey(item){if(!item)return null;
if(item.kind==='base')return _rwCarRefName(item.idx);
var sp=_rwCL(item.id);return sp?_rwCarRefName(sp.baseIdx):null;}
var _rwCarRefMig=0;
function _rwCarRefMigrate(){try{
if(__LS.getItem('rcgCarRefKeyV')==='2')return;
var i,k2,ov;
for(i=0;i<_D3_BASE_CARS;i++){
k2=_rwCarRefName(i);if(!k2)continue;
try{ov=_rwRefRead('rcgCarRef_car'+i);
if(ov&&!_rwRefRead('rcgCarRef_'+k2)){
if(_rwRefWrite('rcgCarRef_'+k2,ov)&&_rwRefRead('rcgCarRef_'+k2))_rwRefDrop('rcgCarRef_car'+i);}
}catch(_q){}
try{if(__LS.getItem('rcgCarRefClr_car'+i)==='1'&&__LS.getItem('rcgCarRefClr_'+k2)==null){
__LS.setItem('rcgCarRefClr_'+k2,'1');__LS.removeItem('rcgCarRefClr_car'+i);}
}catch(_q2){}
}
try{__LS.setItem('rcgCarRefKeyV','2');}catch(_q3){}
}catch(_e){}}
function _rwCarRefGet(k){if(!k)return null;
if(!_rwCarRefMig){_rwCarRefMig=1;_rwCarRefMigrate();}
try{if(__LS.getItem('rcgCarRefClr_'+k)==='1')return null;}catch(_t){}
try{var v=_rwRefRead('rcgCarRef_'+k);if(v)return v;}catch(_e){}
try{if(!window._rwCarRefBank)_rwCarRefBankLoad();
return (window._rwCarRefBank&&window._rwCarRefBank[k])||null;}catch(_b){return null;}}
window._rwCarRefState='idle';
window._rwCarRefBankLoad=function(){
if(window._rwCarRefP)return window._rwCarRefP;
var el=document.getElementById('rcgCarRefs');
if(el){try{window._rwCarRefBank=JSON.parse(el.textContent||'{}');}catch(_p){window._rwCarRefBank={};}
window._rwCarRefState='ok';window._rwCarRefP=Promise.resolve(window._rwCarRefBank);return window._rwCarRefP;}
window._rwCarRefState='loading';
window._rwCarRefP=fetch(((typeof window!=='undefined'&&window.__RCG_ASSETS)||'')+'carrefs.json?v='+'1c4c9b866e').then(function(r){
if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
.then(function(j){window._rwCarRefBank=j||{};window._rwCarRefState='ok';return window._rwCarRefBank;})
.catch(function(_f){window._rwCarRefBank={};window._rwCarRefState='error';return window._rwCarRefBank;});
return window._rwCarRefP;};
function carStudioRef(inp){try{var f=inp.files&&inp.files[0];if(!f)return;var st=window._rwCSt;if(!st)return;
var k=_rwCarRefKey(st.list[st.idx]);if(!k)return;
_rwRefAttach(f,'rcgCarRef_'+k,'rcgCarRefClr_'+k,_rcsRefShow,'csNote');
inp.value='';}catch(_e){}}
function carStudioRefClear(){try{var st=window._rwCSt;if(!st)return;var k=_rwCarRefKey(st.list[st.idx]);if(!k)return;
_rwRefDrop('rcgCarRef_'+k);try{__LS.setItem('rcgCarRefClr_'+k,'1');}catch(_t){}_rcsRefShow();}catch(_e){}}
function _rcsRefShow(){var st=window._rwCSt;if(!st)return;var side=document.getElementById('csSide');if(!side)return;
var src=_rwCarRefGet(_rwCarRefKey(st.list[st.idx]));
side.innerHTML=src?'<img src="'+src+'" alt="">'
:_rwRefEmptyHtml(window._rwCarRefState,
'<span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span>');}
function _rcsSizeUI(){var st=window._rwCSt;if(!st)return;
var t=st.list[st.idx],wrap=document.getElementById('csSizeWrap');
var sl=document.getElementById('csSize'),vv=document.getElementById('csSizeV');
if(!wrap||!sl||!vv)return;
var base=(t&&t.kind==='base'&&!st.edit);
wrap.style.display=base?'':'none';
if(!base)return;
var v=_d3carScale(t.idx);sl.value=v;
vv.innerHTML=v.toFixed(2)+'&times;'+(_d3carScaleIsCustom(t.idx)?' <s>edited</s>':'');}
function carStudioSize(v){var st=window._rwCSt;if(!st)return;var t=st.list[st.idx];
if(!t||t.kind!=='base')return;
_d3carScaleSet(t.idx,parseFloat(v));_rcsSizeUI();
if(st.cmp)_rcsCompareBuild();
try{if(_da&&_da.view3d&&typeof _d3build==='function')_d3build();}catch(_rb){}}
function carStudioSizeReset(){var st=window._rwCSt;if(!st)return;var t=st.list[st.idx];
if(!t||t.kind!=='base')return;
_d3carScaleSet(t.idx,null);_rcsSizeUI();
if(st.cmp)_rcsCompareBuild();
try{if(_da&&_da.view3d&&typeof _d3build==='function')_d3build();}catch(_rb){}}
function carStudioCompare(){var st=window._rwCSt;if(!st)return;
st.cmp=!st.cmp;
var b=document.getElementById('csCmpBtn');if(b){b.textContent=st.cmp?'✕ Close compare':'📏 Compare sizes';b.classList.toggle('on',!!st.cmp);}
var lab=document.getElementById('csCmpLabels');
if(!st.cmp){if(lab&&lab.parentNode)lab.parentNode.removeChild(lab);
var sd=document.getElementById('csSide');if(sd&&sd.dataset.wasOn){sd.className=sd.dataset.wasOn;delete sd.dataset.wasOn;}
st.cmpZoom=1;st.cam.zoom=1;st.cam.updateProjectionMatrix();
var cvz=document.getElementById('csCv');if(cvz&&st.cam){var Wz=cvz.clientWidth||700,Hz=cvz.clientHeight||480,az=Wz/Hz;
st.cam.position.set(1.15,0.85,1.15);st.cam.lookAt(0,0.08,0);
st.cam.left=-st.VS*az;st.cam.right=st.VS*az;st.cam.top=st.VS;st.cam.bottom=-st.VS;st.cam.updateProjectionMatrix();}
_rcsLoad();return;}
_rcsCompareBuild();}
function _rcsCompareBuild(){var st=window._rwCSt;if(!st||st.dead||!st.sc)return;try{
var T=window.THREE;
if(st.holder){try{st.holder.traverse(function(o){
var gg=o.geometry;if(gg&&gg.dispose&&!(gg.userData&&gg.userData._shared))gg.dispose();});}catch(_d){}
st.sc.remove(st.holder);st.holder=null;st.g=null;}
var items=[],i;
for(i=0;i<st.list.length;i++){var t=st.list[i];if(t.kind==='base')items.push(t);}
var built=[],tot=0;
var _rm9=_d3regMark();
for(i=0;i<items.length;i++){
var L=_d3carScale(items[i].idx),g=null;
try{g=D3_CARS[items[i].idx].build();}catch(_e){g=null;}
if(!g)continue;
g.scale.multiplyScalar(L);
var bb=_d3solidBB(g,T),sz=bb.getSize(new T.Vector3()),ctr=bb.getCenter(new T.Vector3());
g.position.x-=ctr.x;g.position.z-=ctr.z;g.position.y-=bb.min.y;
built.push({g:g,w:sz.x,d:sz.z,h:sz.y,label:items[i].label,mult:L});tot+=sz.x;
}
_d3regCut(_rm9);
if(!built.length)return;
var ROWS=Math.max(1,Math.min(5,Math.round(Math.sqrt(built.length/1.6)))),GAPX=0.10;
var PER=Math.floor(built.length/ROWS),XTRA=built.length%ROWS,rows=[],r2=0,c2,rw,rn;
for(rn=0;rn<ROWS&&r2<built.length;rn++){
var slice=built.slice(r2,r2+PER+(rn<XTRA?1:0));r2+=slice.length;rw=0;
for(c2=0;c2<slice.length;c2++)rw+=slice[c2].w+GAPX;
rows.push({items:slice,w:rw-GAPX});
}
var holder=new T.Group(),z=0,maxW=0,placed=[],zTop=null,zBot=0;
for(var r=0;r<rows.length;r++){
var row=rows[r],rd=0,rh=0,x=-row.w/2;
if(row.w>maxW)maxW=row.w;
for(i=0;i<row.items.length;i++){var it=row.items[i];
var wrapG=new T.Group();wrapG.add(it.g);
wrapG.position.set(x+it.w/2,0,z);
holder.add(wrapG);
placed.push({x:wrapG.position.x,z:z,w:it.w,label:it.label,mult:it.mult});
x+=it.w+GAPX;if(it.d>rd)rd=it.d;if(it.h>rh)rh=it.h;
}
if(zTop===null)zTop=z-rd*0.5-0.28;
var zl=z+rd*0.5+0.16;
for(i=0;i<row.items.length;i++)placed[placed.length-row.items.length+i].zLab=zl;
zBot=zl+0.30;
z+=rd*0.5+rh*1.15+0.58;
}
if(zTop===null)zTop=0;
var zc=(zTop+zBot)/2,depth=Math.max(0.6,zBot-zTop);
holder.children.forEach(function(c){c.position.z-=zc;});
for(i=0;i<placed.length;i++){placed[i].z-=zc;placed[i].zLab=(placed[i].zLab||placed[i].z)-zc;}
try{var gm=new T.Mesh(new T.BoxGeometry(maxW+GAPX*2,0.012,depth+0.24),_mat(0x8fae7a,{r:0.95}));
gm.position.set(0,-0.006,0);holder.add(gm);}catch(_gm){}
st.sc.add(holder);st.holder=holder;st.g=null;
st.cmpPlaced=placed;st.cmpW=maxW;st.cmpD=depth;
var sd=document.getElementById('csSide');
if(sd){if(sd.dataset.wasOn==null)sd.dataset.wasOn=sd.className;sd.className='st-side';}
var mb=document.getElementById('csMesh');if(mb)mb.textContent=built.length+' cars';
_rcsCompareFit();
}catch(_e){}}
var _RW_TURN_PAD=0.10;
function _rwTurnPts(sz,cam){
var T=window.THREE,R=0.5*Math.sqrt(sz.x*sz.x+sz.z*sz.z),pts=[],i,v;
cam.updateMatrixWorld(true);
for(i=0;i<32;i++){
v=new T.Vector3(R*Math.cos(i*Math.PI/8),i<16?0:sz.y,R*Math.sin(i*Math.PI/8)).applyMatrix4(cam.matrixWorldInverse);
pts.push({x:v.x,y:v.y});}
return pts;}
function _rwTurnFit(st,asp){
if(!st||st.cmp||!st.cam||!st.turn)return false;
var el=st.ren&&st.ren.domElement;
if(!asp)asp=(el&&el.clientHeight>0)?el.clientWidth/el.clientHeight:0;
var f=_d3fitOrtho(_rwTurnPts(st.turn,st.cam),asp,_RW_TURN_PAD);
if(!f)return false;
st.cam.left=f.left;st.cam.right=f.right;st.cam.top=f.top;st.cam.bottom=f.bottom;st.cam.updateProjectionMatrix();
return true;}
function _rcsCompareFit(){var st=window._rwCSt;if(!st||!st.cam||!st.cmpW)return;
var cv=document.getElementById('csCv');if(!cv)return;
var W=cv.clientWidth||700,H=cv.clientHeight||480,asp=W/H,T=window.THREE;
var span=Math.max(st.cmpW,0.5);
var dist=Math.max(span,st.cmpD*2);
st.cam.position.set(0,dist*0.75,dist*0.83);st.cam.lookAt(0,0,0);
st.cam.updateMatrixWorld(true);
var f=null;
try{
var bb=_d3solidBB(st.holder,T),pts=[],i,j,k;
for(i=0;i<2;i++)for(j=0;j<2;j++)for(k=0;k<2;k++){
var v=new T.Vector3(i?bb.max.x:bb.min.x,j?bb.max.y:bb.min.y,k?bb.max.z:bb.min.z);
v.applyMatrix4(st.cam.matrixWorldInverse);pts.push({x:v.x,y:v.y});}
f=_d3fitOrtho(pts,asp,0.06);
}catch(_ff){}
if(f){st.cam.left=f.left;st.cam.right=f.right;st.cam.top=f.top;st.cam.bottom=f.bottom;}
else{var halfW=Math.max(span*0.56,(st.cmpD*0.5)*asp),halfH=halfW/asp;
st.cam.left=-halfW;st.cam.right=halfW;st.cam.top=halfH;st.cam.bottom=-halfH;}
st.cam.zoom=st.cmpZoom||1;st.cam.updateProjectionMatrix();
_rcsCompareLabels();}
function _rcsCompareLabels(){var st=window._rwCSt;if(!st||!st.cmp||!st.cmpPlaced)return;
var cv=document.getElementById('csCv');if(!cv||!cv.parentNode)return;
var lab=document.getElementById('csCmpLabels');
if(!lab){lab=document.createElement('div');lab.id='csCmpLabels';lab.className='vs-cmp-labels';cv.parentNode.appendChild(lab);}
st.cam.updateMatrixWorld(true);
if(st.holder)st.holder.updateMatrixWorld(true);
var T=window.THREE,W=cv.clientWidth||700,H=cv.clientHeight||480,h='',v=new T.Vector3();
for(var i=0;i<st.cmpPlaced.length;i++){var p=st.cmpPlaced[i];
v.set(p.x,0,(p.zLab!=null?p.zLab:p.z));
if(st.holder)v.applyMatrix4(st.holder.matrixWorld);
v.project(st.cam);
var px=(v.x*0.5+0.5)*W,py=(-v.y*0.5+0.5)*H;
if(px<-60||px>W+60||py<-40||py>H+40)continue;
h+='<span style="left:'+px.toFixed(1)+'px;top:'+py.toFixed(1)+'px">'+escapeHtml(p.label)+'<i>'+p.mult.toFixed(2)+'&times;</i></span>';}
lab.innerHTML=h;}
var _rcsRenameAt=-1;
function carStudioRenameStart(i){var st=window._rwCSt;if(!st)return;
_rcsDelArm=null;_rcsRenameAt=i;_rcsRender();
try{var el=document.getElementById('csRenIn');if(el){el.focus();el.select();}}catch(_e){}}
function carStudioRenameKey(e,i){
if(e.key==='Enter'){e.preventDefault();carStudioRenameCommit(i);}
else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();carStudioRenameCancel();}}
function carStudioRenameCancel(){_rcsRenameAt=-1;_rcsRender();}
function carStudioRenameCommit(i){var st=window._rwCSt;if(!st||_rcsRenameAt!==i)return;
var el=document.getElementById('csRenIn'),v=el?el.value:null;
_rcsRenameAt=-1;
var t=st.list[i];
if(t&&t.kind==='base'&&v!=null){
try{_d3carRename(t.idx,v);}catch(_e){}
try{st.list=carStudioList();}catch(_e2){}
}
_rcsRender();
try{var ne=document.getElementById('csName');if(ne&&st.list[st.idx])ne.textContent=st.list[st.idx].label;}catch(_e3){}
try{if(typeof driftCarRowsRefresh==='function')driftCarRowsRefresh();}catch(_e4){}
try{if(st.cmp)_rcsCompareBuild();}catch(_e5){}}
function carStudioList(){var out=[],i;
for(i=0;i<_D3_BASE_CARS;i++){
if(typeof _d3carIsHidden==='function'&&_d3carIsHidden(i))continue;
out.push({kind:'base',idx:i,label:((typeof _d3carNameOf==='function'&&_d3carNameOf(i))||(D3_CARS[i]&&D3_CARS[i].name)||('Car '+i)),
grp:(D3_CARS[i]&&D3_CARS[i].make)||'Other'});}
out.sort(function(a,b){return a.grp===b.grp?(a.idx-b.idx):(a.grp<b.grp?-1:1);});
var all=_rwCLAll(),k;for(k in all)if(all.hasOwnProperty(k)&&all[k]&&!all[k].deleted)out.push({kind:'custom',id:k,label:all[k].name||'Custom livery',grp:'My liveries'});
return out;}
function carStudioOpen(){try{if(document.getElementById('rcgCarStudio'))return;
var d=document.createElement('div');d.id='rcgCarStudio';
d.innerHTML=''
+'<div class="st-head"><h2>🏎️ Car Studio</h2><div class="st-swap" title="Switch studio"><button type="button" onclick="carStudioClose();rcgStudioOpen();">🏗️ Buildings</button><button type="button" class="on">🏎️ Cars</button><button type="button" onclick="carStudioClose();vehStudioOpen();">🚚 Vehicles</button><button type="button" onclick="carStudioClose();trainStudioOpen();">🚂 Trains</button><button type="button" onclick="carStudioClose();boatStudioOpen();">⛵ Boats</button><button type="button" onclick="carStudioClose();airStudioOpen();">✈️ Aircraft</button><button type="button" onclick="carStudioClose();landStudioOpen();">⛰️ Landforms</button><button type="button" onclick="carStudioClose();mineStudioOpen();">\u26cf\ufe0f Mining</button></div>'
+'<button type="button" class="st-listbtn" onclick="rcgStudioListTog()">☰ Cars</button>'
+'<button type="button" class="st-btn primary" onclick="carStudioNew()">➕ New livery</button>'
+'<span class="hint">drag spin · wheel zoom · ↑↓ walk list · Esc close</span>'
+'<button type="button" class="st-x" onclick="carStudioClose()">✕</button></div>'
+'<div class="st-body"><div class="st-list" id="csList"></div>'
+'<div class="st-main"><div class="st-canvasWrap"><canvas id="csCv"></canvas></div>'
+'<div class="st-side on" id="csSide"><span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span></div>'
+'<div class="st-edit" id="csEdit"></div></div></div>'
+'<div class="st-foot"><span class="st-name" id="csName">…</span><span class="st-badge" id="csMesh">…</span>'
+'<span class="st-badge" id="csModel" style="display:none" onclick="carStudioModelRetry()"></span>'
+'<button type="button" class="st-btn" data-fresh onclick="document.getElementById(\'csFile\').click()">📎 Reference</button>'
+'<input type="file" id="csFile" accept="image/*" style="display:none" onchange="carStudioRef(this)">'
+'<button type="button" class="st-btn" onclick="carStudioRefClear()">✖ Clear ref</button>'
+'<button type="button" class="st-btn" id="csEditBtn" onclick="carStudioEdit()">🎨 Livery</button>'
+'<button type="button" class="st-btn" id="csCmpBtn" onclick="carStudioCompare()">📏 Compare sizes</button>'
+'<span class="vs-size" id="csSizeWrap">Size <input type="range" id="csSize" min="0.2" max="4" step="0.02" oninput="carStudioSize(this.value)">'
+'<b id="csSizeV">1.00&times;</b><button type="button" class="st-btn tiny" onclick="carStudioSizeReset()">reset</button></span>'
+'<span class="st-note" id="csNote"></span></div>';
document.body.appendChild(d);
window._rwCSt={list:carStudioList(),idx:0,ren:null,sc:null,cam:null,holder:null,g:null,raf:0,dead:false,zoom:1,edit:null};
document.addEventListener('keydown',_rcsKey,true);
_rcsRender();_rcsRefShow();
try{_rwCarRefBankLoad().then(function(){try{var s2=window._rwCSt;if(s2&&!s2.dead)_rcsRefShow();}catch(_r2){}});}catch(_rl){}
_rcgStudioListAuto();
setTimeout(_rcsGL,60);
}catch(_e){}}
function carStudioClose(){var d=document.getElementById('rcgCarStudio');if(!d)return;d.classList.add('bye');var st=window._rwCSt;
try{var _cl=document.getElementById('csCmpLabels');if(_cl&&_cl.parentNode)_cl.parentNode.removeChild(_cl);}catch(_cle){}
if(st){st.dead=true;try{if(st.raf)cancelAnimationFrame(st.raf);}catch(_a){}try{if(st.ro)st.ro.disconnect();}catch(_ro){}
try{var _rt=st.holder||st.g;if(_rt)_rt.traverse(function(o){
var gg=o.geometry;if(gg&&gg.dispose&&!(gg.userData&&gg.userData._shared))gg.dispose();});}catch(_g){}
try{if(st.ren){st.ren.dispose();if(st.ren.forceContextLoss)st.ren.forceContextLoss();}}catch(_r){}window._rwCSt=null;}
document.removeEventListener('keydown',_rcsKey,true);
setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},240);}
function _rcsKey(e){if(!document.getElementById('rcgCarStudio'))return;var st=window._rwCSt;if(!st)return;
if(e.key==='Escape'){carStudioClose();return;}
var ae=document.activeElement;if(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName))return;
if(e.key==='ArrowDown'){e.preventDefault();_rcsSel(Math.min(st.list.length-1,st.idx+1));}
else if(e.key==='ArrowUp'){e.preventDefault();_rcsSel(Math.max(0,st.idx-1));}}
function _rcsSel(i){var st=window._rwCSt;if(!st||!st.list[i])return;_rcgStudioListClose();
if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes to "'+(st.edit.spec.name||'this livery')+'"?'))return;
st.edit=null;var ep=document.getElementById('csEdit');if(ep)ep.className='st-edit';
st.idx=i;_rcsRender();_rcsLoad();_rcsRefShow();}
function _rcsCollapsed(){try{return JSON.parse(__LS.getItem('rcgCarGrpCollapsed')||'[]');}catch(_e){return [];}}
function carStudioGrpToggle(name){var c=_rcsCollapsed(),i=c.indexOf(name);
if(i>=0)c.splice(i,1);else c.push(name);
try{__LS.setItem('rcgCarGrpCollapsed',JSON.stringify(c));}catch(_e){}
_rcsRender();}
var _rcsDelArm=null,_rcsDelTmr=null;
function carStudioDeleteBase(idx){
if(_rcsDelArm!==idx){_rcsDelArm=idx;
if(_rcsDelTmr)clearTimeout(_rcsDelTmr);
_rcsDelTmr=setTimeout(function(){_rcsDelArm=null;try{_rcsRender();}catch(_e){}},3000);
_rcsRender();return;}
if(_rcsDelTmr){clearTimeout(_rcsDelTmr);_rcsDelTmr=null;}
_rcsDelArm=null;
if(typeof _d3carHide!=='function'||!_d3carHide(idx)){
try{_rcsToast('That is the last car - keep at least one.');}catch(_t){}_rcsRender();return;}
var st=window._rwCSt;if(!st)return;
st.edit=null;st.list=carStudioList();
if(st.idx>=st.list.length)st.idx=Math.max(0,st.list.length-1);
_rcsRender();_rcsLoad();_rcsRefShow();
try{if(typeof driftCarRowsRefresh==='function')driftCarRowsRefresh();}catch(_r){}}
function carStudioRestoreCars(){
if(typeof _d3carRestoreAll==='function')_d3carRestoreAll();
var st=window._rwCSt;if(!st)return;
st.list=carStudioList();_rcsRender();
try{if(typeof driftCarRowsRefresh==='function')driftCarRowsRefresh();}catch(_r){}}
function _rcsToast(msg){try{var el=document.getElementById('csList');if(!el)return;
var d=document.createElement('div');d.className='st-restore';d.style.color='#b5722a';d.textContent=msg;
el.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},2600);}catch(_e){}}
function _rcsRender(){var st=window._rwCSt;if(!st)return;var h='',i,coll=_rcsCollapsed();
var counts={};
for(i=0;i<st.list.length;i++){var gq=st.list[i].grp||'Other';counts[gq]=(counts[gq]||0)+1;}
function hd(name){var c=coll.indexOf(name)>=0;
return '<div class="st-grphd tog'+(c?' closed':'')+'" onclick="carStudioGrpToggle(\''+_jsAttr(name)+'\')" title="'+(c?'Expand':'Collapse')+'"><span class="car">'+(c?'\u25b8':'\u25be')+'</span><span class="gl">'+escapeHtml(name)+'</span><span class="n">'+(counts[name]||0)+'</span></div>';}
for(i=0;i<st.list.length;i++){var t=st.list[i],grp=t.grp||'Other';
if(i===0||grp!==(st.list[i-1].grp||'Other'))h+=hd(grp);
if(coll.indexOf(grp)>=0)continue;
var del='',ren='';
if(t.kind==='base'&&t.idx!=null){del='<button type="button" class="st-del'+(_rcsDelArm===t.idx?' arm':'')+
'" title="'+(_rcsDelArm===t.idx?'Tap again to delete':'Delete this car')+
'" onclick="event.stopPropagation();carStudioDeleteBase('+t.idx+')">'+(_rcsDelArm===t.idx?'Sure?':'✕')+'</button>';
ren='<button type="button" class="st-ren" title="Rename this car"'+
' onclick="event.stopPropagation();carStudioRenameStart('+i+')">\u270e</button>';}
var body;
if(_rcsRenameAt===i&&t.kind==='base'){
body='<input class="st-ren-in" id="csRenIn" value="'+_htmlAttr(t.label)+'" maxlength="40"'+
' onclick="event.stopPropagation()"'+
' onkeydown="carStudioRenameKey(event,'+i+')" onblur="carStudioRenameCommit('+i+')">';
ren=del='';
}else body='<span>'+(t.kind==='custom'?'\u2605 ':'')+escapeHtml(t.label)+'</span>';
h+='<div class="st-item'+(i===st.idx?' on':'')+'" onclick="_rcsSel('+i+')">'+body+ren+del+'</div>';}
try{var _hid=(typeof _d3carHidden==='function')?_d3carHidden():[];
if(_hid.length)h+='<div class="st-restore" onclick="carStudioRestoreCars()" title="'+_htmlAttr(_hid.join(', '))+
'">↺ Restore '+_hid.length+' deleted car'+(_hid.length>1?'s':'')+'</div>';}catch(_hr){}
document.getElementById('csList').innerHTML=h;
var on=document.querySelector('#csList .st-item.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'});}
function _rcsGL(){var st=window._rwCSt;if(!st||st.dead)return;try{
if(typeof THREE==='undefined'||typeof _D3==='undefined')throw new Error('no3d');
var cv=document.getElementById('csCv'),wrap=cv.parentNode;
var W=wrap.clientWidth||700,H=wrap.clientHeight||480;
st.ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
st.ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));st.ren.setSize(W,H,false);
st.sc=new THREE.Scene();st.VS=0.8;var asp=W/H;
if(!_D3.aoTex&&typeof _d3aoTex==='function'){try{_D3.aoTex=_d3aoTex();}catch(_at){}}
st.cam=new THREE.OrthographicCamera(-st.VS*asp,st.VS*asp,st.VS,-st.VS,0.1,100);st.cam.position.set(1.15,0.85,1.15);st.cam.lookAt(0,0.08,0);
var _rig=_d3dayRig(st.sc,{dist:4});
cv.style.touchAction='none';
cv.addEventListener('pointerdown',function(e){st.drag={x:e.clientX,r:(st.cmp&&st.holder)?st.holder.rotation.y:(st.g?st.g.rotation.y:0)};try{cv.setPointerCapture(e.pointerId);}catch(_p){}});
cv.addEventListener('pointermove',function(e){
if(st.cmp){if(st.drag&&st.holder){st.holder.rotation.y=st.drag.r+(e.clientX-st.drag.x)*0.006;_rcsCompareLabels();}return;}
if(st.drag&&st.g)st.g.rotation.y=st.drag.r+(e.clientX-st.drag.x)*0.012;});
window.addEventListener('pointerup',function(){if(window._rwCSt)window._rwCSt.drag=null;});
cv.addEventListener('wheel',function(e){e.preventDefault();
if(st.cmp){st.cmpZoom=Math.max(0.4,Math.min(4,(st.cmpZoom||1)*(e.deltaY>0?0.92:1.08)));
st.cam.zoom=st.cmpZoom;st.cam.updateProjectionMatrix();_rcsCompareLabels();return;}
st.zoom=Math.max(0.5,Math.min(3,st.zoom*(e.deltaY>0?0.92:1.08)));st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();},{passive:false});
var RO=window.ResizeObserver;
if(RO){st.ro=new RO(function(){if(st.dead||!st.ren||!st.cam)return;
var Wn=Math.max(50,wrap.clientWidth||W),Hn=Math.max(50,wrap.clientHeight||H);
st.ren.setSize(Wn,Hn,false);var aspN=Wn/Hn;
if(st.cmp){_rcsCompareFit();return;}
if(_rwTurnFit(st,aspN))return;
st.cam.left=-st.VS*aspN;st.cam.right=st.VS*aspN;st.cam.top=st.VS;st.cam.bottom=-st.VS;
st.cam.updateProjectionMatrix();});
st.ro.observe(wrap);}
(function loop(){if(st.dead)return;st.raf=requestAnimationFrame(loop);if(st.g&&!st.drag)st.g.rotation.y+=0.004;st.ren.render(st.sc,st.cam);})();
_rcsLoad();
}catch(_e){var n=document.getElementById('csNote');if(n)n.textContent='3D preview needs WebGL.';}}
function _rcsLoad(){var st=window._rwCSt;if(!st||st.dead)return;
var editing=!!st.edit;var t=st.list[st.idx];if(!t)return;
_rcsSizeUI();
if(st.cmp)return;
var nm=editing?((st.edit.spec.name||'Custom livery')+(st.edit.dirty?' *':'')):t.label;
var ne=document.getElementById('csName');if(ne)ne.textContent=nm;
var eb=document.getElementById('csEditBtn');if(eb)eb.textContent=editing?'✕ Close editor':'🎨 Livery';
try{
var keepRot=(st.g&&st.g.rotation)?st.g.rotation.y:0;
if(st.holder&&st.sc){try{st.holder.traverse(function(o){
var gg=o.geometry;if(gg&&gg.dispose&&!(gg.userData&&gg.userData._shared))gg.dispose();});}catch(_d){}
st.sc.remove(st.holder);st.holder=null;st.g=null;}
var g=null;
if(!editing&&t.kind==='base'){
var _ce9=D3_CARS[t.idx];
if(_ce9&&_ce9.glb&&typeof _d3carLoad==='function'&&!_d3carReady(_ce9)){
var _ix9=st.idx,_sync9=true;
_d3carLoad(_ce9,function(){try{
var s9=window._rwCSt;
if(!_sync9&&s9&&!s9.dead&&!s9.edit&&s9.idx===_ix9)_rcsLoad();
}catch(_re9){}});
_sync9=false;
}
}
var _rm9=_d3regMark();
if(editing){try{g=_rwBuildCarLivery(st.edit.spec);}catch(_be){g=null;}}
else if(t.kind==='custom'){try{g=_rwBuildCarLivery(_rwCL(t.id));}catch(_ce){g=null;}}
else{try{g=D3_CARS[t.idx].build();}catch(_se){g=null;}}
_d3regCut(_rm9);
var n=0;if(g)g.traverse(function(o){if(o.isMesh)n+=(o.isInstancedMesh&&o.count)?o.count:1;});
var mb=document.getElementById('csMesh');if(mb){mb.textContent=n.toLocaleString()+' meshes';mb.className='st-badge';}
_rcsModelBadge(editing?null:t);
st.turn=null;
if(g&&st.sc){var T=window.THREE,bb=_d3solidBB(g,T);var ctr=bb.getCenter(new T.Vector3()),szv=bb.getSize(new T.Vector3());
var maxd=Math.max(szv.x,szv.y,szv.z)||1,k=0.62/maxd;
g.scale.setScalar(k);g.position.set(-ctr.x*k,-bb.min.y*k,-ctr.z*k);
var holder=new T.Group();holder.add(g);holder.rotation.y=keepRot;st.sc.add(holder);st.holder=holder;st.g=holder;
st.turn={x:szv.x*k,y:szv.y*k,z:szv.z*k};_rwTurnFit(st);}
}catch(_le){}}
function _rcsModelBadge(t){
var el=document.getElementById('csModel');if(!el)return;
var c=(t&&t.kind==='base')?D3_CARS[t.idx]:null;
var glb=c&&c.glb;
if(!glb){el.style.display='none';return;}
var stt=_d3carState(c);
if(stt==='ok'){el.style.display='none';return;}
el.style.display='';
if(stt==='load'){
el.className='st-badge';el.style.cursor='default';el.title='Downloading '+glb+'.glb';
el.textContent='⏳ loading model — showing the built-in body';
}else{
el.className='st-badge warn';el.style.cursor='pointer';
el.title='Could not load assets/cars/'+glb+'.glb — click to try again';
el.textContent='⚠ model failed to load — tap to retry';
}
}
function carStudioModelRetry(){
var st=window._rwCSt;if(!st)return;var t=st.list&&st.list[st.idx];
if(!t||t.kind!=='base')return;var c=D3_CARS[t.idx];if(!c||!c.glb)return;
try{delete (window._D3GLB||{})[c.glb];}catch(_d){}
try{if(window._D3GLBTRY)_D3GLBTRY[c.glb]=0;}catch(_d2){}
try{if(c.glbSkin){delete _D3SKIN[c.glbSkin];_D3SKINTRY[c.glbSkin]=0;}}catch(_d3){}
_rcsLoad();
}
function carStudioNew(){var st=window._rwCSt;if(!st)return;if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes?'))return;
var t=st.list[st.idx];var baseIdx=0;
if(t){if(t.kind==='base')baseIdx=t.idx;else{var sp0=_rwCL(t.id);if(sp0)baseIdx=sp0.baseIdx;}}
st.edit={id:null,spec:_rwCLDefault(baseIdx),orig:null,dirty:true};carStudioPanel();_rcsLoad();}
function carStudioEdit(){var st=window._rwCSt;if(!st)return;
if(st.edit){if(st.edit.dirty&&!confirm('Discard unsaved changes?'))return;st.edit=null;var ep0=document.getElementById('csEdit');if(ep0)ep0.className='st-edit';_rcsLoad();return;}
var t=st.list[st.idx];if(!t)return;
if(t.kind==='custom'){var sp=_rwCL(t.id);if(!sp)return;
st.edit={id:t.id,spec:JSON.parse(JSON.stringify(sp)),orig:JSON.parse(JSON.stringify(sp)),dirty:false};
}else{st.edit={id:null,spec:_rwCLDefault(t.idx),orig:null,dirty:true};}
carStudioPanel();_rcsLoad();}
function carStudioPanel(){var st=window._rwCSt;if(!st||!st.edit)return;
function cl(v){return _rwHex(v);}
var sp=st.edit.spec,bi=(sp.baseIdx>=0&&sp.baseIdx<_D3_BASE_CARS)?sp.baseIdx:0;
var base=D3_CARS[bi];var pal=[],_rm9=_d3regMark();
try{pal=_rwExtractPalette(base.build(),10);}catch(_pe){pal=[];}
_d3regCut(_rm9);
var h='<h4>Livery</h4>'
+'<div class="ed-row"><label>Name</label><input type="text" id="csNameF" value="'+String(sp.name||'').replace(/"/g,'&quot;')+'"></div>'
+'<div class="ed-row"><label>Base car</label><span style="font-size:11.5px;font-weight:600">'+((base&&base.name)||'?')+'</span></div>'
+'<h4>Colors — the car’s own paint</h4>';
if(!pal.length)h+='<div style="font-size:10.5px;color:#8a8a84;padding:4px 2px">Could not read this car’s materials.</div>';
for(var ci=0;ci<pal.length;ci++){var oh=pal[ci].hex;var cur=(sp.colors&&sp.colors[oh]!=null)?sp.colors[oh]:oh;
h+='<div class="ed-row"><label style="flex:0 0 30px"><span style="display:inline-block;width:14px;height:14px;border-radius:4px;border:1px solid #0002;background:'+cl(oh)+'"></span></label>'
+'<input type="color" class="ed-swatch" data-hex="'+oh+'" value="'+cl(cur)+'">'
+'<span style="font-size:10px;color:#8a8a84">'+Math.round(pal[ci].frac*100)+'% of car'+((cur!==oh)?' · edited':'')+'</span></div>';}
h+='<h4>Race number</h4>'
+'<div class="ed-row"><label>Show</label><input type="checkbox" id="csNumOn"'+(sp.number&&sp.number.on?' checked':'')+'>'
+'<input type="text" id="csNumText" maxlength="3" style="width:56px" value="'+String((sp.number&&sp.number.text)||'00').replace(/"/g,'&quot;')+'"></div>'
+'<div class="ed-row"><label>Plate</label><input type="color" id="csNumBg" value="'+cl(sp.number&&sp.number.bg!=null?sp.number.bg:0xffffff)+'"><label style="flex:0 0 44px;text-align:right">Digits</label><input type="color" id="csNumFg" value="'+cl(sp.number&&sp.number.fg!=null?sp.number.fg:0x111111)+'"></div>'
+'<h4>Roof / hood stripe</h4>'
+'<div class="ed-row"><label>Show</label><input type="checkbox" id="csStripeOn"'+(sp.stripe&&sp.stripe.on?' checked':'')+'>'
+'<input type="color" id="csStripeCol" value="'+cl(sp.stripe&&sp.stripe.color!=null?sp.stripe.color:0xffffff)+'"></div>'
+'<div class="ed-actions">'
+'<button type="button" class="st-btn primary" onclick="carStudioSave()">💾 Save</button>'
+'<button type="button" class="st-btn" onclick="carStudioRevert()">↺ Revert</button>'
+'<button type="button" class="st-btn" id="csDelB" style="color:#b5722a"></button>'
+'</div>';
var ep=document.getElementById('csEdit');ep.innerHTML=h;ep.className='st-edit on';
ep.oninput=carStudioInput;ep.onchange=carStudioInput;
var delB=document.getElementById('csDelB');
delB.textContent='🗑 Delete';delB.onclick=carStudioDelete;delB.style.display=st.edit.id?'':'none';}
function carStudioInput(){var st=window._rwCSt;if(!st||!st.edit)return;var sp=st.edit.spec;
var nmEl=document.getElementById('csNameF');if(nmEl)sp.name=nmEl.value;
var sws=document.querySelectorAll('#csEdit .ed-swatch');sp.colors=sp.colors||{};
for(var si=0;si<sws.length;si++){var oh=parseInt(sws[si].getAttribute('data-hex'),10);var nv=_rwInt(sws[si].value);
if(nv===oh)delete sp.colors[oh];else sp.colors[oh]=nv;}
sp.number=sp.number||{};
var non=document.getElementById('csNumOn');if(non)sp.number.on=non.checked?1:0;
var ntx=document.getElementById('csNumText');if(ntx)sp.number.text=ntx.value||'00';
var nbg=document.getElementById('csNumBg');if(nbg)sp.number.bg=_rwInt(nbg.value);
var nfg=document.getElementById('csNumFg');if(nfg)sp.number.fg=_rwInt(nfg.value);
sp.stripe=sp.stripe||{};
var son=document.getElementById('csStripeOn');if(son)sp.stripe.on=son.checked?1:0;
var scol=document.getElementById('csStripeCol');if(scol)sp.stripe.color=_rwInt(scol.value);
st.edit.dirty=true;_rcsSched();}
var _rwCsEdT=0;function _rcsSched(){if(_rwCsEdT)clearTimeout(_rwCsEdT);_rwCsEdT=setTimeout(function(){_rwCsEdT=0;_rcsLoad();},130);}
function carStudioSave(){var st=window._rwCSt;if(!st||!st.edit)return;var sp=st.edit.spec;
if(!sp.name||!sp.name.trim()){alert('Give the livery a name first.');return;}
var id=st.edit.id||('cl_'+Date.now().toString(36));
_rwCLSave(id,sp);_rwCLRegister(id);
st.edit.id=id;st.edit.orig=JSON.parse(JSON.stringify(sp));st.edit.dirty=false;
st.list=carStudioList();for(var i=0;i<st.list.length;i++)if(st.list[i].kind==='custom'&&st.list[i].id===id){st.idx=i;break;}
_rcsRender();_rcsLoad();
var n=document.getElementById('csNote');if(n){n.textContent='Saved — pick "'+(sp.name||'it')+'" for Lead/Chase in the car row to drive it.';setTimeout(function(){if(n)n.textContent='';},6000);}}
function carStudioRevert(){var st=window._rwCSt;if(!st||!st.edit)return;
if(st.edit.orig){st.edit.spec=JSON.parse(JSON.stringify(st.edit.orig));st.edit.dirty=false;carStudioPanel();}
else{st.edit=null;var ep=document.getElementById('csEdit');if(ep)ep.className='st-edit';}
_rcsLoad();}
function carStudioDelete(){var st=window._rwCSt;if(!st||!st.edit||!st.edit.id)return;
if(!confirm('Delete "'+(st.edit.spec.name||'this livery')+'"? Any track using it for Lead/Chase falls back to car 1.'))return;
var id=st.edit.id;_rwCLDel(id);_rwCLUnregister(id);
st.edit=null;var ep=document.getElementById('csEdit');if(ep)ep.className='st-edit';
st.list=carStudioList();st.idx=0;_rcsRender();_rcsLoad();}
setTimeout(function(){try{var a=_rwCLAll(),k;for(k in a)if(a.hasOwnProperty(k))_rwCLRegister(k);}catch(_e){}},260);
var _VS_TYPE_LIST=['car','suv','rangerover','ferrari','wagon','van','pickup','f150','truck','semi','boxtruck','bus','schoolbus','firetruck','ambulance','police','garbage'];
var _VS_TYPE_LABELS={car:'Car',suv:'SUV',rangerover:'Range Rover',ferrari:'Ferrari',wagon:'Wagon',van:'Van',pickup:'Pickup Truck',f150:'Ford F150',truck:'Truck',semi:'Tractor Trailer',boxtruck:'Box Truck',bus:'Bus',schoolbus:'School Bus',firetruck:'Fire Truck',ambulance:'Ambulance',police:'Police Car',garbage:'Garbage Truck'};
var _VS_SIZE={car:0.72,suv:0.654,rangerover:0.586,ferrari:0.70,wagon:0.76,
van:0.664,pickup:0.719,f150:0.597,
truck:0.941,boxtruck:0.868,garbage:0.91,semi:1.16,
bus:1.19,schoolbus:0.99,
firetruck:1.25,ambulance:0.783,police:0.78};
function _vsScaleAll(){try{return JSON.parse(__LS.getItem('rcgVehScale')||'{}');}catch(_e){return{};}}
function _vsScale(vt){var o=_vsScaleAll(),v=o&&o[vt];
if(typeof v==='number'&&isFinite(v)&&v>0)return Math.max(0.2,Math.min(4,v));
return _VS_SIZE[vt]||1;}
function _vsScaleSet(vt,v){var o=_vsScaleAll();
if(v==null)delete o[vt];else o[vt]=Math.max(0.2,Math.min(4,v));
try{__LS.setItem('rcgVehScale',JSON.stringify(o));}catch(_e){}}
function _vsScaleIsCustom(vt){var o=_vsScaleAll();return typeof (o&&o[vt])==='number';}
var _VS_GROUPS=[
['Cars',['car','suv','rangerover','ferrari','wagon']],
['Vans & pickups',['van','pickup','f150']],
['Trucks',['truck','boxtruck','semi','garbage']],
['Buses',['bus','schoolbus']],
['Emergency',['firetruck','ambulance','police']]];
var _VS_FIXED_LIVERY={firetruck:1,ambulance:1,police:1,schoolbus:1,rangerover:1,ferrari:1,f150:1,garbage:1,semi:1};
function _rwVSAll(){try{return JSON.parse(__LS.getItem('rcgCustomVehicles')||'{}');}catch(_e){return{};}}
function _rwVS(id){var a=_rwVSAll();return a[id]||null;}
function _rwVSSave(id,spec){var a=_rwVSAll();a[id]=spec;try{__LS.setItem('rcgCustomVehicles',JSON.stringify(a));}catch(_e){}
try{var ix=_rwVSIdx(id);if(ix>=0){var th=_d3thumbRenderer&&_d3thumbRenderer();if(th&&th.cache)delete th.cache['__veh'+ix];}}catch(_t){}}
function _rwVSDel(id){var a=_rwVSAll();delete a[id];try{__LS.setItem('rcgCustomVehicles',JSON.stringify(a));}catch(_e){}}
function _rwVSDefault(vtype){vtype=(_VS_TYPE_LABELS[vtype])?vtype:'car';
return {name:(_VS_TYPE_LABELS[vtype]||'Vehicle')+' Custom',vtype:vtype,color:0xd23b3b,lenScale:1};}
function _rwBuildVehicle(spec){spec=spec||{};var vtype=(_VS_TYPE_LABELS[spec.vtype])?spec.vtype:'car';
var lenScale=Math.max(0.6,Math.min(1.8,spec.lenScale||1));
var col=(spec.color!=null)?spec.color:0xd23b3b;
try{return _d3vehicle(vtype,col,1.0*lenScale);}catch(_e){return null;}}
var _CUSTOM_VEHICLES=[];
function _rwVSIdx(id){for(var i=0;i<_CUSTOM_VEHICLES.length;i++)if(_CUSTOM_VEHICLES[i]&&_CUSTOM_VEHICLES[i].key===id)return i;return -1;}
function _rwVSRegister(id){try{var spec=_rwVS(id);if(!spec)return -1;
var ix=_rwVSIdx(id);var entry={key:id,vtype:spec.vtype,color:spec.color,lenScale:spec.lenScale,name:spec.name};
if(ix>=0)_CUSTOM_VEHICLES[ix]=entry;else{_CUSTOM_VEHICLES.push(entry);ix=_CUSTOM_VEHICLES.length-1;}
try{var th=_d3thumbRenderer&&_d3thumbRenderer();if(th&&th.cache)delete th.cache['__veh'+ix];}catch(_t){}
return ix;
}catch(_e){return -1;}}
function _rwVSUnregister(id){try{var ix=_rwVSIdx(id);if(ix>=0)_CUSTOM_VEHICLES.splice(ix,1);}catch(_e){}}
var _VS_DEFAULT_REF={firetruck:'data:image/jpeg;base64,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',ambulance:'data:image/jpeg;base64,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nQuxlIFiBx08884888888888888888888888888AAk8888M2b8L5NbGeh/FpxP2C39+UZ8kawMX84g0c84w88888888488888888888AAEM8E8L4FEaYZzDxs4pIssJ16gANcRMNNG0TNS888sM88o8888cc888c8888888AAcs88+nojmSd8EgzLdLqu9/73AAzoJ4bXt9AdjidW8888888888888888888888AA8s88rTBgfpQXy/7DMd9795HKTJB3VSofalOvzAVoe108888888888888888888AAQwU4GcmR8HfkOmJLedAMB3rzfL3TmmAR2dba+IAM9EpG66E88oU888s88888884AEAUMvpsgDtpbuFM7z7S5e0wb3f1PK8KfB/N99qyETXEAQQR88s888888888888oAE8889r1+72xEWt07v8Aag0QKYRc19SALjwMdftIpew3QE8HP9fPPPPPPPPPPPPPAAPPPPPnVcrBy9HQhjlwKvTVrn4bQaRcZQPffUSR3OMDK6aOA6/PNPPPOPPPPPPPIANPPLHlVQstIqSIQLIN/VS192D7sxJSdKWdRNZQ7Wo+Zn1vzYVzHPPPDPPPLPPPGAGJPPKFX4ZF46qYEzLRetmdN/X/AH9tcMszXyXW3feuZnH3vTs/bzzzzzzzzzzzzwAAAzzz1W9dCu7XhNsYxxdWEP8AlyxXLxvfP7sZrHcE79x194U9QG8888888888888AAA888ZBU89OqeHLsPX6P8jX+p7Cuw8aDA40YioU5+7BAQk92MGwAc84Ac884888AAE8888A+65lZOX1jtPdC/wD0W/ovfCuCEF5Q59p4h4pfhv8A1xuG1TzzzzzzzzzzzwABTzzyOR/vz49kO3J2maHv7xSssr2r5mR3U9wPT/TN6hPNoP2Yf7zzzzzzzzzzzwABRjzzbzDZ7x6mhT9KDuV5rX1M9Gn2MAnj/H5hVVb72gT6NHcUXV/zzzTzzzzzzwgBCzzzYLZPY8b8FZ9D/fwP6hWqOJrVVxou7zWTeUMN6e21wjPVHvXzygzzzzzzzygBSwzxshD/AF/LjOorh5eQMLfKNv1Mdh/+57cWAVXx/s/o/MY67lQN88888888888AAU888x4MfAzGLKUhJv8AqjTbNRionXUfoqecGomW8k/5vpmzQ0QnUEPPNPPPPPPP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'};
var _VS_BASE_REF_URLS={schoolbus:'assets/veh-ref-schoolbus.png',rangerover:'assets/veh-ref-rangerover.png',ferrari:'assets/veh-ref-ferrari.png',f150:'assets/veh-ref-f150.png',garbage:'assets/veh-ref-garbage.png',semi:'assets/veh-ref-semi.png'};
function _rwVehRefKey(item){if(!item)return null;
if(item.kind==='base')return 'vehtype:'+item.vtype;
var sp=_rwVS(item.id);return sp?('vehtype:'+sp.vtype):null;}
function _rwVehRefGet(k){if(!k)return null;try{var v=_rwRefRead('rcgVehRef_'+k);if(v)return v;}catch(_e){}
var m=/^vehtype:(.+)$/.exec(k);
if(m&&_VS_BASE_REF_URLS[m[1]])return _VS_BASE_REF_URLS[m[1]];
if(m&&_VS_DEFAULT_REF[m[1]])return _VS_DEFAULT_REF[m[1]];
return null;}
function vehStudioRef(inp){try{var f=inp.files&&inp.files[0];if(!f)return;var st=window._rwVSt;if(!st)return;
var k=_rwVehRefKey(st.list[st.idx]);if(!k)return;
_rwRefAttach(f,'rcgVehRef_'+k,null,_rvsRefShow,'vsNote');
inp.value='';}catch(_e){}}
function vehStudioRefClear(){try{var st=window._rwVSt;if(!st)return;var k=_rwVehRefKey(st.list[st.idx]);if(!k)return;
_rwRefDrop('rcgVehRef_'+k);_rvsRefShow();}catch(_e){}}
function _rvsRefShow(){var st=window._rwVSt;if(!st)return;var side=document.getElementById('vsSide');if(!side)return;
var src=_rwVehRefGet(_rwVehRefKey(st.list[st.idx]));
side.innerHTML=src?'<img src="'+src+'" alt="" onerror="this.parentNode.innerHTML=\'<span class=none>No reference photo yet.<br>📎 Attach one below to compare.</span>\'">':'<span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span>';}
function vehStudioList(){var out=[],i,gi,seen={};
for(gi=0;gi<_VS_GROUPS.length;gi++){var gn=_VS_GROUPS[gi][0],gk=_VS_GROUPS[gi][1];
for(i=0;i<gk.length;i++){if(_VS_TYPE_LABELS[gk[i]]===undefined)continue;seen[gk[i]]=1;
out.push({kind:'base',vtype:gk[i],label:_VS_TYPE_LABELS[gk[i]],grp:gn});}}
for(i=0;i<_VS_TYPE_LIST.length;i++)if(!seen[_VS_TYPE_LIST[i]])
out.push({kind:'base',vtype:_VS_TYPE_LIST[i],label:_VS_TYPE_LABELS[_VS_TYPE_LIST[i]],grp:'Other'});
var all=_rwVSAll(),k;for(k in all)if(all.hasOwnProperty(k))out.push({kind:'custom',id:k,label:(all[k]&&all[k].name)||'Custom vehicle',grp:'My vehicles'});
return out;}
function vehStudioOpen(){try{if(document.getElementById('rcgVehStudio'))return;
var d=document.createElement('div');d.id='rcgVehStudio';
d.innerHTML=''
+'<div class="st-head"><h2>🚚 Vehicle Studio</h2><div class="st-swap" title="Switch studio"><button type="button" onclick="vehStudioClose();rcgStudioOpen();">🏗️ Buildings</button><button type="button" onclick="vehStudioClose();carStudioOpen();">🏎️ Cars</button><button type="button" class="on">🚚 Vehicles</button><button type="button" onclick="vehStudioClose();trainStudioOpen();">🚂 Trains</button><button type="button" onclick="vehStudioClose();boatStudioOpen();">⛵ Boats</button><button type="button" onclick="vehStudioClose();airStudioOpen();">✈️ Aircraft</button><button type="button" onclick="vehStudioClose();landStudioOpen();">⛰️ Landforms</button><button type="button" onclick="vehStudioClose();mineStudioOpen();">\u26cf\ufe0f Mining</button></div>'
+'<button type="button" class="st-listbtn" onclick="rcgStudioListTog()">☰ Vehicles</button>'
+'<button type="button" class="st-btn primary" onclick="vehStudioNew()">➕ New vehicle</button>'
+'<span class="hint">drag spin · wheel zoom · ↑↓ walk list · Esc close</span>'
+'<button type="button" class="st-x" onclick="vehStudioClose()">✕</button></div>'
+'<div class="st-body"><div class="st-list" id="vsList"></div>'
+'<div class="st-main"><div class="st-canvasWrap"><canvas id="vsCv"></canvas></div>'
+'<div class="st-side on" id="vsSide"><span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span></div>'
+'<div class="st-edit" id="vsEdit"></div></div></div>'
+'<div class="st-foot"><span class="st-name" id="vsName">…</span><span class="st-badge" id="vsMesh">…</span>'
+'<button type="button" class="st-btn" data-fresh onclick="document.getElementById(\'vsFile\').click()">📎 Reference</button>'
+'<input type="file" id="vsFile" accept="image/*" style="display:none" onchange="vehStudioRef(this)">'
+'<button type="button" class="st-btn" onclick="vehStudioRefClear()">✖ Clear ref</button>'
+'<button type="button" class="st-btn" id="vsEditBtn" onclick="vehStudioEdit()">🎨 Customize</button>'
+'<button type="button" class="st-btn" id="vsCmpBtn" onclick="vehStudioCompare()">📏 Compare sizes</button>'
+'<span class="vs-size" id="vsSizeWrap">Size <input type="range" id="vsSize" min="0.2" max="4" step="0.02" oninput="vehStudioSize(this.value)">'
+'<b id="vsSizeV">1.00&times;</b><button type="button" class="st-btn tiny" onclick="vehStudioSizeReset()">reset</button></span>'
+'<span class="st-note" id="vsNote"></span></div>';
document.body.appendChild(d);
window._rwVSt={list:vehStudioList(),idx:0,ren:null,sc:null,cam:null,holder:null,g:null,raf:0,dead:false,zoom:1,edit:null};
document.addEventListener('keydown',_rvsKey,true);
_rvsRender();_rvsRefShow();
_rcgStudioListAuto();
setTimeout(_rvsGL,60);
}catch(_e){}}
function vehStudioClose(){var d=document.getElementById('rcgVehStudio');if(!d)return;d.classList.add('bye');var st=window._rwVSt;
try{var _cl=document.getElementById('vsCmpLabels');if(_cl&&_cl.parentNode)_cl.parentNode.removeChild(_cl);}catch(_cle){}
if(st){st.dead=true;try{if(st.raf)cancelAnimationFrame(st.raf);}catch(_a){}try{if(st.ro)st.ro.disconnect();}catch(_ro){}
try{if(st.g)st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_g){}
try{if(st.ren){st.ren.dispose();if(st.ren.forceContextLoss)st.ren.forceContextLoss();}}catch(_r){}window._rwVSt=null;}
document.removeEventListener('keydown',_rvsKey,true);
setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},240);}
function _rvsKey(e){if(!document.getElementById('rcgVehStudio'))return;var st=window._rwVSt;if(!st)return;
if(e.key==='Escape'){vehStudioClose();return;}
var ae=document.activeElement;if(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName))return;
if(e.key==='ArrowDown'){e.preventDefault();_rvsSel(Math.min(st.list.length-1,st.idx+1));}
else if(e.key==='ArrowUp'){e.preventDefault();_rvsSel(Math.max(0,st.idx-1));}}
function _rvsSel(i){var st=window._rwVSt;if(!st||!st.list[i])return;_rcgStudioListClose();
if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes to "'+(st.edit.spec.name||'this vehicle')+'"?'))return;
st.edit=null;var ep=document.getElementById('vsEdit');if(ep)ep.className='st-edit';
st.idx=i;_rvsRender();_rvsLoad();_rvsRefShow();}
function _rvsCollapsed(){try{return JSON.parse(__LS.getItem('rcgVehGrpCollapsed')||'[]');}catch(_e){return [];}}
function vehStudioGrpToggle(name){var c=_rvsCollapsed(),i=c.indexOf(name);
if(i>=0)c.splice(i,1);else c.push(name);
try{__LS.setItem('rcgVehGrpCollapsed',JSON.stringify(c));}catch(_e){}
_rvsRender();}
function _rvsRender(){var st=window._rwVSt;if(!st)return;var h='',i,coll=_rvsCollapsed();
var counts={};
for(i=0;i<st.list.length;i++){var gq=st.list[i].grp||'Archetypes';counts[gq]=(counts[gq]||0)+1;}
function hd(name){var c=coll.indexOf(name)>=0;
return '<div class="st-grphd tog'+(c?' closed':'')+'" onclick="vehStudioGrpToggle(\''+_jsAttr(name)+'\')" title="'+(c?'Expand':'Collapse')+'"><span class="car">'+(c?'▸':'▾')+'</span><span class="gl">'+escapeHtml(name)+'</span><span class="n">'+(counts[name]||0)+'</span></div>';}
for(i=0;i<st.list.length;i++){var t=st.list[i],grp=t.grp||'Archetypes';
if(i===0||grp!==(st.list[i-1].grp||'Archetypes'))h+=hd(grp);
if(coll.indexOf(grp)>=0)continue;
var _sx=(t.kind==='base')?(' <span class="vs-sz">'+_vsScale(t.vtype).toFixed(2)+'&times;</span>'):'';
h+='<div class="st-item'+(i===st.idx?' on':'')+'" onclick="_rvsSel('+i+')"><span>'+(t.kind==='custom'?'★ ':'')+escapeHtml(t.label)+_sx+'</span></div>';}
document.getElementById('vsList').innerHTML=h;
var on=document.querySelector('#vsList .st-item.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'});}
function _rvsGL(){var st=window._rwVSt;if(!st||st.dead)return;try{
if(typeof THREE==='undefined'||typeof _D3==='undefined')throw new Error('no3d');
var cv=document.getElementById('vsCv'),wrap=cv.parentNode;
var W=wrap.clientWidth||700,H=wrap.clientHeight||480;
st.ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
st.ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));st.ren.setSize(W,H,false);
st.sc=new THREE.Scene();st.VS=0.8;var asp=W/H;
if(!_D3.aoTex&&typeof _d3aoTex==='function'){try{_D3.aoTex=_d3aoTex();}catch(_at){}}
st.cam=new THREE.OrthographicCamera(-st.VS*asp,st.VS*asp,st.VS,-st.VS,0.1,100);st.cam.position.set(1.15,0.85,1.15);st.cam.lookAt(0,0.08,0);
var _rig=_d3dayRig(st.sc,{dist:4});
cv.style.touchAction='none';
cv.addEventListener('pointerdown',function(e){st.drag={x:e.clientX,r:(st.cmp&&st.holder)?st.holder.rotation.y:(st.g?st.g.rotation.y:0)};try{cv.setPointerCapture(e.pointerId);}catch(_p){}});
cv.addEventListener('pointermove',function(e){
if(st.cmp){if(st.drag&&st.holder){st.holder.rotation.y=st.drag.r+(e.clientX-st.drag.x)*0.006;_rvsCompareLabels();}return;}
if(st.drag&&st.g)st.g.rotation.y=st.drag.r+(e.clientX-st.drag.x)*0.012;});
window.addEventListener('pointerup',function(){if(window._rwVSt)window._rwVSt.drag=null;});
cv.addEventListener('wheel',function(e){e.preventDefault();
if(st.cmp){st.cmpZoom=Math.max(0.4,Math.min(4,(st.cmpZoom||1)*(e.deltaY>0?0.92:1.08)));
st.cam.zoom=st.cmpZoom;st.cam.updateProjectionMatrix();_rvsCompareLabels();return;}
st.zoom=Math.max(0.5,Math.min(3,st.zoom*(e.deltaY>0?0.92:1.08)));st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();},{passive:false});
var RO=window.ResizeObserver;
if(RO){st.ro=new RO(function(){if(st.dead||!st.ren||!st.cam)return;
var Wn=Math.max(50,wrap.clientWidth||W),Hn=Math.max(50,wrap.clientHeight||H);
st.ren.setSize(Wn,Hn,false);var aspN=Wn/Hn;
if(st.cmp){_rvsCompareFit();return;}
if(_rwTurnFit(st,aspN))return;
st.cam.left=-st.VS*aspN;st.cam.right=st.VS*aspN;st.cam.top=st.VS;st.cam.bottom=-st.VS;
st.cam.updateProjectionMatrix();});
st.ro.observe(wrap);}
(function loop(){if(st.dead)return;st.raf=requestAnimationFrame(loop);if(st.g&&!st.drag)st.g.rotation.y+=0.004;st.ren.render(st.sc,st.cam);})();
_rvsLoad();
}catch(_e){var n=document.getElementById('vsNote');if(n)n.textContent='3D preview needs WebGL.';}}
function _rvsLoad(){var st=window._rwVSt;if(!st||st.dead)return;
var editing=!!st.edit;var t=st.list[st.idx];if(!t)return;
var nm=editing?((st.edit.spec.name||'Custom vehicle')+(st.edit.dirty?' *':'')):t.label;
var ne=document.getElementById('vsName');if(ne)ne.textContent=nm;
var eb=document.getElementById('vsEditBtn');if(eb)eb.textContent=editing?'✕ Close editor':'🎨 Customize';
_rvsSizeUI();
if(st.cmp)return;
try{
var keepRot=(st.g&&st.g.rotation)?st.g.rotation.y:0;
if(st.holder&&st.sc){try{st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_d){}st.sc.remove(st.holder);st.holder=null;st.g=null;}
var g=null;
if(editing){try{g=_rwBuildVehicle(st.edit.spec);}catch(_be){g=null;}}
else if(t.kind==='custom'){try{g=_rwBuildVehicle(_rwVS(t.id));}catch(_ce){g=null;}}
else{try{g=_d3vehicle(t.vtype,0xd23b3b,1.0);}catch(_se){g=null;}}
var n=0;if(g)g.traverse(function(o){if(o.isMesh)n+=(o.isInstancedMesh&&o.count)?o.count:1;});
var mb=document.getElementById('vsMesh');if(mb){mb.textContent=n.toLocaleString()+' meshes';mb.className='st-badge';}
st.turn=null;
if(g&&st.sc){var T=window.THREE,bb=_d3solidBB(g,T);var ctr=bb.getCenter(new T.Vector3()),szv=bb.getSize(new T.Vector3());
var maxd=Math.max(szv.x,szv.y,szv.z)||1,k=0.62/maxd;
g.scale.setScalar(k);g.position.set(-ctr.x*k,-bb.min.y*k,-ctr.z*k);
var holder=new T.Group();holder.add(g);holder.rotation.y=keepRot;st.sc.add(holder);st.holder=holder;st.g=holder;
st.turn={x:szv.x*k,y:szv.y*k,z:szv.z*k};_rwTurnFit(st);}
}catch(_le){}}
function _rvsSizeUI(){var st=window._rwVSt;if(!st)return;
var t=st.list[st.idx],wrap=document.getElementById('vsSizeWrap');
var sl=document.getElementById('vsSize'),vv=document.getElementById('vsSizeV');
if(!wrap||!sl||!vv)return;
var base=(t&&t.kind==='base');
wrap.style.display=base?'':'none';
if(!base)return;
var v=_vsScale(t.vtype);sl.value=v;
var car=_vsScale('car')||1;
vv.innerHTML=v.toFixed(2)+'&times;'+(t.vtype!=='car'?(' <i>('+(v/car).toFixed(1)+' cars)</i>'):'')
+(_vsScaleIsCustom(t.vtype)?' <s>edited</s>':'');}
function vehStudioSize(v){var st=window._rwVSt;if(!st)return;var t=st.list[st.idx];
if(!t||t.kind!=='base')return;
_vsScaleSet(t.vtype,parseFloat(v));_rvsSizeUI();_rvsRender();
if(st.cmp)_rvsCompareBuild();}
function vehStudioSizeReset(){var st=window._rwVSt;if(!st)return;var t=st.list[st.idx];
if(!t||t.kind!=='base')return;
_vsScaleSet(t.vtype,null);_rvsSizeUI();_rvsRender();
if(st.cmp)_rvsCompareBuild();}
function vehStudioCompare(){var st=window._rwVSt;if(!st)return;
st.cmp=!st.cmp;
var b=document.getElementById('vsCmpBtn');if(b){b.textContent=st.cmp?'✕ Close compare':'📏 Compare sizes';b.classList.toggle('on',!!st.cmp);}
var lab=document.getElementById('vsCmpLabels');
if(!st.cmp){if(lab&&lab.parentNode)lab.parentNode.removeChild(lab);
var sd=document.getElementById('vsSide');if(sd&&sd.dataset.wasOn){sd.className=sd.dataset.wasOn;delete sd.dataset.wasOn;}
st.cmpZoom=1;st.cam.zoom=1;st.cam.updateProjectionMatrix();
var cvz=document.getElementById('vsCv');if(cvz&&st.cam){var Wz=cvz.clientWidth||700,Hz=cvz.clientHeight||480,az=Wz/Hz;
st.cam.position.set(1.15,0.85,1.15);st.cam.lookAt(0,0.08,0);
st.cam.left=-st.VS*az;st.cam.right=st.VS*az;st.cam.top=st.VS;st.cam.bottom=-st.VS;st.cam.updateProjectionMatrix();}
_rvsLoad();return;}
_rvsCompareBuild();}
function _rvsCompareBuild(){var st=window._rwVSt;if(!st||st.dead||!st.sc)return;try{
var T=window.THREE;
if(st.holder){try{st.holder.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_d){}st.sc.remove(st.holder);st.holder=null;st.g=null;}
var items=[],i;
for(i=0;i<st.list.length;i++){var t=st.list[i];if(t.kind==='base')items.push(t);}
items.sort(function(a,b){return _vsScale(a.vtype)-_vsScale(b.vtype);});
var built=[],PAL=[0xd23b3b,0x2f6fb0,0x37ae46,0xf2c230,0x8a4fd0,0xef6aa0,0x39c8c8,0xf0812e],tot=0;
for(i=0;i<items.length;i++){
var L=_vsScale(items[i].vtype),g=null;
try{g=_d3vehicle(items[i].vtype,PAL[i%PAL.length],L);}catch(_e){g=null;}
if(!g)continue;
var bb=new T.Box3().setFromObject(g),sz=bb.getSize(new T.Vector3()),ctr=bb.getCenter(new T.Vector3());
g.position.x-=ctr.x;g.position.z-=ctr.z;g.position.y-=bb.min.y;
built.push({g:g,w:sz.x,d:sz.z,h:sz.y,label:items[i].label,mult:L});tot+=sz.x;
}
if(!built.length)return;
var ROWS=Math.max(1,Math.min(5,Math.round(Math.sqrt(built.length/2.2)))),GAPX=0.22;
var target=(tot+GAPX*built.length)/ROWS,rows=[],cur=[],cw=0;
for(i=0;i<built.length;i++){
if(cur.length&&cw+built[i].w>target&&rows.length<ROWS-1){rows.push({items:cur,w:cw});cur=[];cw=0;}
cur.push(built[i]);cw+=built[i].w+GAPX;
}
if(cur.length)rows.push({items:cur,w:cw});
var holder=new T.Group(),z=0,maxW=0,placed=[];
for(var r=0;r<rows.length;r++){
var row=rows[r],rd=0,rh=0,x=-row.w/2;
if(row.w>maxW)maxW=row.w;
for(i=0;i<row.items.length;i++){var it=row.items[i];
var wrapG=new T.Group();wrapG.add(it.g);
wrapG.position.set(x+it.w/2,0,z);
holder.add(wrapG);
placed.push({x:wrapG.position.x,z:z,w:it.w,label:it.label,mult:it.mult});
x+=it.w+GAPX;if(it.d>rd)rd=it.d;if(it.h>rh)rh=it.h;
}
var adv=rd*0.5+rh*1.15+0.42;
for(i=0;i<row.items.length;i++)placed[placed.length-row.items.length+i].zLab=z+rd*0.5+0.26;
z+=adv;
}
var depth=Math.max(0.6,z);
holder.children.forEach(function(c){c.position.z-=depth/2;});
for(i=0;i<placed.length;i++){placed[i].z-=depth/2;placed[i].zLab=(placed[i].zLab||placed[i].z)-depth/2;}
try{var gm=new T.Mesh(new T.BoxGeometry(maxW+GAPX*2,0.012,depth+0.8),_mat(0x8fae7a,{r:0.95}));
gm.position.set(0,-0.006,0);holder.add(gm);}catch(_gm){}
st.sc.add(holder);st.holder=holder;st.g=null;
st.cmpPlaced=placed;st.cmpW=maxW;st.cmpD=depth;
var sd=document.getElementById('vsSide');
if(sd){if(sd.dataset.wasOn==null)sd.dataset.wasOn=sd.className;sd.className='st-side';}
_rvsCompareFit();
}catch(_e){}}
function _rvsCompareFit(){var st=window._rwVSt;if(!st||!st.cam||!st.cmpW)return;
var cv=document.getElementById('vsCv');if(!cv)return;
var W=cv.clientWidth||700,H=cv.clientHeight||480,asp=W/H;
var span=Math.max(st.cmpW,0.5);
var dist=Math.max(span,st.cmpD*2);
st.cam.position.set(0,dist*1.15,dist*0.48);st.cam.lookAt(0,0.10,0);
var needH=(st.cmpD*0.62)+1.1,needW=span*0.56;
var halfW=Math.max(needW,needH*asp),halfH=halfW/asp;
st.cam.left=-halfW;st.cam.right=halfW;st.cam.top=halfH;st.cam.bottom=-halfH;
st.cam.zoom=st.cmpZoom||1;st.cam.updateProjectionMatrix();
_rvsCompareLabels();}
function _rvsCompareLabels(){var st=window._rwVSt;if(!st||!st.cmp||!st.cmpPlaced)return;
var cv=document.getElementById('vsCv');if(!cv||!cv.parentNode)return;
var lab=document.getElementById('vsCmpLabels');
if(!lab){lab=document.createElement('div');lab.id='vsCmpLabels';cv.parentNode.appendChild(lab);}
st.cam.updateMatrixWorld(true);
if(st.holder)st.holder.updateMatrixWorld(true);
var T=window.THREE,W=cv.clientWidth||700,H=cv.clientHeight||480,h='',v=new T.Vector3();
for(var i=0;i<st.cmpPlaced.length;i++){var p=st.cmpPlaced[i];
v.set(p.x,0,(p.zLab!=null?p.zLab:p.z));
if(st.holder)v.applyMatrix4(st.holder.matrixWorld);
v.project(st.cam);
var px=(v.x*0.5+0.5)*W,py=(-v.y*0.5+0.5)*H;
if(px<-60||px>W+60||py<-40||py>H+40)continue;
h+='<span style="left:'+px.toFixed(1)+'px;top:'+py.toFixed(1)+'px">'+escapeHtml(p.label)+'<i>'+p.mult.toFixed(2)+'&times;</i></span>';}
lab.innerHTML=h;}
function vehStudioNew(){var st=window._rwVSt;if(!st)return;if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes?'))return;
var t=st.list[st.idx];var vtype='car';
if(t){if(t.kind==='base')vtype=t.vtype;else{var sp0=_rwVS(t.id);if(sp0)vtype=sp0.vtype;}}
st.edit={id:null,spec:_rwVSDefault(vtype),orig:null,dirty:true};vehStudioPanel();_rvsLoad();}
function vehStudioEdit(){var st=window._rwVSt;if(!st)return;
if(st.edit){if(st.edit.dirty&&!confirm('Discard unsaved changes?'))return;st.edit=null;var ep0=document.getElementById('vsEdit');if(ep0)ep0.className='st-edit';_rvsLoad();return;}
var t=st.list[st.idx];if(!t)return;
if(t.kind==='custom'){var sp=_rwVS(t.id);if(!sp)return;
st.edit={id:t.id,spec:JSON.parse(JSON.stringify(sp)),orig:JSON.parse(JSON.stringify(sp)),dirty:false};
}else{st.edit={id:null,spec:_rwVSDefault(t.vtype),orig:null,dirty:true};}
vehStudioPanel();_rvsLoad();}
function vehStudioPanel(){var st=window._rwVSt;if(!st||!st.edit)return;
function cl(v){return _rwHex(v);}
var sp=st.edit.spec;var fixed=!!_VS_FIXED_LIVERY[sp.vtype];
var h='<h4>Vehicle</h4>'
+'<div class="ed-row"><label>Name</label><input type="text" id="vsNameF" value="'+String(sp.name||'').replace(/"/g,'&quot;')+'"></div>'
+'<div class="ed-row"><label>Archetype</label><select id="vsTypeF">';
for(var vi=0;vi<_VS_TYPE_LIST.length;vi++){var vk=_VS_TYPE_LIST[vi];h+='<option value="'+vk+'"'+(sp.vtype===vk?' selected':'')+'>'+_VS_TYPE_LABELS[vk]+'</option>';}
h+='</select></div>'
+'<h4>Color</h4>';
if(fixed)h+='<div style="font-size:10.5px;color:#8a8a84;padding:4px 2px">This archetype has a fixed service livery - color can\'t be changed.</div>';
else h+='<div class="ed-row"><label>Body</label><input type="color" id="vsColorF" value="'+cl(sp.color!=null?sp.color:0xd23b3b)+'"></div>';
h+='<h4>Size</h4>'
+'<div class="ed-row"><label>Length</label><input type="range" id="vsLenF" min="0.6" max="1.8" step="0.05" value="'+(sp.lenScale!=null?sp.lenScale:1)+'"><span id="vsLenN" style="font-size:10.5px;color:#8a8a84;width:34px;text-align:right">'+(sp.lenScale!=null?sp.lenScale:1).toFixed(2)+'×</span></div>'
+'<div class="ed-actions">'
+'<button type="button" class="st-btn primary" onclick="vehStudioSave()">💾 Save</button>'
+'<button type="button" class="st-btn" onclick="vehStudioRevert()">↺ Revert</button>'
+'<button type="button" class="st-btn" id="vsDelB" style="color:#b5722a"></button>'
+'</div>';
var ep=document.getElementById('vsEdit');ep.innerHTML=h;ep.className='st-edit on';
ep.oninput=vehStudioInput;ep.onchange=vehStudioInput;
var delB=document.getElementById('vsDelB');
delB.textContent='🗑 Delete';delB.onclick=vehStudioDelete;delB.style.display=st.edit.id?'':'none';}
function vehStudioInput(){var st=window._rwVSt;if(!st||!st.edit)return;var sp=st.edit.spec;
var nmEl=document.getElementById('vsNameF');if(nmEl)sp.name=nmEl.value;
var tyEl=document.getElementById('vsTypeF');var reflow=false;
if(tyEl&&tyEl.value!==sp.vtype){sp.vtype=tyEl.value;reflow=true;}
var clEl=document.getElementById('vsColorF');if(clEl&&!_VS_FIXED_LIVERY[sp.vtype])sp.color=_rwInt(clEl.value);
var lnEl=document.getElementById('vsLenF');if(lnEl){sp.lenScale=parseFloat(lnEl.value)||1;var ln=document.getElementById('vsLenN');if(ln)ln.textContent=sp.lenScale.toFixed(2)+'×';}
st.edit.dirty=true;
if(reflow){vehStudioPanel();_rvsRefShow();}
_rvsSched();}
var _rwVsEdT=0;function _rvsSched(){if(_rwVsEdT)clearTimeout(_rwVsEdT);_rwVsEdT=setTimeout(function(){_rwVsEdT=0;_rvsLoad();},130);}
function vehStudioSave(){var st=window._rwVSt;if(!st||!st.edit)return;var sp=st.edit.spec;
if(!sp.name||!sp.name.trim()){alert('Give the vehicle a name first.');return;}
var id=st.edit.id||('vs_'+Date.now().toString(36));
_rwVSSave(id,sp);_rwVSRegister(id);
st.edit.id=id;st.edit.orig=JSON.parse(JSON.stringify(sp));st.edit.dirty=false;
st.list=vehStudioList();for(var i=0;i<st.list.length;i++)if(st.list[i].kind==='custom'&&st.list[i].id===id){st.idx=i;break;}
_rvsRender();_rvsLoad();
var n=document.getElementById('vsNote');if(n){n.textContent='Saved — "'+(sp.name||'it')+'" will now show up in the road traffic mix.';setTimeout(function(){if(n)n.textContent='';},6000);}}
function vehStudioRevert(){var st=window._rwVSt;if(!st||!st.edit)return;
if(st.edit.orig){st.edit.spec=JSON.parse(JSON.stringify(st.edit.orig));st.edit.dirty=false;vehStudioPanel();}
else{st.edit=null;var ep=document.getElementById('vsEdit');if(ep)ep.className='st-edit';}
_rvsLoad();}
function vehStudioDelete(){var st=window._rwVSt;if(!st||!st.edit||!st.edit.id)return;
if(!confirm('Delete "'+(st.edit.spec.name||'this vehicle')+'"?'))return;
var id=st.edit.id;_rwVSDel(id);_rwVSUnregister(id);
st.edit=null;var ep=document.getElementById('vsEdit');if(ep)ep.className='st-edit';
st.list=vehStudioList();st.idx=0;_rvsRender();_rvsLoad();}
setTimeout(function(){try{var a=_rwVSAll(),k;for(k in a)if(a.hasOwnProperty(k))_rwVSRegister(k);}catch(_e){}},260);
var _TS_ROLE_LABELS={L:'Locomotive',tender:'Tender',pass:'Passenger',metro:'Metro Car',box:'Boxcar',tank:'Tank Car',hopper:'Hopper Car',gond:'Gondola',dd:'Double-Deck',eloco:'Electric Loco',hsL:'High-Speed Lead',hs:'High-Speed Car',emuL:'EMU Lead',emu:'EMU Car'};
var _TS_ROLE_ICON={L:'🚂',tender:'🛢️',pass:'🚃',metro:'🚇',box:'📦',tank:'🛢️',hopper:'⛏️'};
function _rwTSAll(){try{return JSON.parse(__LS.getItem('rcgCustomTrains')||'{}');}catch(_e){return{};}}
function _rwTS(id){var s=_rwTSAll()[id];return (s&&!s.deleted)?s:null;}
function _rwTSSave(id,spec){var a=_rwTSAll();a[id]=spec;try{__LS.setItem('rcgCustomTrains',JSON.stringify(a));}catch(_e){}}
function _rwTSDel(id){var a=_rwTSAll();if(!a.hasOwnProperty(id))return;a[id]={deleted:1};try{__LS.setItem('rcgCustomTrains',JSON.stringify(a));}catch(_e){}}
function _rwTSGhost(id){return {n:'(deleted)',tsId:null,delId:id,custom:1,body:'#888888',roof:'#888888',trim:'#888888',win:'#333333',seq:['pass']};}
function _rwTSDefault(seed){seed=seed||{};
return {name:(seed.n?seed.n+' Custom':'My Train'),body:seed.body||'#2f6fb0',roof:seed.roof||'#e2e8ee',trim:seed.trim||'#f2c14e',win:seed.win||'#bfe0f5',seq:(seed.seq&&seed.seq.length)?seed.seq.slice():['L','pass','pass','pass']};}
function _rwBuildTrainPreview(spec){spec=spec||{};try{
var T=window.THREE,seq=(spec.seq&&spec.seq.length)?spec.seq:['L'];
var g=new T.Group(),cx=0,anims=[];
for(var ci=0;ci<seq.length;ci++){
var car=_d3trainCar(spec,seq[ci],1,2.6,ci===0);if(!car)continue;
var cb=_d3solidBB(car,T);
car.position.x+=cx-cb.max.x;cx-=(cb.max.x-cb.min.x)+0.12;
g.add(car);
if(car.userData&&car.userData.steamAnim)anims.push(car.userData.steamAnim);
}
if(!g.children.length)return null;
g.userData.anims=anims;
return g;
}catch(_e){return null;}}
function _rwTSIdx(id){for(var i=0;i<DRIFT_TRAINS.length;i++)if(DRIFT_TRAINS[i]&&DRIFT_TRAINS[i].tsId===id)return i;return -1;}
function _rwTSRegister(id){try{var raw=_rwTSAll()[id];if(!raw)return -1;
var ix,t;
for(ix=0;ix<DRIFT_TRAINS.length;ix++){t=DRIFT_TRAINS[ix];if(t&&(t.tsId===id||t.delId===id||t.miss==='cust:'+id))break;}
if(raw.deleted){if(ix===DRIFT_TRAINS.length||DRIFT_TRAINS[ix].delId!==id)DRIFT_TRAINS[ix]=_rwTSGhost(id);return ix;}
var spec=raw;
var entry={n:spec.name||'Custom Train',tsId:id,custom:1,body:spec.body||'#2f6fb0',roof:spec.roof||'#e2e8ee',trim:spec.trim||'#f2c14e',win:spec.win||'#bfe0f5',seq:(spec.seq&&spec.seq.length)?spec.seq.slice():['L','pass']};
DRIFT_TRAINS[ix]=entry;
return ix;
}catch(_e){return -1;}}
function _rwTSUnregister(id){try{var ix=_rwTSIdx(id);if(ix<0)return;
DRIFT_TRAINS[ix]=_rwTSGhost(id);
}catch(_e){}}
var _TS_BASE_REFS={3:'assets/train-ref-amtrak.png',4:'assets/train-ref-freight.png'};
function _rwTrainRefGet(k){if(!k)return null;try{var v=_rwRefRead('rcgTrainRef_'+k);if(v)return v;}catch(_e){}
if(k.indexOf&&k.indexOf('base')===0){var ix=+String(k).slice(4);if(_TS_BASE_REFS[ix])return _TS_BASE_REFS[ix];}
return null;}
function trainStudioRef(inp){try{var f=inp.files&&inp.files[0];if(!f)return;var st=window._rwTSt;if(!st)return;
var t=st.list[st.idx];if(!t)return;var k=t.id||('base'+t.idx);
_rwRefAttach(f,'rcgTrainRef_'+k,null,_rtsRefShow,null);
inp.value='';}catch(_e){}}
function trainStudioRefClear(){try{var st=window._rwTSt;if(!st)return;var t=st.list[st.idx];if(!t)return;var k=t.id||('base'+t.idx);
_rwRefDrop('rcgTrainRef_'+k);_rtsRefShow();}catch(_e){}}
function _rtsRefShow(){var st=window._rwTSt;if(!st)return;var side=document.getElementById('tsSide');if(!side)return;
var t=st.list[st.idx];var k=t?(t.id||('base'+t.idx)):null;
var src=_rwTrainRefGet(k);
side.innerHTML=src?'<img src="'+src+'" alt="" onerror="this.parentNode.innerHTML=\'<span class=none>No reference photo yet.<br>📎 Attach one below to compare.</span>\'">':'<span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span>';}
function trainStudioList(){var out=[],i;
for(i=0;i<DRIFT_TRAINS.length;i++){var t=DRIFT_TRAINS[i];if(!t)continue;if(t.custom&&t.tsId==null)continue;
out.push({kind:t.custom?'custom':'base',idx:i,id:t.tsId,label:t.n||('Train '+i)});}
return out;}
function trainStudioOpen(){try{if(document.getElementById('rcgTrainStudio'))return;
var d=document.createElement('div');d.id='rcgTrainStudio';
d.innerHTML=''
+'<div class="st-head"><h2>🚂 Train Studio</h2><div class="st-swap" title="Switch studio"><button type="button" onclick="trainStudioClose();rcgStudioOpen();">🏗️ Buildings</button><button type="button" onclick="trainStudioClose();carStudioOpen();">🏎️ Cars</button><button type="button" onclick="trainStudioClose();vehStudioOpen();">🚚 Vehicles</button><button type="button" class="on">🚂 Trains</button><button type="button" onclick="trainStudioClose();boatStudioOpen();">⛵ Boats</button><button type="button" onclick="trainStudioClose();airStudioOpen();">✈️ Aircraft</button><button type="button" onclick="trainStudioClose();landStudioOpen();">⛰️ Landforms</button><button type="button" onclick="trainStudioClose();mineStudioOpen();">\u26cf\ufe0f Mining</button></div>'
+'<button type="button" class="st-listbtn" onclick="rcgStudioListTog()">☰ Trains</button>'
+'<button type="button" class="st-btn primary" onclick="trainStudioNew()">➕ New train</button>'
+'<span class="hint">drag spin · wheel zoom · ↑↓ walk list · Esc close</span>'
+'<button type="button" class="st-x" onclick="trainStudioClose()">✕</button></div>'
+'<div class="st-body"><div class="st-list" id="tsList"></div>'
+'<div class="st-main"><div class="st-canvasWrap"><canvas id="tsCv"></canvas><div id="tsTiles"></div></div>'
+'<div class="st-side on" id="tsSide"><span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span></div>'
+'<div class="st-edit" id="tsEdit"></div></div></div>'
+'<div class="st-foot"><span class="st-name" id="tsName">…</span><span class="st-badge" id="tsMesh">…</span>'
+'<button type="button" class="st-btn" data-fresh onclick="document.getElementById(\'tsFile\').click()">📎 Reference</button>'
+'<input type="file" id="tsFile" accept="image/*" style="display:none" onchange="trainStudioRef(this)">'
+'<button type="button" class="st-btn" onclick="trainStudioRefClear()">✖ Clear ref</button>'
+'<button type="button" class="st-btn" id="tsEditBtn" onclick="trainStudioEdit()">🎨 Customize</button>'
+'<span class="st-note" id="tsNote"></span></div>';
document.body.appendChild(d);
window._rwTSt={list:trainStudioList(),idx:0,ren:null,sc:null,cam:null,holder:null,g:null,raf:0,dead:false,zoom:1,edit:null};
document.addEventListener('keydown',_rtsKey,true);
_rtsRender();_rtsRefShow();
_rcgStudioListAuto();
setTimeout(_rtsGL,60);
}catch(_e){}}
function trainStudioClose(){var d=document.getElementById('rcgTrainStudio');if(!d)return;d.classList.add('bye');var st=window._rwTSt;
if(st){st.dead=true;try{if(st.raf)cancelAnimationFrame(st.raf);}catch(_a){}try{if(st.ro)st.ro.disconnect();}catch(_ro){}
try{if(st.g)st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_g){}
try{if(st.ren){st.ren.dispose();if(st.ren.forceContextLoss)st.ren.forceContextLoss();}}catch(_r){}window._rwTSt=null;}
document.removeEventListener('keydown',_rtsKey,true);
setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},240);}
function _rtsKey(e){if(!document.getElementById('rcgTrainStudio'))return;var st=window._rwTSt;if(!st)return;
if(e.key==='Escape'){trainStudioClose();return;}
var ae=document.activeElement;if(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName))return;
if(e.key==='ArrowDown'){e.preventDefault();_rtsSel(Math.min(st.list.length-1,st.idx+1));}
else if(e.key==='ArrowUp'){e.preventDefault();_rtsSel(Math.max(0,st.idx-1));}}
function _rtsSel(i){var st=window._rwTSt;if(!st||!st.list[i])return;_rcgStudioListClose();
if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes to "'+(st.edit.spec.name||'this train')+'"?'))return;
st.edit=null;var ep=document.getElementById('tsEdit');if(ep)ep.className='st-edit';
st.idx=i;_rtsRender();_rtsLoad();_rtsRefShow();}
function _rtsCollapsed(){try{return JSON.parse(__LS.getItem('rcgTrainGrpCollapsed')||'[]');}catch(_e){return [];}}
function trainStudioGrpToggle(name){var c=_rtsCollapsed(),i=c.indexOf(name);
if(i>=0)c.splice(i,1);else c.push(name);
try{__LS.setItem('rcgTrainGrpCollapsed',JSON.stringify(c));}catch(_e){}
_rtsRender();}
function _rtsRender(){var st=window._rwTSt;if(!st)return;var h='',i,coll=_rtsCollapsed();
var counts={'Trains':0,'My trains':0};
for(i=0;i<st.list.length;i++)counts[st.list[i].kind==='custom'?'My trains':'Trains']++;
function hd(name){var c=coll.indexOf(name)>=0;
return '<div class="st-grphd tog'+(c?' closed':'')+'" onclick="trainStudioGrpToggle(\''+_jsAttr(name)+'\')" title="'+(c?'Expand':'Collapse')+'"><span class="car">'+(c?'▸':'▾')+'</span><span class="gl">'+name+'</span><span class="n">'+counts[name]+'</span></div>';}
for(i=0;i<st.list.length;i++){var t=st.list[i],grp=t.kind==='custom'?'My trains':'Trains';
if(i===0)h+=hd('Trains');
else if(t.kind==='custom'&&st.list[i-1].kind==='base')h+=hd('My trains');
if(coll.indexOf(grp)>=0)continue;
h+='<div class="st-item'+(i===st.idx?' on':'')+'" onclick="_rtsSel('+i+')"><span>'+(t.kind==='custom'?'★ ':'')+escapeHtml(t.label)+'</span></div>';}
document.getElementById('tsList').innerHTML=h;
var on=document.querySelector('#tsList .st-item.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'});}
function _rtsGL(){var st=window._rwTSt;if(!st||st.dead)return;try{
if(typeof THREE==='undefined'||typeof _D3==='undefined')throw new Error('no3d');
var cv=document.getElementById('tsCv'),wrap=cv.parentNode;
var W=wrap.clientWidth||700,H=wrap.clientHeight||480;
st.ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
st.ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));st.ren.setSize(W,H,false);
st.sc=new THREE.Scene();st.VS=0.8;var asp=W/H;
if(!_D3.aoTex&&typeof _d3aoTex==='function'){try{_D3.aoTex=_d3aoTex();}catch(_at){}}
st.cam=new THREE.OrthographicCamera(-st.VS*asp,st.VS*asp,st.VS,-st.VS,0.1,100);st.cam.position.set(1.15,0.85,1.15);st.cam.lookAt(0,0.08,0);
var _rig=_d3dayRig(st.sc,{dist:4});
cv.style.touchAction='none';
cv.addEventListener('pointerdown',function(e){st.drag={x:e.clientX,r:st.g?st.g.rotation.y:0};try{cv.setPointerCapture(e.pointerId);}catch(_p){}});
cv.addEventListener('pointermove',function(e){if(!st.drag)return;var _ry9=st.drag.r+(e.clientX-st.drag.x)*0.012;if(st.g)st.g.rotation.y=_ry9;if(st.tiles)for(var _td9=0;_td9<st.tiles.length;_td9++)st.tiles[_td9].h.rotation.y=_ry9;});
window.addEventListener('pointerup',function(){if(window._rwTSt)window._rwTSt.drag=null;});
cv.addEventListener('wheel',function(e){e.preventDefault();st.zoom=Math.max(0.5,Math.min(3,st.zoom*(e.deltaY>0?0.92:1.08)));if(st._layout)st._layout();else{st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();}},{passive:false});
st.W=W;st.H=H;st.hT=0;
st._layout=function(){if(!st.ren||!st.cam)return;
var Wn=st.W,Hn=st.H,nT=(st.tiles&&st.tiles.length)||0;
st.hT=nT?Math.max(90,Math.round(Hn*0.40)):0;
var tl9=document.getElementById('tsTiles');if(tl9)tl9.style.height=st.hT+'px';
var aspM=Wn/Math.max(1,Hn-st.hT),VM=Math.max(st.VS,(st.reach||0)/(0.94*aspM));
st.cam.left=-VM*aspM;st.cam.right=VM*aspM;st.cam.top=VM;st.cam.bottom=-VM;st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();
if(nT){var tw9=Wn/nT,aT=tw9/Math.max(1,st.hT);
for(var _tc9=0;_tc9<nT;_tc9++){var t9=st.tiles[_tc9],c9=t9.cam;
var tVS=Math.max((t9.sz?t9.sz.y:0.74)*0.60,((t9.sz?t9.sz.x:1.5)*0.5+0.07)/Math.max(aT,0.01));
c9.left=-tVS*aT;c9.right=tVS*aT;c9.top=tVS;c9.bottom=-tVS;c9.zoom=st.zoom;c9.updateProjectionMatrix();}}};
var RO=window.ResizeObserver;
if(RO){st.ro=new RO(function(){if(st.dead||!st.ren||!st.cam)return;
st.W=Math.max(50,wrap.clientWidth||W);st.H=Math.max(50,wrap.clientHeight||H);
st.ren.setSize(st.W,st.H,false);st._layout();});
st.ro.observe(wrap);}
(function loop(){if(st.dead)return;st.raf=requestAnimationFrame(loop);
if(!st.drag){if(st.g)st.g.rotation.y+=0.004;if(st.tiles)for(var _tr9=0;_tr9<st.tiles.length;_tr9++)st.tiles[_tr9].h.rotation.y+=0.004;}
if(st.anims&&st.anims.length){var _t9=performance.now()*0.001;for(var _ai=0;_ai<st.anims.length;_ai++)try{st.anims[_ai](_t9*0.7,_t9);}catch(_ae){}}
var nT9=(st.tiles&&st.tiles.length)||0;
if(nT9){st.ren.setScissorTest(true);
st.ren.setViewport(0,st.hT,st.W,st.H-st.hT);st.ren.setScissor(0,st.hT,st.W,st.H-st.hT);st.ren.render(st.sc,st.cam);
var tw8=st.W/nT9;
for(var _tv9=0;_tv9<nT9;_tv9++){var x8=Math.round(_tv9*tw8),w8=Math.round((_tv9+1)*tw8)-x8;
st.ren.setViewport(x8,0,w8,st.hT);st.ren.setScissor(x8,0,w8,st.hT);st.ren.render(st.sc,st.tiles[_tv9].cam);}
st.ren.setScissorTest(false);st.ren.setViewport(0,0,st.W,st.H);}
else st.ren.render(st.sc,st.cam);})();
_rtsLoad();
}catch(_e){var n=document.getElementById('tsNote');if(n)n.textContent='3D preview needs WebGL.';}}
function _rtsLoad(){var st=window._rwTSt;if(!st||st.dead)return;
var editing=!!st.edit;var t=st.list[st.idx];if(!t)return;
var nm=editing?((st.edit.spec.name||'Custom train')+(st.edit.dirty?' *':'')):t.label;
var ne=document.getElementById('tsName');if(ne)ne.textContent=nm;
var eb=document.getElementById('tsEditBtn');if(eb)eb.textContent=editing?'✕ Close editor':'🎨 Customize';
try{
var keepRot=(st.g&&st.g.rotation)?st.g.rotation.y:0;
if(st.holder&&st.sc){try{st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_d){}st.sc.remove(st.holder);st.holder=null;st.g=null;}
if(st.tiles&&st.sc){st.tiles.forEach(function(tl9){try{tl9.h.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_d2){}st.sc.remove(tl9.h);});}
st.tiles=null;
var g=null,spec9=editing?st.edit.spec:DRIFT_TRAINS[t.idx];
try{g=_rwBuildTrainPreview(spec9);st.err=null;}catch(_be){g=null;st.err=(_be&&(_be.message||_be))+'';}
var n=0;if(g)g.traverse(function(o){if(o.isMesh)n+=(o.isInstancedMesh&&o.count)?o.count:1;});
var mb=document.getElementById('tsMesh');
if(mb&&st.err){mb.textContent='could not build: '+st.err;mb.className='st-badge bad';}
else if(mb){mb.textContent=n.toLocaleString()+' meshes';mb.className='st-badge';}
st.anims=(g&&g.userData&&(g.userData.anims||(g.userData.steamAnim?[g.userData.steamAnim]:null)))||null;
if(g&&st.sc){var T=window.THREE,bb=_d3solidBB(g,T);
var ctr=bb.getCenter(new T.Vector3()),szv=bb.getSize(new T.Vector3());
var k=Math.min(0.62/Math.max(szv.y,szv.z,0.001),1.85/Math.max(szv.x,0.001));
g.scale.setScalar(k);g.position.set(-ctr.x*k,-bb.min.y*k,-ctr.z*k);st.reach=0.5*Math.sqrt(szv.x*szv.x+szv.z*szv.z)*k;
var holder=new T.Group();holder.add(g);holder.rotation.y=keepRot;st.sc.add(holder);st.holder=holder;st.g=holder;
try{
var seq9=(spec9&&spec9.seq&&spec9.seq.length)?spec9.seq:['L'];
var _roles9=[{role:seq9[0],front:true,label:(seq9[0]==='L')?'Engine':((_TS_ROLE_LABELS[seq9[0]]||seq9[0])+' · lead')}],_seen9={};
for(var _ri9=1;_ri9<seq9.length;_ri9++){var rk9=seq9[_ri9];if(_seen9[rk9])continue;_seen9[rk9]=1;_roles9.push({role:rk9,front:false,label:_TS_ROLE_LABELS[rk9]||rk9});}
st.tiles=[];
for(var _ti9=0;_ti9<_roles9.length;_ti9++){
var car9=_d3trainCar(spec9,_roles9[_ti9].role,1,2.6,_roles9[_ti9].front);if(!car9)continue;
var bb9=_d3solidBB(car9,T),ctr9=bb9.getCenter(new T.Vector3()),sz9=bb9.getSize(new T.Vector3());
var k9=Math.min(1.5/Math.max(sz9.x,0.001),0.74/Math.max(sz9.y,0.001),0.92/Math.max(sz9.z,0.001));
car9.scale.setScalar(k9);car9.position.set(-ctr9.x*k9,-bb9.min.y*k9,-ctr9.z*k9);
var hold9=new T.Group();hold9.add(car9);hold9.position.set(1000+_ti9*40,0,0);hold9.rotation.y=keepRot;st.sc.add(hold9);
var n9=0;car9.traverse(function(o){if(o.isMesh)n9++;});
var cam9=new T.OrthographicCamera(-1,1,1,-1,0.1,100);
cam9.position.set(1000+_ti9*40+1.15,0.92,1.15);cam9.lookAt(1000+_ti9*40,0.3,0);
st.tiles.push({h:hold9,cam:cam9,label:_roles9[_ti9].label,n:n9,sz:{x:sz9.x*k9,y:sz9.y*k9}});
if(car9.userData&&car9.userData.steamAnim)(st.anims=st.anims||[]).push(car9.userData.steamAnim);
}
var tl8=document.getElementById('tsTiles');
if(tl8)tl8.innerHTML=st.tiles.map(function(x9){return '<div class="ts-tile"><b>'+escapeHtml(x9.label)+' · '+x9.n.toLocaleString()+'</b></div>';}).join('');
}catch(_tt9){st.tiles=null;}
if(st._layout)st._layout();}
}catch(_le){}}
function trainStudioNew(){var st=window._rwTSt;if(!st)return;if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes?'))return;
var t=st.list[st.idx];var seed=t?DRIFT_TRAINS[t.idx]:null;
st.edit={id:null,spec:_rwTSDefault(seed),orig:null,dirty:true};trainStudioPanel();_rtsLoad();}
function trainStudioEdit(){var st=window._rwTSt;if(!st)return;
if(st.edit){if(st.edit.dirty&&!confirm('Discard unsaved changes?'))return;st.edit=null;var ep0=document.getElementById('tsEdit');if(ep0)ep0.className='st-edit';_rtsLoad();return;}
var t=st.list[st.idx];if(!t)return;
if(t.kind==='custom'){var sp=_rwTS(t.id);if(!sp)return;
st.edit={id:t.id,spec:JSON.parse(JSON.stringify(sp)),orig:JSON.parse(JSON.stringify(sp)),dirty:false};
}else{st.edit={id:null,spec:_rwTSDefault(DRIFT_TRAINS[t.idx]),orig:null,dirty:true};}
trainStudioPanel();_rtsLoad();}
function trainStudioPanel(){var st=window._rwTSt;if(!st||!st.edit)return;
var sp=st.edit.spec;
var h='<h4>Train</h4>'
+'<div class="ed-row"><label>Name</label><input type="text" id="tsNameF" value="'+String(sp.name||'').replace(/"/g,'&quot;')+'"></div>'
+'<h4>Livery</h4>'
+'<div class="ed-row"><label>Body</label><input type="color" id="tsBodyF" value="'+(sp.body||'#2f6fb0')+'"></div>'
+'<div class="ed-row"><label>Roof</label><input type="color" id="tsRoofF" value="'+(sp.roof||'#e2e8ee')+'"></div>'
+'<div class="ed-row"><label>Trim</label><input type="color" id="tsTrimF" value="'+(sp.trim||'#f2c14e')+'"></div>'
+'<div class="ed-row"><label>Windows</label><input type="color" id="tsWinF" value="'+(sp.win||'#bfe0f5')+'"></div>'
+'<h4>Consist</h4>';
var seq=sp.seq||[];
for(var ci=0;ci<seq.length;ci++){var rk=seq[ci];
h+='<div class="ed-prop"><span class="pi">'+(_TS_ROLE_ICON[rk]||'🚃')+'</span><span style="flex:1">'+(_TS_ROLE_LABELS[rk]||rk)+'</span>'
+'<button type="button" class="px2"'+(ci===0?' disabled style="opacity:.3"':' onclick="trainStudioMoveCar('+ci+',-1)"')+' title="Move up">↑</button>'
+'<button type="button" class="px2"'+(ci===seq.length-1?' disabled style="opacity:.3"':' onclick="trainStudioMoveCar('+ci+',1)"')+' title="Move down">↓</button>'
+'<button type="button" class="px2" onclick="trainStudioRemoveCar('+ci+')" title="Remove">✕</button></div>';}
h+='<div class="ed-row"><select id="tsAddRoleF">';
for(var rk2 in _TS_ROLE_LABELS)h+='<option value="'+rk2+'">'+_TS_ROLE_LABELS[rk2]+'</option>';
h+='</select><button type="button" class="st-btn" onclick="trainStudioAddCar()">➕ Add car</button></div>';
h+='<h4>Use on track</h4>'
+'<div class="ed-row"><button type="button" class="st-btn" id="tsUse1B" onclick="trainStudioUse(1)" title="'+(st.edit.id?'Set this as the Track 1 train':'Save first to use this train on a track')+'">🚂 Set as Track 1</button></div>'
+'<div class="ed-row"><button type="button" class="st-btn" id="tsUse2B" onclick="trainStudioUse(2)" title="'+(st.edit.id?'Set this as the Track 2 train':'Save first to use this train on a track')+'">🚂 Set as Track 2</button></div>'
+'<div class="ed-actions">'
+'<button type="button" class="st-btn primary" onclick="trainStudioSave()">💾 Save</button>'
+'<button type="button" class="st-btn" onclick="trainStudioRevert()">↺ Revert</button>'
+'<button type="button" class="st-btn" id="tsDelB" style="color:#b5722a"></button>'
+'</div>';
var ep=document.getElementById('tsEdit');ep.innerHTML=h;ep.className='st-edit on';
ep.oninput=trainStudioInput;ep.onchange=trainStudioInput;
var delB=document.getElementById('tsDelB');
delB.textContent='🗑 Delete';delB.onclick=trainStudioDelete;delB.style.display=st.edit.id?'':'none';
var u1=document.getElementById('tsUse1B'),u2=document.getElementById('tsUse2B');
if(u1)u1.disabled=!st.edit.id;if(u2)u2.disabled=!st.edit.id;}
function trainStudioInput(){var st=window._rwTSt;if(!st||!st.edit)return;var sp=st.edit.spec;
var nmEl=document.getElementById('tsNameF');if(nmEl)sp.name=nmEl.value;
var bEl=document.getElementById('tsBodyF');if(bEl)sp.body=bEl.value;
var rEl=document.getElementById('tsRoofF');if(rEl)sp.roof=rEl.value;
var tEl=document.getElementById('tsTrimF');if(tEl)sp.trim=tEl.value;
var wEl=document.getElementById('tsWinF');if(wEl)sp.win=wEl.value;
st.edit.dirty=true;_rtsSched();}
function trainStudioAddCar(){var st=window._rwTSt;if(!st||!st.edit)return;var sp=st.edit.spec;
var sel=document.getElementById('tsAddRoleF');var rk=sel?sel.value:'pass';
sp.seq=sp.seq||[];sp.seq.push(rk);st.edit.dirty=true;trainStudioPanel();_rtsSched();}
function trainStudioRemoveCar(i){var st=window._rwTSt;if(!st||!st.edit)return;var sp=st.edit.spec;
if(!sp.seq||sp.seq.length<=1){alert('A train needs at least one car.');return;}
sp.seq.splice(i,1);st.edit.dirty=true;trainStudioPanel();_rtsSched();}
function trainStudioMoveCar(i,dir){var st=window._rwTSt;if(!st||!st.edit)return;var sp=st.edit.spec;
var j=i+dir;if(!sp.seq||j<0||j>=sp.seq.length)return;
var tmp=sp.seq[i];sp.seq[i]=sp.seq[j];sp.seq[j]=tmp;st.edit.dirty=true;trainStudioPanel();_rtsSched();}
var _rwTsEdT=0;function _rtsSched(){if(_rwTsEdT)clearTimeout(_rwTsEdT);_rwTsEdT=setTimeout(function(){_rwTsEdT=0;_rtsLoad();},130);}
function trainStudioSave(){var st=window._rwTSt;if(!st||!st.edit)return;var sp=st.edit.spec;
if(!sp.name||!sp.name.trim()){alert('Give the train a name first.');return;}
if(!sp.seq||!sp.seq.length){alert('Add at least one car to the consist.');return;}
var id=st.edit.id||('ts_'+Date.now().toString(36));
_rwTSSave(id,sp);_rwTSRegister(id);
st.edit.id=id;st.edit.orig=JSON.parse(JSON.stringify(sp));st.edit.dirty=false;
st.list=trainStudioList();for(var i=0;i<st.list.length;i++)if(st.list[i].kind==='custom'&&st.list[i].id===id){st.idx=i;break;}
_rtsRender();_rtsLoad();trainStudioPanel();
var n=document.getElementById('tsNote');if(n){n.textContent='Saved — use the buttons above to set it as your Track 1 or Track 2 train.';setTimeout(function(){if(n)n.textContent='';},6000);}}
function trainStudioRevert(){var st=window._rwTSt;if(!st||!st.edit)return;
if(st.edit.orig){st.edit.spec=JSON.parse(JSON.stringify(st.edit.orig));st.edit.dirty=false;trainStudioPanel();}
else{st.edit=null;var ep=document.getElementById('tsEdit');if(ep)ep.className='st-edit';}
_rtsLoad();}
function trainStudioDelete(){var st=window._rwTSt;if(!st||!st.edit||!st.edit.id)return;
if(!confirm('Delete "'+(st.edit.spec.name||'this train')+'"? Any track using it falls back to a plain grey placeholder.'))return;
var id=st.edit.id;_rwTSDel(id);_rwTSUnregister(id);
st.edit=null;var ep=document.getElementById('tsEdit');if(ep)ep.className='st-edit';
st.list=trainStudioList();st.idx=0;_rtsRender();_rtsLoad();}
function trainStudioUse(trackNum){var st=window._rwTSt;if(!st||!st.edit||!st.edit.id)return;
var ix=_rwTSIdx(st.edit.id);if(ix<0)return;
if(trackNum===1){if(typeof driftSetTrain==='function')driftSetTrain(ix);}
else{if(typeof driftSetTrain2==='function')driftSetTrain2(ix);}
var n=document.getElementById('tsNote');if(n){n.textContent='Set as Track '+trackNum+' train.';setTimeout(function(){if(n)n.textContent='';},4000);}}
setTimeout(function(){try{var a=_rwTSAll(),k;for(k in a)if(a.hasOwnProperty(k))_rwTSRegister(k);}catch(_e){}},260);
function _rwBSAll(){try{return JSON.parse(__LS.getItem('rcgCustomBoats')||'{}');}catch(_e){return{};}}
function _rwBS(id){var s=_rwBSAll()[id];return s||null;}
function _rwBSSave(id,spec){var a=_rwBSAll();a[id]=spec;try{__LS.setItem('rcgCustomBoats',JSON.stringify(a));}catch(_e){}}
function _rwBSDel(id){var a=_rwBSAll();delete a[id];try{__LS.setItem('rcgCustomBoats',JSON.stringify(a));}catch(_e){}
try{if(_da&&_da.boatfleet&&_da.boatfleet[id]){delete _da.boatfleet[id];__LS.setItem('rcgBoatFleet',JSON.stringify(_da.boatfleet));}}catch(_e2){}}
function _rwBSDefault(seed){seed=seed||{};
return {name:(seed.label?seed.label+' Custom':'My Boat'),base:seed.id||'yacht',
body:'#'+('000000'+(seed.body!=null?seed.body:0xf2f4f6).toString(16)).slice(-6),
accent:'#'+('000000'+(seed.accent!=null?seed.accent:0xd0463a).toString(16)).slice(-6)};}
function _rwBSHex(h){var n=parseInt(String(h||'').replace('#',''),16);return isNaN(n)?0xf2f4f6:n;}
function _rwBSIdx(id){for(var i=0;i<DRIFT_BOATS.length;i++)if(DRIFT_BOATS[i]&&DRIFT_BOATS[i].id===id)return i;return -1;}
function _rwBSRegister(id){try{var spec=_rwBSAll()[id];if(!spec)return -1;
var entry={id:id,label:spec.name||'Custom Boat',body:_rwBSHex(spec.body),accent:_rwBSHex(spec.accent),
custom:1,base:spec.base||'yacht'};
var ix=_rwBSIdx(id);
if(ix>=0)DRIFT_BOATS[ix]=entry;else{DRIFT_BOATS.push(entry);ix=DRIFT_BOATS.length-1;}
return ix;
}catch(_e){return -1;}}
function _rwBSUnregister(id){try{var ix=_rwBSIdx(id);if(ix>=0)DRIFT_BOATS.splice(ix,1);}catch(_e){}}
function _rwBSBoot(){try{var a=_rwBSAll(),k;for(k in a)if(a.hasOwnProperty(k))_rwBSRegister(k);}catch(_e){}}
function _rwBSDrawSpec(bt){
if(!bt)return bt;
if(bt.glb)return bt;
return bt.custom?{id:bt.base||'yacht',body:bt.body,accent:bt.accent,noGlb:1}:bt;}
function _rwBoatRefGet(k){if(!k)return null;try{var v=_rwRefRead('rcgBoatRef_'+k);if(v)return v;}catch(_e){}return null;}
function boatStudioRef(inp){try{var f=inp.files&&inp.files[0];if(!f)return;var st=window._rwBSt;if(!st)return;
var b=st.list[st.idx];if(!b)return;
_rwRefAttach(f,'rcgBoatRef_'+b.id,null,_rbsRefShow,null);
inp.value='';}catch(_e){}}
function boatStudioRefClear(){try{var st=window._rwBSt;if(!st)return;var b=st.list[st.idx];if(!b)return;
_rwRefDrop('rcgBoatRef_'+b.id);_rbsRefShow();}catch(_e){}}
function _rbsRefShow(){var st=window._rwBSt;if(!st)return;var side=document.getElementById('bsSide');if(!side)return;
var b=st.list[st.idx];var src=b?_rwBoatRefGet(b.id):null;
side.innerHTML=src?'<img src="'+src+'" alt="" onerror="this.parentNode.innerHTML=\'<span class=none>No reference photo yet.<br>📎 Attach one below to compare.</span>\'">':'<span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span>';}
function boatStudioList(){var out=[],i;
for(i=0;i<DRIFT_BOATS.length;i++){var b=DRIFT_BOATS[i];if(!b)continue;
var gk=null;try{gk=_d3boatGlbKey(b);}catch(_gk){}
out.push({kind:b.custom?'custom':(gk?'design':'base'),idx:i,id:b.id,label:b.label||('Boat '+i),glb:gk});}
out.sort(function(p,q){var r={base:0,design:1,custom:2};return (r[p.kind]-r[q.kind])||(p.idx-q.idx);});
return out;}
function boatStudioOpen(startId){try{if(document.getElementById('rcgBoatStudio'))return;
_rwBSBoot();
var d=document.createElement('div');d.id='rcgBoatStudio';
d.innerHTML=''
+'<div class="st-head"><h2>⛵ Boat Studio</h2><div class="st-swap" title="Switch studio"><button type="button" onclick="boatStudioClose();rcgStudioOpen();">🏗️ Buildings</button><button type="button" onclick="boatStudioClose();carStudioOpen();">🏎️ Cars</button><button type="button" onclick="boatStudioClose();vehStudioOpen();">🚚 Vehicles</button><button type="button" onclick="boatStudioClose();trainStudioOpen();">🚂 Trains</button><button type="button" class="on">⛵ Boats</button><button type="button" onclick="boatStudioClose();airStudioOpen();">✈️ Aircraft</button><button type="button" onclick="boatStudioClose();landStudioOpen();">⛰️ Landforms</button><button type="button" onclick="boatStudioClose();mineStudioOpen();">\u26cf\ufe0f Mining</button></div>'
+'<button type="button" class="st-listbtn" onclick="rcgStudioListTog()">☰ Boats</button>'
+'<button type="button" class="st-btn primary" onclick="boatStudioNew()">➕ New boat</button>'
+'<span class="hint">drag spin · wheel zoom · ↑↓ walk list · Esc close</span>'
+'<button type="button" class="st-x" onclick="boatStudioClose()">✕</button></div>'
+'<div class="st-body"><div class="st-list" id="bsList"></div>'
+'<div class="st-main"><div class="st-canvasWrap"><canvas id="bsCv"></canvas></div>'
+'<div class="st-side on" id="bsSide"><span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span></div>'
+'<div class="st-edit" id="bsEdit"></div></div></div>'
+'<div class="st-foot"><span class="st-name" id="bsName">…</span><span class="st-badge" id="bsMesh">…</span>'
+'<span class="st-size" title="This boat\'s own size. The fleet-wide scale is in the track\'s Scale panel."><label for="bsScl">This boat</label>'
+'<input type="range" id="bsScl" min="0" max="1" step="0.01" oninput="boatStudioSize(this.value,0)" onchange="boatStudioSize(this.value,1)">'
+'<output id="bsSclV">1.00×</output>'
+'<button type="button" class="st-mini" title="Back to 1.00×" onclick="boatStudioSizeReset()">↺</button></span>'
+'<button type="button" class="st-btn" id="bsFleetBtn" onclick="boatStudioFleet()">⛵ Add to fleet</button>'
+'<button type="button" class="st-btn" data-fresh onclick="document.getElementById(\'bsFile\').click()">📎 Reference</button>'
+'<input type="file" id="bsFile" accept="image/*" style="display:none" onchange="boatStudioRef(this)">'
+'<button type="button" class="st-btn" onclick="boatStudioRefClear()">✖ Clear ref</button>'
+'<button type="button" class="st-btn" id="bsEditBtn" onclick="boatStudioEdit()">🎨 Customize</button>'
+'<span class="st-note" id="bsNote"></span></div>';
document.body.appendChild(d);
var L=boatStudioList(),i0=0;
if(startId)for(var _s=0;_s<L.length;_s++)if(L[_s].id===startId){i0=_s;break;}
window._rwBSt={list:L,idx:i0,ren:null,sc:null,cam:null,holder:null,g:null,raf:0,dead:false,zoom:1,edit:null,size:1};
window._rwBSt.size=_rbsSizeNow();
document.addEventListener('keydown',_rbsKey,true);
_rbsRender();_rbsRefShow();_rbsSizeSync();
_rcgStudioListAuto();
setTimeout(_rbsGL,60);
}catch(_e){}}
function boatStudioClose(){var d=document.getElementById('rcgBoatStudio');if(!d)return;d.classList.add('bye');var st=window._rwBSt;
if(st){st.dead=true;try{if(st.raf)cancelAnimationFrame(st.raf);}catch(_a){}try{if(st.ro)st.ro.disconnect();}catch(_ro){}
try{if(st.g&&!st.glbShown)st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_g){}
try{if(st.ren){st.ren.dispose();if(st.ren.forceContextLoss)st.ren.forceContextLoss();}}catch(_r){}window._rwBSt=null;}
document.removeEventListener('keydown',_rbsKey,true);
setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},240);}
function _rbsKey(e){if(!document.getElementById('rcgBoatStudio'))return;var st=window._rwBSt;if(!st)return;
if(e.key==='Escape'){boatStudioClose();return;}
var ae=document.activeElement;if(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName))return;
if(e.key==='ArrowDown'){e.preventDefault();_rbsSel(Math.min(st.list.length-1,st.idx+1));}
else if(e.key==='ArrowUp'){e.preventDefault();_rbsSel(Math.max(0,st.idx-1));}}
function _rbsSel(i){var st=window._rwBSt;if(!st||!st.list[i])return;_rcgStudioListClose();
if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes to "'+(st.edit.spec.name||'this boat')+'"?'))return;
st.edit=null;var ep=document.getElementById('bsEdit');if(ep)ep.className='st-edit';
st.idx=i;st.size=_rbsSizeNow();_rbsSizeSync();_rbsRender();_rbsLoad();_rbsRefShow();}
function _rbsCollapsed(){try{return JSON.parse(__LS.getItem('rcgBoatGrpCollapsed')||'[]');}catch(_e){return [];}}
function boatStudioGrpToggle(name){var c=_rbsCollapsed(),i=c.indexOf(name);
if(i>=0)c.splice(i,1);else c.push(name);
try{__LS.setItem('rcgBoatGrpCollapsed',JSON.stringify(c));}catch(_e){}
_rbsRender();}
var _BS_GRP={base:'Boats',design:'Designed',custom:'My boats'};
function _rbsRender(){var st=window._rwBSt;if(!st)return;var h='',i,coll=_rbsCollapsed();
var counts={'Boats':0,'Designed':0,'My boats':0};
for(i=0;i<st.list.length;i++)counts[_BS_GRP[st.list[i].kind]]++;
function hd(name){var c=coll.indexOf(name)>=0;
return '<div class="st-grphd tog'+(c?' closed':'')+'" onclick="boatStudioGrpToggle(\''+_jsAttr(name)+'\')" title="'+(c?'Expand':'Collapse')+'"><span class="car">'+(c?'▸':'▾')+'</span><span class="gl">'+name+'</span><span class="n">'+counts[name]+'</span></div>';}
for(i=0;i<st.list.length;i++){var b=st.list[i],grp=_BS_GRP[b.kind];
if(i===0||_BS_GRP[st.list[i-1].kind]!==grp)h+=hd(grp);
if(coll.indexOf(grp)>=0)continue;
var fl=!!(_da&&_da.boatfleet&&_da.boatfleet[b.id]);
var sz=(typeof driftBoatSizeGet==='function')?driftBoatSizeGet(b.id):1;
h+='<div class="st-item'+(i===st.idx?' on':'')+'" onclick="_rbsSel('+i+')"><span>'+(b.kind==='custom'?'★ ':(b.kind==='design'?'✨ ':''))+escapeHtml(b.label)+(fl?' ⛵':'')+(sz!==1?' <em class="bs-sz">'+sz.toFixed(2)+'×</em>':'')+'</span></div>';}
document.getElementById('bsList').innerHTML=h;
var on=document.querySelector('#bsList .st-item.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'});}
function _rbsGL(){var st=window._rwBSt;if(!st||st.dead)return;try{
if(typeof THREE==='undefined'||typeof _D3==='undefined')throw new Error('no3d');
var cv=document.getElementById('bsCv'),wrap=cv.parentNode;
var W=wrap.clientWidth||700,H=wrap.clientHeight||480;
st.ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
st.ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));st.ren.setSize(W,H,false);
st.sc=new THREE.Scene();st.VS=0.78;var asp=W/H;
if(!_D3.aoTex&&typeof _d3aoTex==='function'){try{_D3.aoTex=_d3aoTex();}catch(_at){}}
st.cam=new THREE.OrthographicCamera(-st.VS*asp,st.VS*asp,st.VS,-st.VS,0.1,100);
st.cam.position.set(1.15,0.85,1.15);st.cam.lookAt(0,0.08,0);
_d3dayRig(st.sc,{dist:4});
cv.style.touchAction='none';
cv.addEventListener('pointerdown',function(e){st.drag={x:e.clientX,r:st.g?st.g.rotation.y:0};try{cv.setPointerCapture(e.pointerId);}catch(_p){}});
cv.addEventListener('pointermove',function(e){if(!st.drag)return;if(st.g)st.g.rotation.y=st.drag.r+(e.clientX-st.drag.x)*0.012;});
window.addEventListener('pointerup',function(){if(window._rwBSt)window._rwBSt.drag=null;});
cv.addEventListener('wheel',function(e){e.preventDefault();st.zoom=Math.max(0.5,Math.min(3,st.zoom*(e.deltaY>0?0.92:1.08)));st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();},{passive:false});
st.W=W;st.H=H;
var RO=window.ResizeObserver;
if(RO){st.ro=new RO(function(){if(st.dead||!st.ren||!st.cam)return;
st.W=Math.max(50,wrap.clientWidth||W);st.H=Math.max(50,wrap.clientHeight||H);
st.ren.setSize(st.W,st.H,false);
var a2=st.W/st.H;st.cam.left=-st.VS*a2;st.cam.right=st.VS*a2;st.cam.updateProjectionMatrix();});
st.ro.observe(wrap);}
(function loop(){if(st.dead)return;st.raf=requestAnimationFrame(loop);
if(!st.drag&&st.g)st.g.rotation.y+=0.004;if(st.g&&typeof _d3boatHookStep==='function')_d3boatHookStep(st.g,1/60,performance.now()*0.001);
st.ren.render(st.sc,st.cam);})();
_rbsLoad();
}catch(_e){var n=document.getElementById('bsNote');if(n)n.textContent='3D preview needs WebGL.';}}
function _rbsBadge(b,n,len){var mb=document.getElementById('bsMesh');if(!mb)return;
var st=window._rwBSt;
if(st&&st.err){mb.textContent='could not build: '+st.err;mb.className='st-badge bad';return;}
var e=(b&&b.glb&&typeof _D3GLB!=='undefined')?_D3GLB[b.glb]:null;
if(b&&b.glb&&(!e||e.state==='load')){mb.textContent='loading model…';mb.className='st-badge warn';return;}
if(b&&b.glb&&e&&e.state==='fail'){mb.innerHTML='model failed · <a href="#" onclick="boatStudioRetry();return false;">retry</a>';mb.className='st-badge bad';return;}
mb.textContent=n.toLocaleString()+' meshes'+(len?' · '+len.toFixed(2)+' long':'');
mb.className='st-badge';}
function boatStudioRetry(){var st=window._rwBSt;if(!st)return;var b=st.list[st.idx];if(!b||!b.glb)return;
try{delete _D3GLB[b.glb];}catch(_e){}
try{if(typeof _D3GLBTRY!=='undefined')_D3GLBTRY[b.glb]=0;}catch(_e2){}
_rbsLoad();}
function _rbsLoad(){var st=window._rwBSt;if(!st||st.dead)return;
var editing=!!st.edit;var b=st.list[st.idx];if(!b)return;
var nm=editing?((st.edit.spec.name||'Custom boat')+(st.edit.dirty?' *':'')):b.label;
var ne=document.getElementById('bsName');if(ne)ne.textContent=nm;
var eb=document.getElementById('bsEditBtn');if(eb)eb.textContent=editing?'✕ Close editor':'🎨 Customize';
var fb=document.getElementById('bsFleetBtn');
if(fb){var on=!!(_da&&_da.boatfleet&&_da.boatfleet[b.id]);
fb.textContent=on?'✖ Remove from fleet':'⛵ Add to fleet';fb.classList.toggle('primary',!on);}
if(eb)eb.disabled=!!b.glb;
try{
var keepRot=(st.g&&st.g.rotation)?st.g.rotation.y:0;
if(st.holder&&st.sc){
if(!st.glbShown){try{st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_d){}}
st.sc.remove(st.holder);st.holder=null;st.g=null;}
var T=window.THREE;
var spec=editing?{id:st.edit.spec.base||'yacht',body:_rwBSHex(st.edit.spec.body),accent:_rwBSHex(st.edit.spec.accent)}
:_rwBSDrawSpec(DRIFT_BOATS[b.idx]);
var g=null;try{g=_mkBoatModel(spec,true);st.err=null;}catch(_be){g=null;st.err=(_be&&(_be.message||_be))+'';}
st.glbShown=!!(g&&g.userData&&g.userData.glbReady);
var n=0;if(g)g.traverse(function(o){if(o.isMesh)n+=(o.isInstancedMesh&&o.count)?o.count:1;});
var T0=window.THREE,len0=0;
if(g){try{len0=new T0.Box3().setFromObject(g).getSize(new T0.Vector3()).x*(st.size||1);}catch(_m0){}}
_rbsBadge(b,n,len0);
var e0=(b.glb&&typeof _D3GLB!=='undefined')?_D3GLB[b.glb]:null;
if(b.glb&&typeof _d3carGlbLoad==='function'&&(!e0||e0.state!=='ok')){
var want=b.glb;
_d3carGlbLoad(want,function(){var s2=window._rwBSt;
if(!s2||s2.dead||!s2.list[s2.idx]||s2.list[s2.idx].glb!==want)return;
var e2=(typeof _D3GLB!=='undefined')?_D3GLB[want]:null;
if(e2&&e2.state==='load')return;
_rbsLoad();});
}
if(g&&st.sc){
var bb=_d3solidBB(g,T);
var ctr=bb.getCenter(new T.Vector3()),szv=bb.getSize(new T.Vector3());
var k=Math.min(0.50/Math.max(szv.y,0.001),1.30/Math.max(szv.x,szv.z,0.001))
*Math.pow(st.size||1,0.55);
var _hw=(st.cam&&st.cam.right>0)?st.cam.right:1.14;
var _r=0.5*Math.sqrt(szv.x*szv.x+szv.z*szv.z)*k;
if(_r>_hw*0.94)k*=(_hw*0.94)/_r;
g.scale.multiplyScalar(k);g.position.set(-ctr.x*k,-bb.min.y*k,-ctr.z*k);
var holder=new T.Group();holder.add(g);holder.rotation.y=keepRot;st.sc.add(holder);st.holder=holder;st.g=holder;}
}catch(_le){try{window._rwBSt.err=(_le&&(_le.message||_le))+'';}catch(_le2){}}}
function _rbsSizeNow(){var st=window._rwBSt;if(!st)return 1;var b=st.list[st.idx];
if(!b||typeof driftBoatSizeGet!=='function')return 1;
try{return driftBoatSizeGet(b.id);}catch(_e){return 1;}}
function _rbsSizeSync(){var st=window._rwBSt;if(!st)return;
var r=document.getElementById('bsScl'),o=document.getElementById('bsSclV');
if(r&&document.activeElement!==r&&typeof driftScaleVal2Pos==='function')r.value=driftScaleVal2Pos(st.size);
if(o)o.textContent=st.size.toFixed(2)+'×';}
function boatStudioSize(pos,commit){var st=window._rwBSt;if(!st)return;
st.size=(typeof driftScalePos2Val==='function')?driftScalePos2Val(pos):1;
_rbsSizeSync();_rbsLoad();
if(commit){var b=st.list[st.idx];
if(b&&typeof driftBoatSizeSet==='function'){try{driftBoatSizeSet(b.id,st.size);}catch(_e){}}
_rbsRender();}}
function boatStudioSizeReset(){var st=window._rwBSt;if(!st)return;
st.size=1;_rbsSizeSync();_rbsLoad();
var b=st.list[st.idx];
if(b&&typeof driftBoatSizeSet==='function'){try{driftBoatSizeSet(b.id,1);}catch(_e){}}
_rbsRender();}
function boatStudioFleet(){var st=window._rwBSt;if(!st)return;var b=st.list[st.idx];if(!b)return;
if(typeof driftBoatToggle==='function')driftBoatToggle(b.id);
_rbsRender();_rbsLoad();}
function boatStudioNew(){var st=window._rwBSt;if(!st)return;if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes?'))return;
var b=st.list[st.idx],seed=b?DRIFT_BOATS[b.idx]:null;
if(seed&&seed.glb)seed=DRIFT_BOATS[_rwBSIdx('yacht')]||null;
st.edit={id:null,spec:_rwBSDefault(seed),orig:null,dirty:true};boatStudioPanel();_rbsLoad();}
function boatStudioEdit(){var st=window._rwBSt;if(!st)return;
if(st.edit){if(st.edit.dirty&&!confirm('Discard unsaved changes?'))return;st.edit=null;
var ep0=document.getElementById('bsEdit');if(ep0)ep0.className='st-edit';_rbsLoad();return;}
var b=st.list[st.idx];if(!b||b.glb)return;
if(b.kind==='custom'){var sp=_rwBS(b.id);if(!sp)return;
st.edit={id:b.id,spec:JSON.parse(JSON.stringify(sp)),orig:JSON.parse(JSON.stringify(sp)),dirty:false};
}else{st.edit={id:null,spec:_rwBSDefault(DRIFT_BOATS[b.idx]),orig:null,dirty:true};}
boatStudioPanel();_rbsLoad();}
function boatStudioPanel(){var st=window._rwBSt;if(!st||!st.edit)return;
var sp=st.edit.spec,h='<h4>Boat</h4>'
+'<div class="ed-row"><label>Name</label><input type="text" id="bsNameF" value="'+String(sp.name||'').replace(/"/g,'&quot;')+'"></div>'
+'<div class="ed-row"><label>Hull</label><select id="bsBaseF">';
for(var i=0;i<DRIFT_BOATS.length;i++){var b=DRIFT_BOATS[i];if(!b||b.custom||b.glb)continue;
h+='<option value="'+_jsAttr(b.id)+'"'+(b.id===sp.base?' selected':'')+'>'+escapeHtml(b.label)+'</option>';}
h+='</select></div><h4>Livery</h4>'
+'<div class="ed-row"><label>Body</label><input type="color" id="bsBodyF" value="'+sp.body+'"></div>'
+'<div class="ed-row"><label>Accent</label><input type="color" id="bsAccF" value="'+sp.accent+'"></div>'
+'<div class="ed-btns"><button type="button" class="st-btn primary" onclick="boatStudioSave()">💾 Save</button>'
+(st.edit.id?'<button type="button" class="st-btn danger" onclick="boatStudioDelete()">🗑 Delete</button>':'')
+'</div>';
var ep=document.getElementById('bsEdit');if(!ep)return;
ep.innerHTML=h;ep.className='st-edit on';
['bsNameF','bsBaseF','bsBodyF','bsAccF'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('input',boatStudioField);});}
function boatStudioField(){var st=window._rwBSt;if(!st||!st.edit)return;var sp=st.edit.spec;
var g=function(id){var e=document.getElementById(id);return e?e.value:null;};
sp.name=g('bsNameF')||sp.name;sp.base=g('bsBaseF')||sp.base;
sp.body=g('bsBodyF')||sp.body;sp.accent=g('bsAccF')||sp.accent;
st.edit.dirty=true;_rbsLoad();}
function boatStudioSave(){var st=window._rwBSt;if(!st||!st.edit)return;
var id=st.edit.id||('bs'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36));
_rwBSSave(id,st.edit.spec);_rwBSRegister(id);
st.edit=null;var ep=document.getElementById('bsEdit');if(ep)ep.className='st-edit';
st.list=boatStudioList();st.idx=Math.max(0,_rbsListIdx(id));
_rbsRender();_rbsLoad();_rbsRefShow();
if(typeof driftBoatUI==='function')try{driftBoatUI();}catch(_u){}}
function boatStudioDelete(){var st=window._rwBSt;if(!st||!st.edit||!st.edit.id)return;
if(!confirm('Delete "'+(st.edit.spec.name||'this boat')+'"?'))return;
var id=st.edit.id;_rwBSDel(id);_rwBSUnregister(id);
st.edit=null;var ep=document.getElementById('bsEdit');if(ep)ep.className='st-edit';
st.list=boatStudioList();st.idx=Math.min(st.idx,st.list.length-1);
_rbsRender();_rbsLoad();_rbsRefShow();
if(typeof driftBoatUI==='function')try{driftBoatUI();}catch(_u){}
if(_da&&_da.view3d&&typeof _d3build==='function')try{_d3build();}catch(_3){}}
function _rbsListIdx(id){var st=window._rwBSt;if(!st)return -1;
for(var i=0;i<st.list.length;i++)if(st.list[i].id===id)return i;return -1;}
setTimeout(function(){try{_rwBSBoot();if(typeof driftBoatUI==='function')driftBoatUI();}catch(_e){}},260);
function _rwASAll(){try{return JSON.parse(__LS.getItem('rcgCustomAircraft')||'{}');}catch(_e){return{};}}
function _rwAS(id){var s=_rwASAll()[id];return s||null;}
function _rwASSave(id,spec){var a=_rwASAll();a[id]=spec;try{__LS.setItem('rcgCustomAircraft',JSON.stringify(a));}catch(_e){}}
function _rwASDel(id){var a=_rwASAll();delete a[id];try{__LS.setItem('rcgCustomAircraft',JSON.stringify(a));}catch(_e){}
try{if(_da&&_da.fleet&&_da.fleet[id]){delete _da.fleet[id];__LS.setItem('rcgFleet',JSON.stringify(_da.fleet));}}catch(_e2){}}
function _rwASDefault(seed){seed=seed||{};
return {name:(seed.label?seed.label+' Custom':'My Aircraft'),base:seed.id||'seaplane',
body:'#'+('000000'+(seed.body!=null?seed.body:0xf2f4f6).toString(16)).slice(-6),
accent:'#'+('000000'+(seed.accent!=null?seed.accent:0xd0463a).toString(16)).slice(-6)};}
function _rwASHex(h){var n=parseInt(String(h||'').replace('#',''),16);return isNaN(n)?0xf2f4f6:n;}
function _rwASIdx(id){for(var i=0;i<DRIFT_FLEET.length;i++)if(DRIFT_FLEET[i]&&DRIFT_FLEET[i].id===id)return i;return -1;}
function _rwASRegister(id){try{var spec=_rwASAll()[id];if(!spec)return -1;
var entry={id:id,label:spec.name||'Custom Aircraft',body:_rwASHex(spec.body),accent:_rwASHex(spec.accent),
custom:1,base:spec.base||'seaplane',kind:_rwASKindOf(spec.base)};
var ix=_rwASIdx(id);
if(ix>=0)DRIFT_FLEET[ix]=entry;else{DRIFT_FLEET.push(entry);ix=DRIFT_FLEET.length-1;}
return ix;
}catch(_e){return -1;}}
function _rwASUnregister(id){try{var ix=_rwASIdx(id);if(ix>=0)DRIFT_FLEET.splice(ix,1);}catch(_e){}}
function _rwASBoot(){try{var a=_rwASAll(),k;for(k in a)if(a.hasOwnProperty(k))_rwASRegister(k);}catch(_e){}}
function _rwASDrawSpec(bt){
if(!bt)return bt;
return bt.custom?{id:bt.base||'seaplane',kind:bt.kind||'plane',body:bt.body,accent:bt.accent,noGlb:1}:bt;}
function _rwAirRefGet(k){if(!k)return null;try{var v=_rwRefRead('rcgAirRef_'+k);if(v)return v;}catch(_e){}return null;}
function airStudioRef(inp){try{var f=inp.files&&inp.files[0];if(!f)return;var st=window._rwASt;if(!st)return;
var b=st.list[st.idx];if(!b)return;
_rwRefAttach(f,'rcgAirRef_'+b.id,null,_rasRefShow,null);
inp.value='';}catch(_e){}}
function airStudioRefClear(){try{var st=window._rwASt;if(!st)return;var b=st.list[st.idx];if(!b)return;
_rwRefDrop('rcgAirRef_'+b.id);_rasRefShow();}catch(_e){}}
function _rasRefShow(){var st=window._rwASt;if(!st)return;var side=document.getElementById('asSide');if(!side)return;
var b=st.list[st.idx];var src=b?_rwAirRefGet(b.id):null;
side.innerHTML=src?'<img src="'+src+'" alt="" onerror="this.parentNode.innerHTML=\'<span class=none>No reference photo yet.<br>📎 Attach one below to compare.</span>\'">':'<span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span>';}
function _rwASKindOf(id){var i=_rwASIdx(id);return (i>=0&&DRIFT_FLEET[i]&&DRIFT_FLEET[i].kind)||'plane';}
function airStudioList(){var out=[],i;
for(i=0;i<DRIFT_FLEET.length;i++){var b=DRIFT_FLEET[i];if(!b)continue;
var g=b.custom?'custom':((b.kind==='heli')?'heli':'plane');
var gk=null;try{gk=_d3airGlbKey(b);}catch(_gk){}
out.push({kind:g,idx:i,id:b.id,label:b.label||('Aircraft '+i),glb:gk});}
out.sort(function(p,q){var r={plane:0,heli:1,custom:2};return (r[p.kind]-r[q.kind])||(p.idx-q.idx);});
return out;}
function airStudioOpen(startId){try{if(document.getElementById('rcgAirStudio'))return;
_rwASBoot();
var d=document.createElement('div');d.id='rcgAirStudio';
d.innerHTML=''
+'<div class="st-head"><h2>✈️ Aircraft Studio</h2><div class="st-swap" title="Switch studio"><button type="button" onclick="airStudioClose();rcgStudioOpen();">🏗️ Buildings</button><button type="button" onclick="airStudioClose();carStudioOpen();">🏎️ Cars</button><button type="button" onclick="airStudioClose();vehStudioOpen();">🚚 Vehicles</button><button type="button" onclick="airStudioClose();trainStudioOpen();">🚂 Trains</button><button type="button" onclick="airStudioClose();boatStudioOpen();">⛵ Boats</button><button type="button" class="on">✈️ Aircraft</button><button type="button" onclick="airStudioClose();landStudioOpen();">⛰️ Landforms</button><button type="button" onclick="airStudioClose();mineStudioOpen();">\u26cf\ufe0f Mining</button></div>'
+'<button type="button" class="st-listbtn" onclick="rcgStudioListTog()">☰ Aircraft</button>'
+'<button type="button" class="st-btn primary" onclick="airStudioNew()">➕ New aircraft</button>'
+'<span class="hint">drag spin · wheel zoom · ↑↓ walk list · Esc close</span>'
+'<button type="button" class="st-x" onclick="airStudioClose()">✕</button></div>'
+'<div class="st-body"><div class="st-list" id="asList"></div>'
+'<div class="st-main"><div class="st-canvasWrap"><canvas id="asCv"></canvas></div>'
+'<div class="st-side on" id="asSide"><span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span></div>'
+'<div class="st-edit" id="asEdit"></div></div></div>'
+'<div class="st-foot"><span class="st-name" id="asName">…</span><span class="st-badge" id="asMesh">…</span>'
+'<span class="st-size" title="This aircraft\'s own size. The fleet-wide scale is in the track\'s Scale panel."><label for="asScl">This aircraft</label>'
+'<input type="range" id="asScl" min="0" max="1" step="0.01" oninput="airStudioSize(this.value,0)" onchange="airStudioSize(this.value,1)">'
+'<output id="asSclV">1.00×</output>'
+'<button type="button" class="st-mini" title="Back to 1.00×" onclick="airStudioSizeReset()">↺</button></span>'
+'<button type="button" class="st-btn" id="asFleetBtn" onclick="airStudioFleet()">✈️ Add to fleet</button>'
+'<button type="button" class="st-btn" data-fresh onclick="document.getElementById(\'asFile\').click()">📎 Reference</button>'
+'<input type="file" id="asFile" accept="image/*" style="display:none" onchange="airStudioRef(this)">'
+'<button type="button" class="st-btn" onclick="airStudioRefClear()">✖ Clear ref</button>'
+'<button type="button" class="st-btn" id="asEditBtn" onclick="airStudioEdit()">🎨 Customize</button>'
+'<span class="st-note" id="asNote"></span></div>';
document.body.appendChild(d);
var L=airStudioList(),i0=0;
if(startId)for(var _s=0;_s<L.length;_s++)if(L[_s].id===startId){i0=_s;break;}
window._rwASt={list:L,idx:i0,ren:null,sc:null,cam:null,holder:null,g:null,raf:0,dead:false,zoom:1,edit:null,size:1};
window._rwASt.size=_rasSizeNow();
document.addEventListener('keydown',_rasKey,true);
_rasRender();_rasRefShow();_rasSizeSync();
_rcgStudioListAuto();
setTimeout(_rasGL,60);
}catch(_e){}}
function airStudioClose(){var d=document.getElementById('rcgAirStudio');if(!d)return;d.classList.add('bye');var st=window._rwASt;
if(st){st.dead=true;try{if(st.raf)cancelAnimationFrame(st.raf);}catch(_a){}try{if(st.ro)st.ro.disconnect();}catch(_ro){}
try{if(st.g&&!st.glbShown)st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_g){}
try{if(st.ren){st.ren.dispose();if(st.ren.forceContextLoss)st.ren.forceContextLoss();}}catch(_r){}window._rwASt=null;}
document.removeEventListener('keydown',_rasKey,true);
setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},240);}
function _rasKey(e){if(!document.getElementById('rcgAirStudio'))return;var st=window._rwASt;if(!st)return;
if(e.key==='Escape'){airStudioClose();return;}
var ae=document.activeElement;if(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName))return;
if(e.key==='ArrowDown'){e.preventDefault();_rasSel(Math.min(st.list.length-1,st.idx+1));}
else if(e.key==='ArrowUp'){e.preventDefault();_rasSel(Math.max(0,st.idx-1));}}
function _rasSel(i){var st=window._rwASt;if(!st||!st.list[i])return;_rcgStudioListClose();
if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes to "'+(st.edit.spec.name||'this aircraft')+'"?'))return;
st.edit=null;var ep=document.getElementById('asEdit');if(ep)ep.className='st-edit';
st.idx=i;st.size=_rasSizeNow();_rasSizeSync();_rasRender();_rasLoad();_rasRefShow();}
function _rasCollapsed(){try{return JSON.parse(__LS.getItem('rcgAirGrpCollapsed')||'[]');}catch(_e){return [];}}
function airStudioGrpToggle(name){var c=_rasCollapsed(),i=c.indexOf(name);
if(i>=0)c.splice(i,1);else c.push(name);
try{__LS.setItem('rcgAirGrpCollapsed',JSON.stringify(c));}catch(_e){}
_rasRender();}
var _AS_GRP={plane:'Planes',heli:'Helicopters',custom:'My aircraft'};
function _rasRender(){var st=window._rwASt;if(!st)return;var h='',i,coll=_rasCollapsed();
var counts={'Planes':0,'Helicopters':0,'My aircraft':0};
for(i=0;i<st.list.length;i++)counts[_AS_GRP[st.list[i].kind]]++;
function hd(name){var c=coll.indexOf(name)>=0;
return '<div class="st-grphd tog'+(c?' closed':'')+'" onclick="airStudioGrpToggle(\''+_jsAttr(name)+'\')" title="'+(c?'Expand':'Collapse')+'"><span class="car">'+(c?'▸':'▾')+'</span><span class="gl">'+name+'</span><span class="n">'+counts[name]+'</span></div>';}
for(i=0;i<st.list.length;i++){var b=st.list[i],grp=_AS_GRP[b.kind];
if(i===0||_AS_GRP[st.list[i-1].kind]!==grp)h+=hd(grp);
if(coll.indexOf(grp)>=0)continue;
var fl=!!(_da&&_da.fleet&&_da.fleet[b.id]);
var sz=(typeof driftAirSizeGet==='function')?driftAirSizeGet(b.id):1;
h+='<div class="st-item'+(i===st.idx?' on':'')+'" onclick="_rasSel('+i+')"><span>'+(b.kind==='custom'?'★ ':(b.kind==='heli'?'🚁 ':'✈️ '))+escapeHtml(b.label)+(fl?' ✈️':'')+(sz!==1?' <em class="as-sz">'+sz.toFixed(2)+'×</em>':'')+'</span></div>';}
document.getElementById('asList').innerHTML=h;
var on=document.querySelector('#asList .st-item.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'});}
function _rasGL(){var st=window._rwASt;if(!st||st.dead)return;try{
if(typeof THREE==='undefined'||typeof _D3==='undefined')throw new Error('no3d');
var cv=document.getElementById('asCv'),wrap=cv.parentNode;
var W=wrap.clientWidth||700,H=wrap.clientHeight||480;
st.ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
st.ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));st.ren.setSize(W,H,false);
st.sc=new THREE.Scene();st.VS=0.78;var asp=W/H;
if(!_D3.aoTex&&typeof _d3aoTex==='function'){try{_D3.aoTex=_d3aoTex();}catch(_at){}}
st.cam=new THREE.OrthographicCamera(-st.VS*asp,st.VS*asp,st.VS,-st.VS,0.1,100);
st.cam.position.set(1.15,0.85,1.15);st.cam.lookAt(0,0.08,0);
_d3dayRig(st.sc,{dist:4});
cv.style.touchAction='none';
cv.addEventListener('pointerdown',function(e){st.drag={x:e.clientX,r:st.g?st.g.rotation.y:0};try{cv.setPointerCapture(e.pointerId);}catch(_p){}});
cv.addEventListener('pointermove',function(e){if(!st.drag)return;if(st.g)st.g.rotation.y=st.drag.r+(e.clientX-st.drag.x)*0.012;});
window.addEventListener('pointerup',function(){if(window._rwASt)window._rwASt.drag=null;});
cv.addEventListener('wheel',function(e){e.preventDefault();st.zoom=Math.max(0.5,Math.min(3,st.zoom*(e.deltaY>0?0.92:1.08)));st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();},{passive:false});
st.W=W;st.H=H;
var RO=window.ResizeObserver;
if(RO){st.ro=new RO(function(){if(st.dead||!st.ren||!st.cam)return;
st.W=Math.max(50,wrap.clientWidth||W);st.H=Math.max(50,wrap.clientHeight||H);
st.ren.setSize(st.W,st.H,false);
var a2=st.W/st.H;st.cam.left=-st.VS*a2;st.cam.right=st.VS*a2;st.cam.updateProjectionMatrix();});
st.ro.observe(wrap);}
(function loop(){if(st.dead)return;st.raf=requestAnimationFrame(loop);
if(!st.drag&&st.g)st.g.rotation.y+=0.004;
st.ren.render(st.sc,st.cam);})();
_rasLoad();
}catch(_e){var n=document.getElementById('asNote');if(n)n.textContent='3D preview needs WebGL.';}}
function _rasBadge(b,n,span){var mb=document.getElementById('asMesh');if(!mb)return;
var st=window._rwASt;
if(st&&st.err){mb.textContent='could not build: '+st.err;mb.className='st-badge bad';return;}
var e=(b&&b.glb&&typeof _D3GLB!=='undefined')?_D3GLB[b.glb]:null;
if(b&&b.glb&&(!e||e.state==='load')){mb.textContent='loading model\u2026';mb.className='st-badge warn';return;}
if(b&&b.glb&&e&&e.state==='fail'){mb.innerHTML='model failed \u00b7 <a href="#" onclick="airStudioRetry();return false;">retry</a>';mb.className='st-badge bad';return;}
mb.textContent=n.toLocaleString()+' meshes'+(span?' \u00b7 '+span.toFixed(2)+' span':'');
mb.className='st-badge';}
function airStudioRetry(){var st=window._rwASt;if(!st)return;var b=st.list[st.idx];if(!b||!b.glb)return;
try{delete _D3GLB[b.glb];}catch(_e){}
try{if(typeof _D3GLBTRY!=='undefined')_D3GLBTRY[b.glb]=0;}catch(_e2){}
_rasLoad();}
function _rasLoad(){var st=window._rwASt;if(!st||st.dead)return;
var editing=!!st.edit;var b=st.list[st.idx];if(!b)return;
var nm=editing?((st.edit.spec.name||'Custom aircraft')+(st.edit.dirty?' *':'')):b.label;
var ne=document.getElementById('asName');if(ne)ne.textContent=nm;
var eb=document.getElementById('asEditBtn');if(eb)eb.textContent=editing?'✕ Close editor':'🎨 Customize';
var fb=document.getElementById('asFleetBtn');
if(fb){var on=!!(_da&&_da.fleet&&_da.fleet[b.id]);
fb.textContent=on?'✖ Remove from fleet':'✈️ Add to fleet';fb.classList.toggle('primary',!on);}
if(eb)eb.disabled=!!b.glb;
try{
var keepRot=(st.g&&st.g.rotation)?st.g.rotation.y:0;
if(st.holder&&st.sc){
if(!st.glbShown){try{st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();});}catch(_d){}}
st.sc.remove(st.holder);st.holder=null;st.g=null;}
var T=window.THREE;
var spec=editing?{id:st.edit.spec.base||'yacht',body:_rwASHex(st.edit.spec.body),accent:_rwASHex(st.edit.spec.accent)}
:_rwASDrawSpec(DRIFT_FLEET[b.idx]);
var g=null;try{var _r9=_mkFleetAircraft(spec,true);g=(_r9&&_r9.obj)||null;st.err=null;}
catch(_be){g=null;st.err=(_be&&(_be.message||_be))+'';}
st.glbShown=!!(g&&g.userData&&g.userData.glbReady);
var n=0;if(g)g.traverse(function(o){if(o.isMesh)n+=(o.isInstancedMesh&&o.count)?o.count:1;});
var T0=window.THREE,len0=0;
if(g){try{len0=new T0.Box3().setFromObject(g).getSize(new T0.Vector3()).x*(st.size||1);}catch(_m0){}}
_rasBadge(b,n,len0);
var e0=(b.glb&&typeof _D3GLB!=='undefined')?_D3GLB[b.glb]:null;
if(b.glb&&typeof _d3carGlbLoad==='function'&&(!e0||e0.state!=='ok')){
var want=b.glb;
_d3carGlbLoad(want,function(){var s2=window._rwASt;
if(!s2||s2.dead||!s2.list[s2.idx]||s2.list[s2.idx].glb!==want)return;
var e2=(typeof _D3GLB!=='undefined')?_D3GLB[want]:null;
if(e2&&e2.state==='load')return;
_rasLoad();});
}
if(g&&st.sc){
var bb=_d3solidBB(g,T);
var ctr=bb.getCenter(new T.Vector3()),szv=bb.getSize(new T.Vector3());
var k=Math.min(0.50/Math.max(szv.y,0.001),1.30/Math.max(szv.x,szv.z,0.001))
*Math.pow(st.size||1,0.55);
var _hw=(st.cam&&st.cam.right>0)?st.cam.right:1.14;
var _r=0.5*Math.sqrt(szv.x*szv.x+szv.z*szv.z)*k;
if(_r>_hw*0.94)k*=(_hw*0.94)/_r;
g.scale.multiplyScalar(k);g.position.set(-ctr.x*k,-bb.min.y*k,-ctr.z*k);
var holder=new T.Group();holder.add(g);holder.rotation.y=keepRot;st.sc.add(holder);st.holder=holder;st.g=holder;}
}catch(_le){try{window._rwASt.err=(_le&&(_le.message||_le))+'';}catch(_le2){}}}
function _rasSizeNow(){var st=window._rwASt;if(!st)return 1;var b=st.list[st.idx];
if(!b||typeof driftAirSizeGet!=='function')return 1;
try{return driftAirSizeGet(b.id);}catch(_e){return 1;}}
function _rasSizeSync(){var st=window._rwASt;if(!st)return;
var r=document.getElementById('asScl'),o=document.getElementById('asSclV');
if(r&&document.activeElement!==r&&typeof driftScaleVal2Pos==='function')r.value=driftScaleVal2Pos(st.size);
if(o)o.textContent=st.size.toFixed(2)+'×';}
function airStudioSize(pos,commit){var st=window._rwASt;if(!st)return;
st.size=(typeof driftScalePos2Val==='function')?driftScalePos2Val(pos):1;
_rasSizeSync();_rasLoad();
if(commit){var b=st.list[st.idx];
if(b&&typeof driftAirSizeSet==='function'){try{driftAirSizeSet(b.id,st.size);}catch(_e){}}
_rasRender();}}
function airStudioSizeReset(){var st=window._rwASt;if(!st)return;
st.size=1;_rasSizeSync();_rasLoad();
var b=st.list[st.idx];
if(b&&typeof driftAirSizeSet==='function'){try{driftAirSizeSet(b.id,1);}catch(_e){}}
_rasRender();}
function airStudioFleet(){var st=window._rwASt;if(!st)return;var b=st.list[st.idx];if(!b)return;
if(typeof driftFleetToggle==='function')driftFleetToggle(b.id);
_rasRender();_rasLoad();}
function airStudioNew(){var st=window._rwASt;if(!st)return;if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes?'))return;
var b=st.list[st.idx],seed=b?DRIFT_FLEET[b.idx]:null;
st.edit={id:null,spec:_rwASDefault(seed),orig:null,dirty:true};airStudioPanel();_rasLoad();}
function airStudioEdit(){var st=window._rwASt;if(!st)return;
if(st.edit){if(st.edit.dirty&&!confirm('Discard unsaved changes?'))return;st.edit=null;
var ep0=document.getElementById('asEdit');if(ep0)ep0.className='st-edit';_rasLoad();return;}
var b=st.list[st.idx];if(!b)return;
if(b.kind==='custom'){var sp=_rwAS(b.id);if(!sp)return;
st.edit={id:b.id,spec:JSON.parse(JSON.stringify(sp)),orig:JSON.parse(JSON.stringify(sp)),dirty:false};
}else{st.edit={id:null,spec:_rwASDefault(DRIFT_FLEET[b.idx]),orig:null,dirty:true};}
airStudioPanel();_rasLoad();}
function airStudioPanel(){var st=window._rwASt;if(!st||!st.edit)return;
var sp=st.edit.spec,h='<h4>Aircraft</h4>'
+'<div class="ed-row"><label>Name</label><input type="text" id="asNameF" value="'+String(sp.name||'').replace(/"/g,'&quot;')+'"></div>'
+'<div class="ed-row"><label>Airframe</label><select id="asBaseF">';
for(var i=0;i<DRIFT_FLEET.length;i++){var b=DRIFT_FLEET[i];if(!b||b.custom)continue;
h+='<option value="'+_jsAttr(b.id)+'"'+(b.id===sp.base?' selected':'')+'>'+escapeHtml(b.label)+'</option>';}
h+='</select></div><h4>Livery</h4>'
+'<div class="ed-row"><label>Body</label><input type="color" id="asBodyF" value="'+sp.body+'"></div>'
+'<div class="ed-row"><label>Accent</label><input type="color" id="asAccF" value="'+sp.accent+'"></div>'
+'<div class="ed-btns"><button type="button" class="st-btn primary" onclick="airStudioSave()">💾 Save</button>'
+(st.edit.id?'<button type="button" class="st-btn danger" onclick="airStudioDelete()">🗑 Delete</button>':'')
+'</div>';
var ep=document.getElementById('asEdit');if(!ep)return;
ep.innerHTML=h;ep.className='st-edit on';
['asNameF','asBaseF','asBodyF','asAccF'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('input',airStudioField);});}
function airStudioField(){var st=window._rwASt;if(!st||!st.edit)return;var sp=st.edit.spec;
var g=function(id){var e=document.getElementById(id);return e?e.value:null;};
sp.name=g('asNameF')||sp.name;sp.base=g('asBaseF')||sp.base;
sp.body=g('asBodyF')||sp.body;sp.accent=g('asAccF')||sp.accent;
st.edit.dirty=true;_rasLoad();}
function airStudioSave(){var st=window._rwASt;if(!st||!st.edit)return;
var id=st.edit.id||('bs'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36));
_rwASSave(id,st.edit.spec);_rwASRegister(id);
st.edit=null;var ep=document.getElementById('asEdit');if(ep)ep.className='st-edit';
st.list=airStudioList();st.idx=Math.max(0,_rasListIdx(id));
_rasRender();_rasLoad();_rasRefShow();
if(typeof driftFleetUI==='function')try{driftFleetUI();}catch(_u){}}
function airStudioDelete(){var st=window._rwASt;if(!st||!st.edit||!st.edit.id)return;
if(!confirm('Delete "'+(st.edit.spec.name||'this aircraft')+'"?'))return;
var id=st.edit.id;_rwASDel(id);_rwASUnregister(id);
st.edit=null;var ep=document.getElementById('asEdit');if(ep)ep.className='st-edit';
st.list=airStudioList();st.idx=Math.min(st.idx,st.list.length-1);
_rasRender();_rasLoad();_rasRefShow();
if(typeof driftFleetUI==='function')try{driftFleetUI();}catch(_u){}
if(_da&&_da.view3d&&typeof _d3build==='function')try{_d3build();}catch(_3){}}
function _rasListIdx(id){var st=window._rwASt;if(!st)return -1;
for(var i=0;i<st.list.length;i++)if(st.list[i].id===id)return i;return -1;}
setTimeout(function(){try{_rwASBoot();if(typeof driftFleetUI==='function')driftFleetUI();}catch(_e){}},260);
var _LF_BAKE_BLUR=2;
function _driftLandBake(T,o){
if(!T||!(T.n>1)||!T.h||!T.h.length)return null;
o=o||{};
var n=T.n,m=n*n,q=T.q>0?T.q:64,i,j,k;
var hs=(o.hs>0)?o.hs:1, rg=(o.rg>=0)?o.rg:1, st=(o.st|0);
var a=new Float64Array(m);
for(i=0;i<m;i++)a[i]=T.h[i]/q;
var b=new Float64Array(m),c=new Float64Array(m),src=a,dst=b;
for(k=0;k<_LF_BAKE_BLUR;k++){
for(j=0;j<n;j++)for(i=0;i<n;i++){
var s=0,w=0,di,dj;
for(dj=-1;dj<=1;dj++)for(di=-1;di<=1;di++){
var xi=i+di,zj=j+dj;
if(xi<0||zj<0||xi>=n||zj>=n)continue;
s+=src[zj*n+xi];w++;
}
dst[j*n+i]=s/w;
}
var t=src;src=dst;dst=(t===a)?c:t;
}
var lo=1e30,hi=-1e30,out=new Array(m);
for(i=0;i<m;i++){
var v=(src[i]+(a[i]-src[i])*rg)*hs;
out[i]=v;if(v<lo)lo=v;if(v>hi)hi=v;
}
if(st>=2&&hi>lo){
var span=hi-lo;lo=1e30;hi=-1e30;
for(i=0;i<m;i++){
var u=Math.floor((out[i]-0)/span*st)/st*span;
out[i]=u;if(u<lo)lo=u;if(u>hi)hi=u;
}
}
var h2=new Array(m);
for(i=0;i<m;i++)h2[i]=Math.round((out[i]-lo)*q);
return {name:o.name||(T.name+' custom'),n:n,cs:T.cs,q:q,size:T.size,height:hi-lo,
src:'custom',base:T.name,rock:(o.rock!=null)?o.rock:(T.rock||0),
h:h2,covb:T.covb,custom:1};
}
function _rwLSAll(){try{return JSON.parse(__LS.getItem('rcgCustomLandforms')||'{}');}catch(_e){return{};}}
function _rwLSSave(id,spec){var a=_rwLSAll();a[id]=spec;
try{if(typeof _driftPutJSON==='function'){if(!_driftPutJSON('rcgCustomLandforms',a,__LS)){
if(typeof _driftSaveLost==='function')_driftSaveLost('your custom landforms');return false;}}
else __LS.setItem('rcgCustomLandforms',JSON.stringify(a));}catch(_e){return false;}
return true;}
function _rwLSDel(id){var a=_rwLSAll();delete a[id];
try{__LS.setItem('rcgCustomLandforms',JSON.stringify(a));}catch(_e){}
_rwLSUnregister(id);}
function _rwLSBases(){var T=(typeof window!=='undefined')?window._D3_TERR:null,out=[],k;
if(T)for(k in T)if(T.hasOwnProperty(k)&&!T[k].sea&&!T[k].custom)out.push(k);
out.sort();return out;}
function _rwLSDefault(base){
var T=(window._D3_TERR||{})[base]||{};
return {name:(T.name?(T.name.charAt(0).toUpperCase()+T.name.slice(1)):'My')+' variant',
base:base,hs:1,rg:1,st:0,rock:(T.rock!=null?T.rock:0)};}
function _rwLSKey(id){return 'lfc_'+id;}
function _rwLSRegister(id){try{
var spec=_rwLSAll()[id];if(!spec)return null;
var T=(window._D3_TERR||{})[spec.base];if(!T)return null;
var e=_driftLandBake(T,{name:spec.name,hs:spec.hs,rg:spec.rg,st:spec.st,rock:spec.rock});
if(!e)return null;
window._D3_TERR[_rwLSKey(id)]=e;return e;
}catch(_e){return null;}}
function _rwLSUnregister(id){try{delete window._D3_TERR[_rwLSKey(id)];}catch(_e){}}
function _rwLSBoot(){try{var a=_rwLSAll(),k;for(k in a)if(a.hasOwnProperty(k))_rwLSRegister(k);}catch(_e){}}
var _LS_GRP={design:'Designed',proc:'Described',custom:'My landforms'};
function landStudioList(){
var TB=(typeof window!=='undefined'&&window._D3_TERR)||{},out=[],k;
for(k in TB)if(TB.hasOwnProperty(k)){var T=TB[k];
out.push({key:k,label:(typeof _driftLandLabel==='function')?_driftLandLabel(k,T):k,
kind:T.custom?'custom':(T.src==='procedural'?'proc':'design'),
sea:!!T.sea,name:T.name||k});}
var r={design:0,proc:1,custom:2};
out.sort(function(p,q){return (r[p.kind]-r[q.kind])||(p.key<q.key?-1:p.key>q.key?1:0);});
return out;}
function landStudioOpen(startKey){try{if(document.getElementById('rcgLandStudio'))return;
_rwLSBoot();
var d=document.createElement('div');d.id='rcgLandStudio';
d.innerHTML=''
+'<div class="st-head"><h2>⛰️ Landforms Studio</h2><div class="st-swap" title="Switch studio"><button type="button" onclick="landStudioClose();rcgStudioOpen();">🏗️ Buildings</button><button type="button" onclick="landStudioClose();carStudioOpen();">🏎️ Cars</button><button type="button" onclick="landStudioClose();vehStudioOpen();">🚚 Vehicles</button><button type="button" onclick="landStudioClose();trainStudioOpen();">🚂 Trains</button><button type="button" onclick="landStudioClose();boatStudioOpen();">⛵ Boats</button><button type="button" onclick="landStudioClose();airStudioOpen();">✈️ Aircraft</button><button type="button" class="on">⛰️ Landforms</button><button type="button" onclick="landStudioClose();mineStudioOpen();">\u26cf\ufe0f Mining</button></div>'
+'<button type="button" class="st-listbtn" onclick="rcgStudioListTog()">☰ Landforms</button>'
+'<button type="button" class="st-btn primary" onclick="landStudioNew()">➕ New landform</button>'
+'<span class="hint">drag spin · wheel zoom · ↑↓ walk list · Esc close</span>'
+'<button type="button" class="st-x" onclick="landStudioClose()">✕</button></div>'
+'<div class="st-body"><div class="st-list" id="lsList"></div>'
+'<div class="st-main"><div class="st-canvasWrap"><canvas id="lsCv"></canvas></div>'
+'<div class="st-edit" id="lsEdit"></div></div></div>'
+'<div class="st-foot"><span class="st-name" id="lsName">…</span><span class="st-badge" id="lsMesh">…</span>'
+'<button type="button" class="st-btn primary" onclick="landStudioPlace()">🗺️ Place on a map</button>'
+'<button type="button" class="st-btn" id="lsEditBtn" onclick="landStudioEdit()">🏔️ Customize</button>'
+'<span class="st-note" id="lsNote"></span></div>';
document.body.appendChild(d);
var L=landStudioList(),i0=0;
if(startKey)for(var _s=0;_s<L.length;_s++)if(L[_s].key===startKey){i0=_s;break;}
window._rwLSt={list:L,idx:i0,ren:null,sc:null,cam:null,holder:null,g:null,raf:0,dead:false,
zoom:1,edit:null,err:null};
document.addEventListener('keydown',_rlsKey,true);
_rlsRender();
_rcgStudioListAuto();
setTimeout(_rlsGL,60);
}catch(_e){}}
function landStudioClose(){var d=document.getElementById('rcgLandStudio');if(!d)return;
d.classList.add('bye');var st=window._rwLSt;
if(st){st.dead=true;try{if(st.raf)cancelAnimationFrame(st.raf);}catch(_a){}
try{if(st.ro)st.ro.disconnect();}catch(_ro){}
try{if(st.g)st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();
if(o.material&&o.material.dispose)o.material.dispose();});}catch(_g){}
try{if(st.ren){st.ren.dispose();if(st.ren.forceContextLoss)st.ren.forceContextLoss();}}catch(_r){}
window._rwLSt=null;}
document.removeEventListener('keydown',_rlsKey,true);
setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},240);}
function _rlsKey(e){if(!document.getElementById('rcgLandStudio'))return;var st=window._rwLSt;if(!st)return;
if(e.key==='Escape'){landStudioClose();return;}
var ae=document.activeElement;if(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName))return;
if(e.key==='ArrowDown'){e.preventDefault();_rlsSel(Math.min(st.list.length-1,st.idx+1));}
else if(e.key==='ArrowUp'){e.preventDefault();_rlsSel(Math.max(0,st.idx-1));}}
function _rlsSel(i){var st=window._rwLSt;if(!st||!st.list[i])return;_rcgStudioListClose();
if(st.edit&&st.edit.dirty&&!confirm('Discard unsaved changes to "'+(st.edit.spec.name||'this landform')+'"?'))return;
st.edit=null;var ep=document.getElementById('lsEdit');if(ep)ep.className='st-edit';
st.idx=i;_rlsRender();_rlsLoad();}
function _rlsCollapsed(){try{return JSON.parse(__LS.getItem('rcgLandGrpCollapsed')||'[]');}catch(_e){return [];}}
function landStudioGrpToggle(name){var c=_rlsCollapsed(),i=c.indexOf(name);
if(i>=0)c.splice(i,1);else c.push(name);
try{__LS.setItem('rcgLandGrpCollapsed',JSON.stringify(c));}catch(_e){}
_rlsRender();}
function _rlsRender(){var st=window._rwLSt;if(!st)return;var h='',i,coll=_rlsCollapsed();
var counts={'Designed':0,'Described':0,'My landforms':0};
for(i=0;i<st.list.length;i++)counts[_LS_GRP[st.list[i].kind]]++;
function hd(name){var c=coll.indexOf(name)>=0;
return '<div class="st-grphd tog'+(c?' closed':'')+'" onclick="landStudioGrpToggle(\''+_jsAttr(name)+'\')"><span class="car">'+(c?'▸':'▾')+'</span><span class="gl">'+name+'</span><span class="n">'+counts[name]+'</span></div>';}
for(i=0;i<st.list.length;i++){var b=st.list[i],grp=_LS_GRP[b.kind];
if(i===0||_LS_GRP[st.list[i-1].kind]!==grp)h+=hd(grp);
if(coll.indexOf(grp)>=0)continue;
h+='<div class="st-item'+(i===st.idx?' on':'')+'" onclick="_rlsSel('+i+')"><span>'
+(b.kind==='custom'?'★ ':(b.sea?'🪸 ':''))+escapeHtml(b.label)+'</span></div>';}
var le=document.getElementById('lsList');if(le)le.innerHTML=h;
var on=document.querySelector('#lsList .st-item.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'});}
function _rlsGL(){var st=window._rwLSt;if(!st||st.dead)return;try{
if(typeof THREE==='undefined'||typeof _D3==='undefined')throw new Error('no3d');
var cv=document.getElementById('lsCv'),wrap=cv.parentNode;
var W=wrap.clientWidth||700,H=wrap.clientHeight||480;
st.ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
st.ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));st.ren.setSize(W,H,false);
st.sc=new THREE.Scene();st.VS=0.78;var asp=W/H;
st.cam=new THREE.OrthographicCamera(-st.VS*asp,st.VS*asp,st.VS,-st.VS,0.1,100);
st.cam.position.set(1.15,0.95,1.15);st.cam.lookAt(0,0.05,0);
_d3dayRig(st.sc,{dist:4});
cv.style.touchAction='none';
cv.addEventListener('pointerdown',function(e){st.drag={x:e.clientX,r:st.g?st.g.rotation.y:0};try{cv.setPointerCapture(e.pointerId);}catch(_p){}});
cv.addEventListener('pointermove',function(e){if(!st.drag)return;if(st.g)st.g.rotation.y=st.drag.r+(e.clientX-st.drag.x)*0.012;});
window.addEventListener('pointerup',function(){if(window._rwLSt)window._rwLSt.drag=null;});
cv.addEventListener('wheel',function(e){e.preventDefault();st.zoom=Math.max(0.5,Math.min(3,st.zoom*(e.deltaY>0?0.92:1.08)));st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();},{passive:false});
st.W=W;st.H=H;
var RO=window.ResizeObserver;
if(RO){st.ro=new RO(function(){if(st.dead||!st.ren||!st.cam)return;
st.W=Math.max(50,wrap.clientWidth||W);st.H=Math.max(50,wrap.clientHeight||H);
st.ren.setSize(st.W,st.H,false);
var a2=st.W/st.H;st.cam.left=-st.VS*a2;st.cam.right=st.VS*a2;st.cam.updateProjectionMatrix();
_rlsFit();});
st.ro.observe(wrap);}
(function loop(){if(st.dead)return;st.raf=requestAnimationFrame(loop);
if(!st.drag&&st.g)st.g.rotation.y+=0.003;
st.ren.render(st.sc,st.cam);})();
_rlsLoad();
}catch(_e){var n=document.getElementById('lsNote');if(n)n.textContent='3D preview needs WebGL.';}}
var _LS_MESH_N=112;
function _driftLandMesh(T,sample,cov,T3){
if(!T||!(T.n>1)||typeof sample!=='function'||!T3)return null;
var n=Math.min(T.n,_LS_MESH_N),step=(T.n-1)/(n-1);
var pos=new Float32Array(n*n*3),col=new Float32Array(n*n*3);
var H=new Float64Array(n*n),C=new Float64Array(n*n),i,j,o,lo=1e30,hi=-1e30;
for(j=0;j<n;j++)for(i=0;i<n;i++){
o=j*n+i;
H[o]=sample(T,i*step,j*step)||0;
C[o]=(typeof cov==='function')?(cov(T,i*step,j*step)||0):1;
if(C[o]>0.35){if(H[o]<lo)lo=H[o];if(H[o]>hi)hi=H[o];}
}
if(!(hi>lo)){lo=0;hi=1;}
var half=(T.n-1)*T.cs*0.5, base=T.sea?[0.30,0.62,0.68]:[0.44,0.61,0.35];
var rock=[0.52,0.49,0.45];
for(j=0;j<n;j++)for(i=0;i<n;i++){
o=j*n+i;
var x=-half+i*step*T.cs, z=-half+j*step*T.cs;
var y=(C[o]>0.35)?H[o]:lo;
pos[o*3]=x;pos[o*3+1]=y;pos[o*3+2]=z;
var t=(H[o]-lo)/(hi-lo);if(t<0)t=0;else if(t>1)t=1;
var k=(T.rock>0)?Math.min(1,T.rock*t*t):0;
col[o*3]=base[0]*(0.72+0.5*t)*(1-k)+rock[0]*k;
col[o*3+1]=base[1]*(0.72+0.5*t)*(1-k)+rock[1]*k;
col[o*3+2]=base[2]*(0.72+0.5*t)*(1-k)+rock[2]*k;
}
var idx=[],q=(n>256)?new Uint32Array((n-1)*(n-1)*6):new Uint16Array((n-1)*(n-1)*6),p=0;
for(j=0;j<n-1;j++)for(i=0;i<n-1;i++){
var a=j*n+i,b=a+1,c=a+n,dd=c+1;
q[p++]=a;q[p++]=c;q[p++]=b;q[p++]=b;q[p++]=c;q[p++]=dd;
}
var g=new T3.BufferGeometry();
g.setAttribute('position',new T3.BufferAttribute(pos,3));
g.setAttribute('color',new T3.BufferAttribute(col,3));
g.setIndex(new T3.BufferAttribute(q,1));
g.computeVertexNormals();
var mat=new T3.MeshStandardMaterial({vertexColors:true,roughness:0.95,metalness:0.0,side:T3.DoubleSide});
var mesh=new T3.Mesh(g,mat);
return {mesh:mesh,n:n,lo:lo,hi:hi,quads:(n-1)*(n-1)};
}
function _rlsFit(){var st=window._rwLSt;if(!st||!st.g||!st.raw||!st.cam)return;
var g=st.g.children[0];if(!g)return;
var T3=window.THREE,r=st.raw,szv=r.szv;
var k=1.15/Math.max(szv.x,szv.z,0.001);
var place=function(kk){g.scale.setScalar(kk);g.position.set(-r.ctr.x*kk,-r.minY*kk,-r.ctr.z*kk);};
place(k);
st.cam.updateMatrixWorld();st.cam.updateProjectionMatrix();
var reach=0,a,bi,cs,sn,px,pz,v=new T3.Vector3();
var bb=new T3.Box3().setFromObject(g);
if(isFinite(bb.min.x))for(a=0;a<8;a++){
cs=Math.cos(a*Math.PI/4);sn=Math.sin(a*Math.PI/4);
for(bi=0;bi<8;bi++){
px=(bi&1)?bb.max.x:bb.min.x; pz=(bi&4)?bb.max.z:bb.min.z;
v.set(px*cs-pz*sn,(bi&2)?bb.max.y:bb.min.y,px*sn+pz*cs).project(st.cam);
if(Math.abs(v.x)>reach)reach=Math.abs(v.x);
if(Math.abs(v.y)>reach)reach=Math.abs(v.y);
}
}
if(reach>0.92)place(k*=0.92/reach);
st.fitK=k;st.fitReach=reach;}
function _rlsBadge(T,built){var mb=document.getElementById('lsMesh');if(!mb)return;
var st=window._rwLSt;
if(st&&st.err){mb.textContent='could not build: '+st.err;mb.className='st-badge warn';return;}
if(!T||!built){mb.textContent='no heightfield';mb.className='st-badge warn';return;}
var acr=((T.n-1)*T.cs).toFixed(0);
mb.textContent=acr+' across · '+T.height.toFixed(1)+' tall · '+T.n+'×'+T.n+' cells';
mb.className='st-badge';}
function _rlsLoad(){var st=window._rwLSt;if(!st||st.dead)return;
var b=st.list[st.idx];if(!b)return;
var editing=!!st.edit;
var T=editing?st.edit.baked:(window._D3_TERR||{})[b.key];
var nm=editing?((st.edit.spec.name||'Custom landform')+(st.edit.dirty?' *':'')):b.label;
var ne=document.getElementById('lsName');if(ne)ne.textContent=nm;
var eb=document.getElementById('lsEditBtn');
if(eb){eb.textContent=editing?'✕ Close editor':(b.kind==='custom'?'🏔️ Edit':'🏔️ Customize');
eb.disabled=!editing&&b.sea;}
try{
var keepRot=(st.g&&st.g.rotation)?st.g.rotation.y:0;
if(st.holder&&st.sc){
try{st.g.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose();
if(o.material&&o.material.dispose)o.material.dispose();});}catch(_d){}
st.sc.remove(st.holder);st.holder=null;st.g=null;}
var T3=window.THREE;
var r=null;
try{r=_driftLandMesh(T,(typeof _d3terrSampleAt==='function')?_d3terrSampleAt:null,
(typeof _d3terrCovAt==='function')?_d3terrCovAt:null,T3);st.err=null;}
catch(_be){r=null;st.err=(_be&&(_be.message||_be))+'';}
_rlsBadge(T,!!r);
if(r&&st.sc){
var g=r.mesh;
var bb=new T3.Box3().setFromObject(g);
st.raw={ctr:bb.getCenter(new T3.Vector3()),szv:bb.getSize(new T3.Vector3()),minY:bb.min.y};
var holder=new T3.Group();holder.add(g);holder.rotation.y=keepRot;
st.sc.add(holder);st.holder=holder;st.g=holder;
_rlsFit();}
}catch(_le){try{window._rwLSt.err=(_le&&(_le.message||_le))+'';}catch(_le2){}}}
function landStudioNew(){var st=window._rwLSt;if(!st)return;
var b=st.list[st.idx],bases=_rwLSBases();
var base=(b&&!b.sea&&(window._D3_TERR||{})[b.key]&&!(window._D3_TERR||{})[b.key].custom)?b.key
:((b&&b.kind==='custom'&&_rwLSAll()[b.key.replace(/^lfc_/,'')])
?_rwLSAll()[b.key.replace(/^lfc_/,'')].base:bases[0]);
if(!base){alert('There is no land landform to base one on.');return;}
st.edit={id:null,spec:_rwLSDefault(base),dirty:true,baked:null};
_rlsBake();_rlsEditUI();_rlsLoad();}
function landStudioEdit(){var st=window._rwLSt;if(!st)return;
if(st.edit){st.edit=null;var ep=document.getElementById('lsEdit');if(ep)ep.className='st-edit';_rlsLoad();return;}
var b=st.list[st.idx];if(!b)return;
if(b.kind==='custom'){var id=b.key.replace(/^lfc_/,''),spec=_rwLSAll()[id];
if(!spec)return;
st.edit={id:id,spec:{name:spec.name,base:spec.base,hs:spec.hs,rg:spec.rg,st:spec.st,rock:spec.rock},
dirty:false,baked:null};}
else{if(b.sea)return;landStudioNew();return;}
_rlsBake();_rlsEditUI();_rlsLoad();}
function _rlsBake(){var st=window._rwLSt;if(!st||!st.edit)return;
var s=st.edit.spec,T=(window._D3_TERR||{})[s.base];
st.edit.baked=T?_driftLandBake(T,{name:s.name,hs:s.hs,rg:s.rg,st:s.st,rock:s.rock}):null;}
function _rlsEditUI(){var st=window._rwLSt;if(!st||!st.edit)return;
var ep=document.getElementById('lsEdit');if(!ep)return;
var s=st.edit.spec,bases=_rwLSBases(),i,h='';
h+='<h4>Landform</h4>'
+'<div class="ed-row"><label for="lsNm">Name</label><input type="text" id="lsNm" value="'+_htmlAttr(s.name||'')+'" oninput="landStudioSet(\'name\',this.value)"></div>'
+'<div class="ed-row"><label for="lsBase">Based on</label><select id="lsBase" onchange="landStudioSet(\'base\',this.value)">';
for(i=0;i<bases.length;i++)h+='<option value="'+_htmlAttr(bases[i])+'"'+(bases[i]===s.base?' selected':'')+'>'+escapeHtml((window._D3_TERR[bases[i]]||{}).name||bases[i])+'</option>';
h+='</select></div>'
+'<h4>Shape</h4>'
+_rlsSlider('hs','Height',0.3,2.5,0.05,s.hs,'×')
+_rlsSlider('rg','Detail',0,2.5,0.05,s.rg,'×')
+_rlsSlider('st','Benches',0,12,1,s.st,'')
+_rlsSlider('rock','Rock',0,1,0.05,s.rock,'')
+'<div class="ed-actions">'
+'<button type="button" class="st-btn primary" onclick="landStudioSaveSpec()">💾 Save</button>'
+(st.edit.id?'<button type="button" class="st-btn" onclick="landStudioDelete()">🗑️ Delete</button>':'')
+'<button type="button" class="st-btn" onclick="landStudioEdit()">✕ Close</button>'
+'</div>'
+'<div class="ed-row" style="margin-top:8px"><span class="st-note" style="margin:0">Benches at 0 is off. Detail is this landform’s own fine relief, damped or amplified — not added noise.</span></div>';
ep.innerHTML=h;ep.className='st-edit on';}
function _rlsSlider(k,label,mn,mx,stp,v,suf){
return '<div class="ed-row"><label for="lsS_'+k+'">'+label+'</label>'
+'<input type="range" id="lsS_'+k+'" min="'+mn+'" max="'+mx+'" step="'+stp+'" value="'+v+'" oninput="landStudioSet(\''+k+'\',this.value)">'
+'<output id="lsO_'+k+'">'+((stp<1)?(+v).toFixed(2):(v|0))+suf+'</output></div>';}
function landStudioSet(k,v){var st=window._rwLSt;if(!st||!st.edit)return;
if(k==='name')st.edit.spec.name=String(v);
else if(k==='base')st.edit.spec.base=String(v);
else st.edit.spec[k]=(k==='st')?(parseInt(v,10)||0):(parseFloat(v)||0);
st.edit.dirty=true;
var o=document.getElementById('lsO_'+k);
if(o)o.textContent=(k==='st')?String(st.edit.spec.st):(+st.edit.spec[k]).toFixed(2)+(k==='rock'?'':'×');
if(k!=='name'){_rlsBake();_rlsLoad();}
else{var ne=document.getElementById('lsName');if(ne)ne.textContent=(st.edit.spec.name||'Custom landform')+' *';}}
function landStudioSaveSpec(){var st=window._rwLSt;if(!st||!st.edit)return;
var id=st.edit.id||('l'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36));
if(!_rwLSSave(id,st.edit.spec))return;
_rwLSRegister(id);
st.edit.id=id;st.edit.dirty=false;
st.list=landStudioList();
for(var i=0;i<st.list.length;i++)if(st.list[i].key===_rwLSKey(id)){st.idx=i;break;}
st.edit=null;var ep=document.getElementById('lsEdit');if(ep)ep.className='st-edit';
_rlsRender();_rlsLoad();
var n=document.getElementById('lsNote');if(n)n.textContent='Saved — it is in the Landforms tool now.';}
function landStudioDelete(){var st=window._rwLSt;if(!st||!st.edit||!st.edit.id)return;
if(!confirm('Delete "'+(st.edit.spec.name||'this landform')+'"? Maps that already carry it will simply not build it.'))return;
_rwLSDel(st.edit.id);
st.edit=null;var ep=document.getElementById('lsEdit');if(ep)ep.className='st-edit';
st.list=landStudioList();st.idx=Math.min(st.idx,st.list.length-1);
_rlsRender();_rlsLoad();}
function landStudioPlace(){var st=window._rwLSt,b=st&&st.list[st.idx];
var key=b?b.key:null;
landStudioClose();
try{if(typeof driftLaunch==='function')driftLaunch('map');}catch(_m){}
var _n=0,_t=setInterval(function(){
var up=(typeof _da!=='undefined'&&_da&&_da.view3d)||(typeof driftLaunch!=='function');
if(!up&&++_n<120)return;
clearInterval(_t);
try{if(key&&typeof driftLandPick==='function')driftLandPick(key);
if(typeof driftLandToggle==='function'&&!(typeof _da!=='undefined'&&_da&&_da.lfmode))driftLandToggle();
}catch(_e){}
},250);}
_rwLSBoot();
function _rwMineRefGet(k){if(!k)return null;try{var v=_rwRefRead('rcgMineRef_'+k);if(v)return v;}catch(_e){}return null;}
function mineStudioRef(inp){try{var f=inp.files&&inp.files[0];if(!f)return;var st=window._rwMSt;if(!st)return;
var b=st.list[st.idx];if(!b)return;
_rwRefAttach(f,'rcgMineRef_'+b.key,null,_rmsRefShow,null);
inp.value='';}catch(_e){}}
function mineStudioRefClear(){try{var st=window._rwMSt;if(!st)return;var b=st.list[st.idx];if(!b)return;
_rwRefDrop('rcgMineRef_'+b.key);_rmsRefShow();}catch(_e){}}
function _rmsRefShow(){var st=window._rwMSt;if(!st)return;var side=document.getElementById('msSide');if(!side)return;
var b=st.list[st.idx];var src=b?_rwMineRefGet(b.key):null;
side.innerHTML=src?'<img src="'+src+'" alt="">'
:'<span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span>';}
function mineStudioList(){var out=[],seen={},i,j;
try{
for(i=0;i<_D3_MINE_GROUPS.length;i++){var G=_D3_MINE_GROUPS[i];
for(j=0;j<G[1].length;j++){var k=G[1][j],e=_D3_MINE_SITES[k];if(!e||seen[k])continue;
seen[k]=1;out.push({key:k,label:e.n||k,grp:G[0],w:e.w,d:e.d,tris:e.t||0});}}
for(var k2 in _D3_MINE_SITES)if(_D3_MINE_SITES.hasOwnProperty(k2)&&!seen[k2]){
var e2=_D3_MINE_SITES[k2];out.push({key:k2,label:e2.n||k2,grp:'Other',w:e2.w,d:e2.d,tris:e2.t||0});}
}catch(_e){}
return out;}
function mineStudioOpen(startKey){try{if(document.getElementById('rcgMineStudio'))return;
var d=document.createElement('div');d.id='rcgMineStudio';
d.innerHTML=''
+'<div class="st-head"><h2>⛏️ Mining Studio</h2><div class="st-swap" title="Switch studio"><button type="button" onclick="mineStudioClose();rcgStudioOpen();">🏗️ Buildings</button><button type="button" onclick="mineStudioClose();carStudioOpen();">🏎️ Cars</button><button type="button" onclick="mineStudioClose();vehStudioOpen();">🚚 Vehicles</button><button type="button" onclick="mineStudioClose();trainStudioOpen();">🚂 Trains</button><button type="button" onclick="mineStudioClose();boatStudioOpen();">⛵ Boats</button><button type="button" onclick="mineStudioClose();airStudioOpen();">✈️ Aircraft</button><button type="button" onclick="mineStudioClose();landStudioOpen();">⛰️ Landforms</button><button type="button" class="on">⛏️ Mining</button></div>'
+'<button type="button" class="st-listbtn" onclick="rcgStudioListTog()">☰ Sites</button>'
+'<button type="button" class="st-btn" id="msCmpBtn" onclick="mineStudioCompare()">⚖️ Compare</button>'
+'<span class="hint">drag spin · wheel zoom · ↑↓ walk list · Esc close</span>'
+'<button type="button" class="st-x" onclick="mineStudioClose()">✕</button></div>'
+'<div class="st-body"><div class="st-list" id="msList"></div>'
+'<div class="st-main"><div class="st-canvasWrap"><canvas id="msCv"></canvas></div>'
+'<div class="st-side on" id="msSide"><span class="none">No reference photo yet.<br>📎 Attach one below to compare.</span></div></div></div>'
+'<div class="st-foot"><span class="st-name" id="msName">…</span><span class="st-badge" id="msMesh">…</span>'
+'<span class="st-size" title="This site’s own size, on every map you open."><label for="msScl">This site</label>'
+'<input type="range" id="msScl" min="0" max="1" step="0.01" oninput="mineStudioSize(this.value,0)" onchange="mineStudioSize(this.value,1)">'
+'<output id="msSclV">1.00×</output>'
+'<button type="button" class="st-mini" title="Back to the size it ships at" onclick="mineStudioSizeReset()">↺</button></span>'
+'<button type="button" class="st-btn primary" onclick="mineStudioPlace()">🗺️ Place on a map</button>'
+'<button type="button" class="st-btn" data-fresh onclick="document.getElementById(\'msFile\').click()">📎 Reference</button>'
+'<input type="file" id="msFile" accept="image/*" style="display:none" onchange="mineStudioRef(this)">'
+'<button type="button" class="st-btn" onclick="mineStudioRefClear()">✖ Clear ref</button>'
+'<span class="st-note" id="msNote"></span></div>';
document.body.appendChild(d);
var L=mineStudioList(),i0=0;
if(startKey)for(var _s=0;_s<L.length;_s++)if(L[_s].key===startKey){i0=_s;break;}
window._rwMSt={list:L,idx:i0,ren:null,sc:null,cam:null,holder:null,g:null,raf:0,dead:false,
zoom:1,size:1,cmp:[],err:null,shown:[]};
window._rwMSt.size=_rmsSizeNow();
document.addEventListener('keydown',_rmsKey,true);
_rmsRender();_rmsRefShow();_rmsSizeSync();
_rcgStudioListAuto();
setTimeout(_rmsGL,60);
}catch(_e){}}
function mineStudioClose(){var d=document.getElementById('rcgMineStudio');if(!d)return;
d.classList.add('bye');var st=window._rwMSt;
if(st){st.dead=true;try{if(st.raf)cancelAnimationFrame(st.raf);}catch(_a){}
try{if(st.ro)st.ro.disconnect();}catch(_ro){}
try{if(st.ren){st.ren.dispose();if(st.ren.forceContextLoss)st.ren.forceContextLoss();}}catch(_r){}
window._rwMSt=null;}
document.removeEventListener('keydown',_rmsKey,true);
setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},240);}
function _rmsKey(e){if(!document.getElementById('rcgMineStudio'))return;var st=window._rwMSt;if(!st)return;
if(e.key==='Escape'){mineStudioClose();return;}
var ae=document.activeElement;if(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName))return;
if(e.key==='ArrowDown'){e.preventDefault();_rmsSel(Math.min(st.list.length-1,st.idx+1));}
else if(e.key==='ArrowUp'){e.preventDefault();_rmsSel(Math.max(0,st.idx-1));}}
function _rmsSel(i){var st=window._rwMSt;if(!st||!st.list[i])return;_rcgStudioListClose();
st.idx=i;st.size=_rmsSizeNow();_rmsSizeSync();_rmsRender();_rmsLoad();_rmsRefShow();}
function _rmsCollapsed(){try{return JSON.parse(__LS.getItem('rcgMineGrpCollapsed')||'[]');}catch(_e){return [];}}
function mineStudioGrpToggle(name){var c=_rmsCollapsed(),i=c.indexOf(name);
if(i>=0)c.splice(i,1);else c.push(name);
try{__LS.setItem('rcgMineGrpCollapsed',JSON.stringify(c));}catch(_e){}
_rmsRender();}
function _rmsRender(){var st=window._rwMSt;if(!st)return;var h='',i,coll=_rmsCollapsed();
var counts={};for(i=0;i<st.list.length;i++)counts[st.list[i].grp]=(counts[st.list[i].grp]||0)+1;
function hd(name){var c=coll.indexOf(name)>=0;
return '<div class="st-grphd tog'+(c?' closed':'')+'" onclick="mineStudioGrpToggle(\''+_jsAttr(name)+'\')" title="'+(c?'Expand':'Collapse')+'"><span class="car">'+(c?'▸':'▾')+'</span><span class="gl">'+escapeHtml(name)+'</span><span class="n">'+counts[name]+'</span></div>';}
for(i=0;i<st.list.length;i++){var b=st.list[i];
if(i===0||st.list[i-1].grp!==b.grp)h+=hd(b.grp);
if(coll.indexOf(b.grp)>=0)continue;
var sz=_rmsSizeOf(b.key),on=st.cmp.indexOf(b.key)>=0;
h+='<div class="st-item'+(i===st.idx?' on':'')+'" onclick="_rmsSel('+i+')"><span>'
+(on?'⚖️ ':'')+escapeHtml(b.label)
+(Math.abs(sz-1)>0.005?' <em class="bs-sz">'+sz.toFixed(2)+'×</em>':'')+'</span></div>';}
var le=document.getElementById('msList');if(le)le.innerHTML=h;
var cb=document.getElementById('msCmpBtn');
if(cb){var b2=st.list[st.idx],inc=b2&&st.cmp.indexOf(b2.key)>=0;
cb.textContent=inc?'✖ Unpin':(st.cmp.length?'⚖️ Pin this too':'⚖️ Compare');
cb.classList.toggle('primary',!!(st.cmp.length&&!inc));}
var on2=document.querySelector('#msList .st-item.on');if(on2&&on2.scrollIntoView)on2.scrollIntoView({block:'nearest'});}
function _rmsGL(){var st=window._rwMSt;if(!st||st.dead)return;try{
if(typeof THREE==='undefined'||typeof _D3==='undefined')throw new Error('no3d');
var cv=document.getElementById('msCv'),wrap=cv.parentNode;
var W=wrap.clientWidth||700,H=wrap.clientHeight||480;
st.ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
st.ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));st.ren.setSize(W,H,false);
try{st.ren.outputEncoding=THREE.sRGBEncoding;st.ren.toneMapping=THREE.ACESFilmicToneMapping;
st.ren.toneMappingExposure=0.56;}catch(_o){}
st.sc=new THREE.Scene();st.VS=1.0;var asp=W/H;
st.cam=new THREE.OrthographicCamera(-st.VS*asp,st.VS*asp,st.VS,-st.VS,0.1,200);
st.cam.position.set(1.5,1.1,1.5);st.cam.lookAt(0,0.1,0);
_d3dayRig(st.sc,{dist:6});
cv.style.touchAction='none';
cv.addEventListener('pointerdown',function(e){st.drag={x:e.clientX,r:st.g?st.g.rotation.y:0};try{cv.setPointerCapture(e.pointerId);}catch(_p){}});
cv.addEventListener('pointermove',function(e){if(!st.drag)return;if(st.g)st.g.rotation.y=st.drag.r+(e.clientX-st.drag.x)*0.012;});
window.addEventListener('pointerup',function(){if(window._rwMSt)window._rwMSt.drag=null;});
cv.addEventListener('wheel',function(e){e.preventDefault();st.zoom=Math.max(0.4,Math.min(4,st.zoom*(e.deltaY>0?0.92:1.08)));st.cam.zoom=st.zoom;st.cam.updateProjectionMatrix();},{passive:false});
st.W=W;st.H=H;
var RO=window.ResizeObserver;
if(RO){st.ro=new RO(function(){if(st.dead||!st.ren||!st.cam)return;
st.W=Math.max(50,wrap.clientWidth||W);st.H=Math.max(50,wrap.clientHeight||H);
st.ren.setSize(st.W,st.H,false);
var a2=st.W/st.H;st.cam.left=-st.VS*a2;st.cam.right=st.VS*a2;st.cam.updateProjectionMatrix();});
st.ro.observe(wrap);}
(function loop(){if(st.dead)return;st.raf=requestAnimationFrame(loop);
if(!st.drag&&st.g)st.g.rotation.y+=0.003;
st.ren.render(st.sc,st.cam);})();
_rmsLoad();
}catch(_e){var n=document.getElementById('msNote');if(n)n.textContent='3D preview needs WebGL.';}}
function _rmsBadge(){var mb=document.getElementById('msMesh');if(!mb)return;var st=window._rwMSt;if(!st)return;
if(st.err){mb.textContent='could not build: '+st.err;mb.className='st-badge bad';return;}
var keys=_rmsKeys(),i,waiting=[],failed=[];
for(i=0;i<keys.length;i++){var e=(typeof _D3GLB!=='undefined')?_D3GLB[_d3siteGlbName(keys[i])]:null;
if(!e||e.state==='load')waiting.push(keys[i]);else if(e.state==='fail')failed.push(keys[i]);}
if(failed.length){mb.innerHTML='model failed · <a href="#" onclick="mineStudioRetry();return false;">retry</a>';
mb.className='st-badge bad';return;}
if(waiting.length){mb.textContent='downloading '+waiting.length+' model'+(waiting.length>1?'s':'')+'…';
mb.className='st-badge warn';return;}
var txt=[],n=0;
for(i=0;i<keys.length;i++){var k=keys[i],h=_d3mineSiteHalf(k,1),e2=_D3_MINE_SITES[k];
if(h)txt.push((_rmsLabel(k))+' '+(h.x*2).toFixed(1)+'×'+(h.z*2).toFixed(1));
n+=(_D3._siteMeshes&&_D3._siteMeshes[k])||0;}
mb.textContent=txt.join(' · ')+' units'+(n?' · '+n.toLocaleString()+' meshes':'');
mb.className='st-badge';}
function _rmsLabel(k){var e=_D3_MINE_SITES[k];return (e&&e.n)||k;}
function mineStudioRetry(){var st=window._rwMSt;if(!st)return;var keys=_rmsKeys(),i;
for(i=0;i<keys.length;i++){var nm=_d3siteGlbName(keys[i]);
try{delete _D3GLB[nm];}catch(_e){}
try{if(typeof _D3GLBTRY!=='undefined')_D3GLBTRY[nm]=0;}catch(_e2){}}
_rmsLoad();}
function _rmsKeys(){var st=window._rwMSt;if(!st)return [];
var b=st.list[st.idx],cur=b?b.key:null;
if(!st.cmp.length)return cur?[cur]:[];
var o=st.cmp.slice(0);
if(cur&&o.indexOf(cur)<0)o.push(cur);
return o;}
var _MS_CMP_MAX=4;
function _rmsLoad(){var st=window._rwMSt;if(!st||st.dead||!st.sc)return;
var keys=_rmsKeys(),T=window.THREE;
var nm=keys.length>1?(keys.length+' sites side by side'):_rmsLabel(keys[0]||'');
var ne=document.getElementById('msName');if(ne)ne.textContent=nm;
try{
var keepRot=(st.g&&st.g.rotation)?st.g.rotation.y:0;
if(st.holder){st.sc.remove(st.holder);st.holder=null;st.g=null;}
st.err=null;st.shown=[];
var i,pend=0;
for(i=0;i<keys.length;i++){var e=(typeof _D3GLB!=='undefined')?_D3GLB[_d3siteGlbName(keys[i])]:null;
if(!e||e.state!=='ok'){pend++;(function(want){
try{_d3bldGlbQueue(want,function(){var s2=window._rwMSt;if(!s2||s2.dead)return;
var e2=(typeof _D3GLB!=='undefined')?_D3GLB[want]:null;
if(e2&&e2.state==='load')return;
_rmsLoad();});}catch(_q){}
})(_d3siteGlbName(keys[i]));}}
var holder=new T.Group(),models=[],tot=0,maxd=0;
for(i=0;i<keys.length;i++){
var k=keys[i],g=null;
try{g=_d3siteModel(k);}catch(_bm){st.err=(_bm&&_bm.message)||String(_bm);}
if(!g)continue;
var c=g.clone(true),h=_d3mineSiteHalf(k,1);
models.push({k:k,o:c,hx:h?h.x:1,hz:h?h.z:1});
st.shown.push(k);tot+=(h?h.x*2:0);maxd=Math.max(maxd,h?h.z*2:0);
}
_rmsBadge();
if(!models.length){st.holder=null;st.g=null;return;}
var gap=Math.max(1,maxd*0.10),span=tot+gap*(models.length-1),cur=-span/2;
for(i=0;i<models.length;i++){var M=models[i];
M.o.position.x=cur+M.hx;cur+=M.hx*2+gap;
holder.add(M.o);}
var bb=_d3solidBB(holder,T),ctr=bb.getCenter(new T.Vector3()),szv=bb.getSize(new T.Vector3());
var k2=Math.min(0.62/Math.max(szv.y,0.001),1.30/Math.max(szv.x,szv.z,0.001));
var hw=(st.cam&&st.cam.right>0)?st.cam.right:1.14;
var r=0.5*Math.sqrt(szv.x*szv.x+szv.z*szv.z)*k2;
if(r>hw*0.94)k2*=(hw*0.94)/r;
holder.scale.setScalar(k2);
holder.position.set(-ctr.x*k2,-bb.min.y*k2,-ctr.z*k2);
var outer=new T.Group();outer.add(holder);outer.rotation.y=keepRot;
st.sc.add(outer);st.holder=outer;st.g=outer;
}catch(_le){try{window._rwMSt.err=(_le&&(_le.message||_le))+'';}catch(_l2){}}}
function mineStudioCompare(){var st=window._rwMSt;if(!st)return;var b=st.list[st.idx];if(!b)return;
var i=st.cmp.indexOf(b.key);
if(i>=0)st.cmp.splice(i,1);
else{
if(st.cmp.length>=_MS_CMP_MAX-1){
try{if(typeof showToast==='function')showToast('Comparing '+_MS_CMP_MAX+
' at a time - these are the heaviest models in the app');}catch(_t){}
return;}
st.cmp.push(b.key);}
_rmsRender();_rmsLoad();}
function _rmsSizeOf(key){try{return driftMineSizeGet(key);}catch(_e){return 1;}}
function _rmsSizeNow(){var st=window._rwMSt;if(!st)return 1;var b=st.list[st.idx];
return b?_rmsSizeOf(b.key):1;}
function _rmsSizeSync(){var st=window._rwMSt;if(!st)return;
var r=document.getElementById('msScl'),o=document.getElementById('msSclV');
if(r&&document.activeElement!==r&&typeof driftScaleVal2Pos==='function')r.value=driftScaleVal2Pos(st.size);
if(o)o.textContent=st.size.toFixed(2)+'×';}
function mineStudioSize(pos,commit){var st=window._rwMSt;if(!st)return;var b=st.list[st.idx];if(!b)return;
st.size=(typeof driftScalePos2Val==='function')?driftScalePos2Val(pos):1;
_rmsSizeSync();
if(commit){try{driftMineSizeSet(b.key,st.size);}catch(_e){}_rmsRender();_rmsLoad();}}
function mineStudioSizeReset(){var st=window._rwMSt;if(!st)return;var b=st.list[st.idx];if(!b)return;
try{driftMineSizeSet(b.key,null);}catch(_e){}
st.size=_rmsSizeNow();_rmsSizeSync();_rmsRender();_rmsLoad();}
function mineStudioPlace(){var st=window._rwMSt,b=st&&st.list[st.idx];
var key=b?b.key:null;
mineStudioClose();
try{if(typeof driftLaunch==='function')driftLaunch('map');}catch(_m){}
var n=0,t=setInterval(function(){
var up=(typeof _da!=='undefined'&&_da&&_da.view3d)||(typeof driftLaunch!=='function');
if(!up&&++n<120)return;
clearInterval(t);
try{if(key&&typeof _d3siteArm==='function')_d3siteArm(key);}catch(_e){}
},250);}
