// Shared discovery surface. Venue-specific seasons retain their original provenance.
const cityCatalogues = {
 ...CITY_CATALOGUES,
 sydney: {...CITY_CATALOGUES.sydney, shows: SHOWS, venues: VENUES},
 melbourne: {...CITY_CATALOGUES.melbourne, shows: MELBOURNE_SHOWS, venues: MELBOURNE_VENUES}
};
const citySlugs = Object.keys(cityCatalogues);
function emptyFilters() {
 return {q:'', genre:'all', festival:'all', scale:'all', venue:'all',
         period:'all', pick:'', sort:'recommended', archive:false, page:1};
}
const browseStates = Object.fromEntries(citySlugs.map(city => [city, emptyFilters()]));
let browseCity = 'sydney';
const currentCity = () => cityCatalogues[browseCity];
const cityLabel = () => T(currentCity().name, currentCity().zh);
function cityPath(city, kind='', id='') {
 const prefix = city === 'sydney' ? '' : city + '/';
 return '#/' + prefix + kind + (id ? '/' + id : '');
}
const browsePath = (kind, id) => cityPath(browseCity, kind, id);
function cityRoute(parts) {
 const hasCity = citySlugs.includes(parts[0]);
 const offset = hasCity ? 1 : 0;
 return {city:hasCity ? parts[0] : 'sydney', kind:parts[offset] || '', id:parts[offset+1]};
}
const browseToday = () => new Intl.DateTimeFormat('en-CA', {
 timeZone:currentCity().timezone, year:'numeric', month:'2-digit', day:'2-digit'
}).format(new Date());
const addDays=(day,n)=>{const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
function dateWindow(period,pick,today=browseToday()){
 if(period==='today')return [today,today];
 if(period==='weekend'){const weekday=new Date(today+'T12:00:00Z').getUTCDay();const saturday=addDays(today,weekday===0?-1:weekday===6?0:6-weekday);return [saturday,addDays(saturday,1)];}
 if(period==='next7')return [today,addDays(today,6)];
 if(period==='pick'&&/^\d{4}-\d{2}-\d{2}$/.test(pick))return [pick,pick];
 if(/^\d{4}-\d{2}$/.test(period))return [period+'-01',addDays(new Date(Date.UTC(Number(period.slice(0,4)),Number(period.slice(5)),1)).toISOString().slice(0,10),-1)];
 return null;
}
const browseShows=()=>currentCity().shows;
const browseVenues=()=>currentCity().venues;
const browseVenue=s=>browseVenues().find(v=>v.id===s.venue);
function showState(s,today=browseToday()){
 if(s.dateNeedsReview)return T('Dates under review','演期待复核');
 if(s.end<today)return T('Ended','已结束');
 if(s.start<=today&&s.end<=addDays(today,30))return T('Closing soon','即将闭幕');
 if(s.start<=today)return T('On now','正在上演');
 if(s.start<=addDays(today,30))return T('Opening soon','即将开演');
 return T('Upcoming','后续演出');
}
function showPrice(s){if(!Number.isFinite(s.price)||s.price<0)return T('Check official price','查看官方票价');if(s.price===0)return T('Free','免费');const price=Number.isInteger(s.price)?String(s.price):s.price.toFixed(2);return T(`From $${price}`,`$${price} 起`);}
function discoveryCard(s){const v=browseVenue(s),shown=browseCity==='sydney'?displayShow(s):s;return `<article class="show-card discovery-card"><a class="art" href="${browsePath('show',s.id)}" tabindex="-1" aria-hidden="true">${s.image?`<img src="${esc(s.image)}" alt="" loading="lazy" width="480" height="640">`:''}<div class="poster-fallback" ${s.image?'hidden':''}><span>${esc(label(s.genre))}</span><strong>${esc(s.title)}</strong><small>${esc(v.name)}</small></div></a><div class="card-body"><div class="card-top"><span class="tag ${cls(s.genre)}">${esc(label(s.genre))}</span>${s.festival?`<span class="tag festival">${esc(s.festival)}</span>`:''}<span class="status">${showState(s)}</span></div><h3><a href="${browsePath('show',s.id)}">${esc(shown.title)}</a></h3><a class="venue-link" href="${browsePath('venue',v.id)}">${esc(v.name)}<span>${esc(v.area)}</span></a><p class="card-date">${day(s.start)} – ${day(s.end)}</p><div class="card-meta">${ext(s.booking||s.source,showPrice(s),'price-link')}${ext(s.source,T('Official listing','官方详情'),'official-link')}</div></div></article>`;}
function recommendationSets(today=browseToday()){
 const live=browseShows().filter(s=>!s.dateNeedsReview&&s.end>=today&&s.start<=addDays(today,90)),weekend=dateWindow('weekend','',today);
 const ranked=rankShows(live,today,browseCity);
 const current=ranked.filter(s=>s.start<=today);
 // Keep the home preview representative when a large festival shares the city
 // with long-running major productions. The full ranked list remains available.
 const onNow=browseCity==='melbourne'&&current.some(s=>s.festival==='Melbourne Fringe')
  ?(()=>{const fringe=current.filter(s=>s.festival==='Melbourne Fringe'),other=current.filter(s=>s.festival!=='Melbourne Fringe');const featured=[...other.slice(0,2),...fringe.slice(0,2)],ids=new Set(featured.map(s=>s.id));return [...featured,...current.filter(s=>!ids.has(s.id))];})()
  :current;
 return [
 {key:'current',en:'On now',zh:'正在上演',items:onNow},
 {key:'weekend',en:'This weekend',zh:'这个周末',items:ranked.filter(s=>s.start<=weekend[1]&&s.end>=weekend[0])},
 {key:'opening',en:'Opening soon',zh:'即将开演',items:ranked.filter(s=>s.start>today&&s.start<=addDays(today,30)).sort((a,b)=>a.start.localeCompare(b.start))},
 {key:'closing',en:'Closing soon',zh:'即将闭幕',items:ranked.filter(s=>s.start<=today&&s.end<=addDays(today,30)).sort((a,b)=>a.end.localeCompare(b.end))},
 {key:'musicals',en:'Musicals',zh:'音乐剧',items:ranked.filter(s=>s.genre==='音乐剧')},
 {key:'plays',en:'Plays',zh:'话剧',items:ranked.filter(s=>s.genre==='话剧')}
 ];
}
const selectedShowDates={};
let performanceRefreshTimer=null;
function startPerformanceRefresh(render){stopPerformanceRefresh();if(typeof window.setInterval!=='function')return;const signature=()=>`${selectedShowDate()}|${todaySessions(selectedShowDate()).map(({show,time})=>show.id+':'+time).join(',')}`;let previous=signature();performanceRefreshTimer=window.setInterval(()=>{const next=signature();if(next!==previous){previous=next;render();}},15000);}
function stopPerformanceRefresh(){if(performanceRefreshTimer!==null&&typeof window.clearInterval==='function')window.clearInterval(performanceRefreshTimer);performanceRefreshTimer=null;}
const selectedShowDate=()=>selectedShowDates[browseCity]||browseToday();
function localPerformanceNow(instant=new Date()){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:currentCity().timezone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(instant).map(p=>[p.type,p.value]));return {date:`${parts.year}-${parts.month}-${parts.day}`,time:`${parts.hour}:${parts.minute}`};}
function validShowDate(value){return /^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value+'T12:00:00Z'))&&new Date(value+'T12:00:00Z').toISOString().slice(0,10)===value;}
function showDateTitle(date){const today=browseToday();return date===today?T('Today on stage','今天演什么'):date===addDays(today,1)?T('Tomorrow on stage','明天演什么'):date===addDays(today,2)?T('The day after tomorrow','后天演什么'):T('On stage this day','这天演什么');}
function showDateControls(date){return `<div class="show-date-controls"><label class="show-date-picker"><span>${T('Choose date','选择日期')}</span><input type="date" data-show-calendar value="${date}" aria-label="${T('Pick a performance date','选择演出日期')}"></label></div>`;}
function bindShowDateControls(render){document.querySelectorAll('[data-show-calendar]').forEach(input=>input.onchange=()=>{if(!validShowDate(input.value))return;selectedShowDates[browseCity]=input.value;if((location.hash||'').split('?')[0]===browsePath('today')){const hash=`${browsePath('today')}?date=${input.value}`;window.history?.replaceState(null,'',hash);currentBrowseHash=hash;showReturnHashes[browseCity]=hash;}render();});}
function todaySessions(date=browseToday(),now=localPerformanceNow()){
 return browseShows().flatMap(s=>{
  if(s.dateNeedsReview||s.start>date||s.end<date||['cancelled','withdrawn'].includes(s.status))return [];
  return (Array.isArray(s.sessions)?s.sessions:[]).filter(t=>Array.isArray(t)&&t[0]===date&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t[1])&&(date!==now.date||t[1]>now.time)&&!/cancel/i.test(String(t[2]||''))).map(t=>({show:s,time:t[1],note:t[2]||''}));
 }).sort((a,b)=>a.time.localeCompare(b.time)||a.show.title.localeCompare(b.show.title));
}
function todayDateLabel(date){return new Intl.DateTimeFormat(locale==='zh'?'zh-CN':'en-AU',{timeZone:'UTC',month:'long',day:'numeric',weekday:'long'}).format(new Date(date+'T12:00:00Z'));}
function todaySessionCard(item){const s=item.show,v=browseVenue(s),shown=browseCity==='sydney'?displayShow(s):s,href=browsePath('show',s.id);return `<article class="today-card"><a class="today-art" href="${href}" tabindex="-1" aria-hidden="true">${s.image?`<img src="${esc(s.image)}" alt="" loading="lazy">`:`<span>${esc(shown.title)}</span>`}</a><div class="today-info"><h3><a href="${href}">${esc(shown.title)}</a></h3><p>${esc(label(s.genre))} · ${esc(v?.name||'')}</p><p>${esc(v?.area||'')}${item.note==='Preview'?` · ${T('Preview','预演')}`:''}</p><div class="today-actions"><a href="${href}">${T('Show details →','演出详情 →')}</a>${ext(s.booking||s.source,T('Official tickets','官方购票'))}</div></div></article>`;}
function todayTimeGroups(items){const groups=[];for(const item of items){let group=groups[groups.length-1];if(!group||group.time!==item.time){group={time:item.time,items:[]};groups.push(group);}group.items.push(item);}return groups;}
function todayTimeline(groups){return `<div class="today-list">${groups.map(group=>`<div class="today-slot"><div class="today-marker"><time datetime="${esc(group.time)}">${esc(group.time)}</time></div><div class="today-slot-cards">${group.items.map(todaySessionCard).join('')}</div></div>`).join('')}</div>`;}
function todayEmpty(date){return `<p class="today-empty">${date===browseToday()?T("No more confirmed performances starting today. Check the official programmes for updates.","今天已无尚未开演的已核实场次。最新安排请查看剧院官网。") : T(`No confirmed performance times in our catalogue for ${todayDateLabel(date)}. Check the official programmes.`,`目前没有收录到 ${todayDateLabel(date)} 已核实的场次，请查看剧院官网。`)}</p>`;}
function todayPreview(){const date=selectedShowDate(),items=todaySessions(date),groups=todayTimeGroups(items),previewGroups=groups.slice(0,4),previewCount=previewGroups.reduce((n,group)=>n+group.items.length,0),allHref=`${browsePath('today')}?date=${date}`;return `<section class="recommend-section today-section" aria-label="${T('Performances by date','按日期查看演出')}"><div class="section-head"><h2>${showDateTitle(date)}</h2><a href="${allHref}" class="see-all">${T('See all →','查看全部 →')}</a></div><p class="today-date">${todayDateLabel(date)} · ${cityLabel()} ${T('local time','当地时间')}</p>${showDateControls(date)}${items.length?todayTimeline(previewGroups):todayEmpty(date)}${items.length>previewCount?`<a class="today-more" href="${allHref}">${T(`See all ${items.length} confirmed performances →`,`查看全部 ${items.length} 场已核实演出 →`)}</a>`:''}<p class="today-disclaimer">${T('Only published times in our checked calendars are shown. Confirm the session and availability with the organiser.','仅显示已收录并核实的逐场时间；场次及余票请向主办方确认。')}</p></section>`;}
function bindRecommendMore(groups){document.querySelectorAll('[data-recommend-more]').forEach(button=>{button.onclick=()=>{const group=groups.find(item=>item.key===button.dataset.recommendMore);if(!group)return;const grid=document.querySelector(`[data-recommend-grid="${group.key}"]`);if(!grid)return;grid.innerHTML=group.items.map(discoveryCard).join('');button.closest('.more-row').remove();};});}
function homeGroups() {
 if (browseCity === 'sydney' || browseCity === 'melbourne') return recommendationSets();
 // Smaller catalogues may contain only long-lead announcements.
 const today = browseToday();
 const items = browseShows().filter(show => show.end >= today && !show.dateNeedsReview &&
   !['cancelled','withdrawn'].includes(show.status)).sort((a,b) => a.start.localeCompare(b.start));
 return [{key:'all', en:'Current & upcoming shows', zh:'当期与后续演出', items}];
}
function recommendPage(){const groups=homeGroups();shell('recommend',`<div class="discovery-intro compact-intro"><h1>${T('What’s on','近期演出')}</h1></div><div class="recommend-sections"><div id="today-preview">${todayPreview()}</div>${groups.map(group=>`<section class="recommend-section"><div class="section-head"><h2>${T(group.en,group.zh)}</h2><a href="${browsePath('catalogue')}?group=${group.key}" class="see-all">${T('See all →','查看全部 →')}</a></div>${group.key==='weekend'?`<p class="date-note">${T('Seasons overlapping this weekend. Check individual performance dates.','演期覆盖本周末；具体场次请查看官方日期。')}</p>`:group.key==='current'?`<p class="date-note">${T('Seasons currently running. Check the official listing for individual performances.','当前演期中的节目；具体开演日期请查看官网。')}</p>`:''}<div class="poster-grid" data-recommend-grid="${group.key}">${group.items.length?group.items.slice(0,4).map(discoveryCard).join(''):`<p class="section-empty">${T('No reviewed shows in this section yet.','这一组暂无已核实的演出。')}</p>`}</div>${group.items.length>4?`<div class="more-row"><button type="button" class="btn outline" data-recommend-more="${group.key}">${T(`Show more · ${group.items.length-4} remaining`,`显示更多 · 还有 ${group.items.length-4} 条`)}</button></div>`:''}</section>`).join('')}</div>${browseCity==='melbourne'?melAnnouncements():''}`);const render=()=>{$('#today-preview').innerHTML=todayPreview();bindShowDateControls(render);};bindShowDateControls(render);bindRecommendMore(groups);startPerformanceRefresh(render);}
function todayPage(){const date=selectedShowDate(),items=todaySessions(date);shell('recommend',`<a class="breadcrumb" href="${browsePath()}">${T('← What’s on','← 返回近期演出')}</a><div class="discovery-intro"><p class="eyebrow">${cityLabel().toUpperCase()}</p><h1>${showDateTitle(date)}</h1><p class="subtle">${todayDateLabel(date)} · ${cityLabel()} ${T('local time','当地时间')}</p></div>${showDateControls(date)}<p class="today-count">${T(`${items.length} confirmed performances in our catalogue`,`已收录 ${items.length} 场演出`)}</p>${items.length?todayTimeline(todayTimeGroups(items)):todayEmpty(date)}<p class="today-disclaimer">${T('Only published times in our checked calendars are shown. Confirm the session and availability with the organiser.','仅显示已收录并核实的逐场时间；场次及余票请向主办方确认。')}</p>`);bindShowDateControls(todayPage);startPerformanceRefresh(todayPage);}
function discoveryChrome(){document.documentElement.lang=locale==='en'?'en-AU':'zh-CN';const labels={recommend:T('What’s on','近期演出'),catalogue:T('Discover','发现演出'),venues:T('Venues','剧院')};document.querySelectorAll('[data-nav]').forEach(a=>{a.textContent=labels[a.dataset.nav];a.href=browsePath(a.dataset.nav==='recommend'?'':a.dataset.nav);});const picker=$('#city-picker');
 picker.innerHTML=citySlugs.map(slug=>{
  const city=cityCatalogues[slug];
  return `<option value="${slug}">${esc(T(city.name,city.zh))}</option>`;
 }).join('');
 picker.value=browseCity;
 $('#language').textContent=locale==='en'?'中文':'English';$('#language').setAttribute('aria-label',T('Switch to Chinese','切换到英文'));$('nav').setAttribute('aria-label',T('Main navigation','主导航'));$('.skip').textContent=T('Skip to content','跳至内容');$('#city-picker').setAttribute('aria-label',T('Choose city','选择城市'));document.querySelectorAll('.brand').forEach(a=>a.href=browsePath());$('footer').innerHTML=`<div><a class="brand" href="${browsePath()}">theatre<span>diary.</span></a><p>${T('Discover theatre across Australia.','发现澳洲各地的舞台演出。')}</p></div><div class="footer-links"><a href="${browsePath('about')}">${T('About','关于')}</a><a href="${browsePath('sources')}">${T('Data sources','数据来源')}</a><a href="${browsePath('contact')}">${T('Contact','联系')}</a><small>© 2026 Theatre Diary</small></div>`;}
// Filters stay on this device, so returning from a show keeps the catalogue context.
try{for(const city of citySlugs){const saved=JSON.parse(sessionStorage.getItem('theatre-browse-'+city)||'null');if(saved)Object.assign(browseStates[city],saved);}}catch{}
const browseScroll=new Map(),showReturnHashes={};let currentBrowseHash='',lastCatalogueHash='';
function persistBrowse(){try{sessionStorage.setItem('theatre-browse-'+browseCity,JSON.stringify(browseStates[browseCity]));}catch{}}
function searchText(value) {
 return value.toLowerCase().normalize('NFKC').replace(/[’‘]/g, "'").trim();
}
function browseFiltered(today=browseToday()){
 const f=browseStates[browseCity],range=dateWindow(f.period,f.pick,today),q=searchText(f.q);
 let shows=browseShows().filter(s=>{
 if(['cancelled','withdrawn'].includes(s.status))return false;
 const v=browseVenue(s),text=searchText([s.title,...(s.aliases||[]),s.company,s.genre,s.scale,EN_LABELS[s.genre],EN_LABELS[s.scale],v?.name,v?.area,s.space,s.desc,s.descZh,EN_SHOWS[s.id]?.desc].join(' '));
 if(!text.includes(q)||f.genre!=='all'&&s.genre!==f.genre||f.festival!=='all'&&s.festival!==f.festival||f.scale!=='all'&&s.scale!==f.scale||f.venue!=='all'&&s.venue!==f.venue)return false;
 if(f.archive?s.end>=today:s.end<today)return false;
 if(range&&(s.start>range[1]||s.end<range[0]))return false;
 if(f.period==='current'&&s.start>today)return false;
 if(f.period==='opening'&&(s.start<=today||s.start>addDays(today,30)))return false;
 if(f.period==='closing'&&(s.start>today||s.end>addDays(today,30)))return false;
 return true;
 });
 if(f.sort==='date')return shows.sort((a,b)=>a.start.localeCompare(b.start)||a.title.localeCompare(b.title));
 if(f.sort==='closing')return shows.sort((a,b)=>a.end.localeCompare(b.end)||a.title.localeCompare(b.title));
 if(f.sort==='price')return shows.sort((a,b)=>(Number.isFinite(a.price)?a.price:Infinity)-(Number.isFinite(b.price)?b.price:Infinity)||a.start.localeCompare(b.start));
 return rankShows(shows,today,browseCity);
}
function advancedFields(prefix){const f=browseStates[browseCity],today=browseToday(),months=Array.from({length:12},(_,i)=>{const d=new Date(today+'T12:00:00Z');d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+i);return d.toISOString().slice(0,7);});const options=(pairs,value)=>pairs.map(([key,text])=>`<option value="${esc(key)}" ${key===value?'selected':''}>${esc(text)}</option>`).join('');return `<label>${T('Date','日期')}<select id="${prefix}-period">${options([['all',T('All dates','所有日期')],['today',T('Today','今天')],['weekend',T('This weekend','这个周末')],['next7',T('Next 7 days','未来 7 天')],['pick',T('Pick a date','选择日期')],['current',T('On now','正在上演')],['opening',T('Opening soon','即将开演')],['closing',T('Closing soon','即将闭幕')],...months.map(m=>[m,new Date(m+'-01T12:00:00Z').toLocaleDateString(locale==='en'?'en-AU':'zh-CN',{month:'long',year:'numeric'})])],f.period)}</select></label><label>${T('Pick a date','选择日期')}<input id="${prefix}-pick" type="date" value="${esc(f.pick)}"></label><label>${T('Genre','演出类别')}<select id="${prefix}-genre">${options([['all',T('All genres','所有类别')],...[...new Set(browseShows().map(s=>s.genre))].map(g=>[g,label(g)])],f.genre)}</select></label><label>${T('Festival','戏剧节')}<select id="${prefix}-festival">${options([['all',T('All festivals','所有戏剧节')],...[...new Set(browseShows().map(s=>s.festival).filter(Boolean))].map(x=>[x,x])],f.festival)}</select></label><label>${T('Production type','制作类型')}<select id="${prefix}-scale">${options([['all',T('All productions','所有制作')],...['商业巡演','专业制作','独立制作','社区剧团'].map(g=>[g,label(g)])],f.scale)}</select></label><label>${T('Venue','剧院')}<select id="${prefix}-venue">${options([['all',T('All venues','所有剧院')],...rankVenues(browseVenues(),browseCity).map(v=>[v.id,v.name])],f.venue)}</select></label><label class="archive-toggle"><input id="${prefix}-archive" type="checkbox" ${f.archive?'checked':''}> ${T('Ended shows archive','已结束演出档案')}</label>`;}
function cataloguePage(){const f=browseStates[browseCity];shell('catalogue',`<div class="catalogue-heading"><h1>${T('Discover','发现演出')}</h1><p class="subtle">${cityLabel()}</p></div><label class="catalogue-search"><span class="sr-only">${T('Search shows','搜索演出')}</span><input id="browse-search" type="search" value="${esc(f.q)}" placeholder="${T('Search shows, venues or suburbs…','搜索剧名、剧院或地区…')}"></label><div class="quick-filters"><button class="chip" data-period="today">${T('Today','今天')}</button><button class="chip" data-period="weekend">${T('This weekend','这个周末')}</button><button class="chip" data-period="next7">${T('Next 7 days','未来 7 天')}</button><button class="chip" data-genre="音乐剧">${T('Musicals','音乐剧')}</button><button class="chip" data-genre="话剧">${T('Plays','话剧')}</button>${fringeFestival()?`<button class="chip" data-festival="${esc(fringeFestival())}">Fringe</button>`:''}<button class="chip" data-period="closing">${T('Closing soon','即将闭幕')}</button><button class="chip" id="pick-date">${T('Pick a date','选择日期')}</button><button class="chip mobile-more" id="more-filters">${T('More filters','更多筛选')}</button></div><section class="advanced-filters" aria-label="${T('Filters','筛选条件')}">${advancedFields('desktop')}</section><dialog id="filter-dialog" aria-labelledby="filter-title"><form method="dialog"><div class="sheet-head"><h2 id="filter-title">${T('Filters','筛选条件')}</h2><button class="text-button" value="cancel" aria-label="${T('Close filters','关闭筛选')}">✕</button></div><div class="sheet-fields">${advancedFields('sheet')}</div><div class="sheet-actions"><button class="btn outline" id="sheet-reset" type="button">${T('Reset','重置')}</button><button class="btn primary" id="sheet-apply" type="button">${T('Show results','查看结果')}</button></div></form></dialog><div class="results-head catalogue-results-head"><p id="browse-count" role="status" aria-live="polite"></p><div><label class="sr-only" for="browse-sort">${T('Sort','排序')}</label><select id="browse-sort" title="${T('Recommended prioritises major productions and key venues, balanced with season dates.','推荐排序优先大型制作和重点剧院，并考虑演期。')}"><option value="recommended">${T('Recommended','推荐排序')}</option><option value="date">${T('Opening soon','即将开演')}</option><option value="closing">${T('Closing soon','即将闭幕')}</option><option value="price">${T('Price ↑','价格 ↑')}</option></select><button class="text-button" id="browse-reset">${T('Reset','重置')}</button></div></div><p id="browse-date-note" class="date-note"></p><section id="browse-results" class="poster-grid catalogue-grid" aria-label="${T('Shows','演出列表')}"></section>`);
 $('#browse-search').oninput=e=>{f.q=e.target.value;f.page=1;catalogueResults();};
 $('#browse-sort').value=f.sort;$('#browse-sort').onchange=e=>{f.sort=e.target.value;f.page=1;catalogueResults();};
 const update=()=>{f.page=1;catalogueResults();};
 for(const key of ['period','pick','genre','festival','scale','venue','archive'])$('#desktop-'+key).onchange=e=>{f[key]=key==='archive'?e.target.checked:e.target.value;if(key==='pick')f.period='pick';update();syncFilters();};
 document.querySelectorAll('[data-period]').forEach(b=>b.onclick=()=>{f.period=f.period===b.dataset.period?'all':b.dataset.period;update();syncFilters();});
 document.querySelectorAll('[data-genre]').forEach(b=>b.onclick=()=>{f.genre=f.genre===b.dataset.genre?'all':b.dataset.genre;update();syncFilters();});
 document.querySelectorAll('[data-festival]').forEach(b=>b.onclick=()=>{f.festival=f.festival===b.dataset.festival?'all':b.dataset.festival;update();syncFilters();});
 $('#more-filters').onclick=()=>openFilters();$('#pick-date').onclick=()=>{f.period='pick';syncFilters();openFilters();$('#sheet-pick').focus();};
 $('#sheet-apply').onclick=()=>{const pick=$('#sheet-pick');pick.required=$('#sheet-period').value==='pick';if(!pick.reportValidity())return;for(const key of ['period','pick','genre','festival','scale','venue','archive'])f[key]=key==='archive'?$('#sheet-'+key).checked:$('#sheet-'+key).value;$('#filter-dialog').close();update();syncFilters();};
 $('#sheet-pick').onchange=()=>{$('#sheet-period').value='pick';};
 $('#sheet-reset').onclick=()=>{for(const key of ['period','genre','festival','scale','venue'])$('#sheet-'+key).value='all';$('#sheet-pick').value='';$('#sheet-archive').checked=false;};$('#browse-reset').onclick=()=>{resetBrowse();cataloguePage();};
 syncFilters();catalogueResults();
}
function resetBrowse(){Object.assign(browseStates[browseCity],emptyFilters());persistBrowse();}
function syncFilters(){const f=browseStates[browseCity];for(const prefix of ['desktop','sheet'])for(const key of ['period','pick','genre','festival','scale','venue','archive']){const el=$('#'+prefix+'-'+key);if(el){if(key==='archive')el.checked=f[key];else el.value=f[key];}}document.querySelectorAll('[data-period]').forEach(b=>{const active=f.period===b.dataset.period;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active);});document.querySelectorAll('[data-genre]').forEach(b=>{const active=f.genre===b.dataset.genre;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active);});document.querySelectorAll('[data-festival]').forEach(b=>{const active=f.festival===b.dataset.festival;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active);});}
function openFilters(){syncFilters();$('#filter-dialog').showModal();}
function catalogueResults(){const f=browseStates[browseCity],all=browseFiltered(),visible=all.slice(0,f.page*18);persistBrowse();$('#browse-count').textContent=T(`${all.length} shows${f.archive?' · Archive':''}`,`${all.length} 条演出${f.archive?' · 历史档案':''}`);$('#browse-date-note').textContent=f.period==='all'?'':T('Filtered by season dates. Check the official listing for individual performances.','按演期筛选，具体开演日期请查看官方详情。');$('#browse-date-note').hidden=f.period==='all';$('#browse-results').innerHTML=(visible.length?visible.map(discoveryCard).join(''):`<div class="empty"><h2>${T('No matching shows','没有匹配的演出')}</h2><p>${T('Try another date or clear your filters.','试试其他日期，或清除筛选条件。')}</p><button id="clear-empty" class="btn outline">${T('Clear filters','清除筛选')}</button></div>`)+(all.length>visible.length?`<div class="more-row"><p class="subtle">${T(`${visible.length} of ${all.length} shows`,`${visible.length} / ${all.length} 条演出`)}</p><button id="browse-more" class="btn outline">${T('Show 18 more','再显示 18 条')}</button></div>`:'');$('#browse-more')?.addEventListener('click',()=>{f.page++;catalogueResults();});$('#clear-empty')?.addEventListener('click',()=>{$('#browse-reset').click();});}
function aboutPage(){shell('',`<article class="info-page"><p class="eyebrow">THEATRE DIARY</p><h1>${T('A place to find your next show.','发现下一场值得看的演出。')}</h1><p>${T('Theatre Diary brings together musicals, plays, dance, opera and independent and community productions across Australia.','Theatre Diary 汇集澳洲各地的音乐剧、话剧、舞蹈、歌剧，以及独立和社区制作。')}</p><p>${T('Browse a few recommendations, search the catalogue or start with a venue. Book directly through the official listing.','可以从推荐逛起，也可以搜索剧目目录，或按剧院寻找演出。购票请通过官方页面。')}</p><h2>${T('Sources and updates','来源与更新')}</h2><p>${T('Listings come from official venues and producers. Community directories help us discover smaller productions. Daily checks are scheduled for selected sources; coverage and calendar detail vary by source.','演出资料以剧院和制作方官网为准，社区目录帮助发现较小制作。部分来源已安排每日检查；来源覆盖和逐场日历完整度有所不同。')}</p><p>${T('This is a growing catalogue, so a missing show does not mean it is not running. Season dates are not a promise of a performance every day. Prices, dates and availability should be confirmed with the organiser.','目录仍在扩展，未收录不代表没有演出。演期不代表每天都有场次；价格、日期及余票请以主办方为准。')}</p><a class="btn outline" href="${browsePath('sources')}">${T('View data sources','查看数据来源')}</a></article>`);}
function contactPage(){shell('',`<article class="info-page"><h1>${T('Contact','联系')}</h1><h2>${T('Missing show or a correction?','有遗漏或需要更正？')}</h2><p>${T('Include the show title, city and an official listing link when leaving project feedback.','反馈时请附上剧名、城市及官方演出链接。')}</p><p><a href="mailto:feedback@theatre-diary.com">feedback@theatre-diary.com</a></p><a class="btn outline" href="mailto:feedback@theatre-diary.com?subject=Theatre%20Diary%20feedback">${T('Send feedback','发送反馈')}</a><p class="subtle">${T('Ticket changes, refunds and accessibility bookings are handled by the organiser or ticket seller. Use the official listing for their contact details.','改票、退款及无障碍购票由主办方或票务商处理，请通过官方页面联系。')}</p></article>`);}
function citySources() {
 const rows = browseVenues().map(venue => `
  <article class="venue-card">
   <h2>${esc(venue.name)}</h2>
   <p>${esc(venue.address)}</p>
   ${ext(venue.programme,T('Official programme','官方节目'))}
  </article>`).join('');
 shell('sources', `<section class="intro"><div><h1>${cityLabel()} · ${T('Data sources','数据来源')}</h1>
  <p class="subtle">${T('Selected productions from official programmes. Check the ticket page for current availability.',
    '收录以下场馆的部分节目，余票以官方售票页为准。')}</p></div></section>
  <div class="venue-grid">${rows}</div>`);
}
function fringeFestival() {
 return browseShows().find(show => show.festival?.includes('Fringe'))?.festival;
}
function applyGroup(group){resetBrowse();const f=browseStates[browseCity];if(['current','weekend','opening','closing'].includes(group))f.period=group;if(group==='musicals')f.genre='音乐剧';if(group==='plays')f.genre='话剧';if(group==='fringe')f.festival=fringeFestival()||'all';persistBrowse();}
route=function(){
 stopPerformanceRefresh();
 const raw=location.hash||'#/',[path,query]=raw.split('?'),parts=path.replace(/^#\/?/,'').split('/');
 if(currentBrowseHash&&currentBrowseHash!==raw)browseScroll.set(currentBrowseHash,window.scrollY);
 const {city,kind,id}=cityRoute(parts);
 browseCity=city;
 discoveryChrome();document.title=`Theatre Diary · ${cityLabel()}`;
 if(!kind||kind==='recommend'){lastCatalogueHash='';recommendPage();}
 else if(kind==='today'){const date=new URLSearchParams(query||'').get('date');if(validShowDate(date))selectedShowDates[browseCity]=date;todayPage();}
 else if(kind==='catalogue'||kind==='discover'){const group=new URLSearchParams(query||'').get('group');if(group&&raw!==lastCatalogueHash)applyGroup(group);cataloguePage();lastCatalogueHash=raw;}
 else if(kind==='show'){if(browseCity==='sydney')showDetail(id);else cityShowDetail(id,currentCity(),browsePath);const back=$('.breadcrumb'),origin=showReturnHashes[browseCity]||browsePath('catalogue'),originKind=cityRoute(origin.split('?')[0].replace(/^#\/?/,'').split('/')).kind;if(back){back.href=origin;back.textContent=originKind==='today'?T('← Back to performances','← 返回当日演出'):originKind==='catalogue'||originKind==='discover'?T('← Back to Discover','← 返回发现演出'):originKind==='venue'||originKind==='venues'?T('← Back to Venues','← 返回剧院'):T('← Back to What’s on','← 返回近期演出');}document.querySelectorAll('[data-nav]').forEach(a=>{const active=originKind==='catalogue'||originKind==='discover'?'catalogue':originKind==='venue'||originKind==='venues'?'venues':'recommend';if(a.dataset.nav===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
 else if(kind==='venues')discoveryVenues();
 else if(kind==='venue')browseCity==='sydney'?venueDetail(id):cityVenueDetail(id,currentCity(),browsePath,browseToday());
 else if(kind==='sources'){
  if(city==='sydney')sourcesPage();
  else if(city==='melbourne')melSources();
  else citySources();
 }
 else if(kind==='about')aboutPage();else if(kind==='contact')contactPage();else notFound(browsePath());
 // Existing detail/source renderers are kept, but global chrome belongs to this shared surface.
 discoveryChrome();currentBrowseHash=raw;if(kind!=='show')showReturnHashes[browseCity]=raw;const y=browseScroll.get(raw)||0;
 window.requestAnimationFrame(()=>{if(currentBrowseHash===raw)window.scrollTo(0,y);});
};
window.addEventListener('scroll',()=>{if(currentBrowseHash)browseScroll.set(currentBrowseHash,window.scrollY);},{passive:true});
$('#city-picker').onchange = event => {
 const city = event.target.value;
 if (!citySlugs.includes(city)) return;
 const {kind} = cityRoute(location.hash.slice(2).split('?')[0].split('/'));
 const destination = ['map','venues','catalogue','today','sources'].includes(kind) ? kind : '';
 try { localStorage.setItem('theatre-city', city); } catch {}
 location.hash = cityPath(city, destination);
};
if (!location.hash) {
 try {
  const saved = localStorage.getItem('theatre-city');
  if (saved && citySlugs.includes(saved)) location.hash = cityPath(saved);
 } catch {}
}
route();
function discoveryVenues(){const today=browseToday();shell('venues',`<div class="catalogue-heading"><h1>${T('Venues','剧院')}</h1><p class="subtle">${cityLabel()}</p></div><div class="venue-grid">${rankVenues(browseVenues(),browseCity).map(v=>{const shows=browseShows().filter(s=>s.venue===v.id&&s.end>=today),now=shows.filter(s=>s.start<=today),next=shows.filter(s=>s.start>today).sort((a,b)=>a.start.localeCompare(b.start));return `<article class="venue-card"><p class="eyebrow">${esc(v.area)}</p><h3><a href="${browsePath('venue',v.id)}">${esc(v.name)} →</a></h3><p>${esc(v.address)}</p><div class="venue-counts"><span>${T(`${now.length} on now`,`${now.length} 条正在上演`)}</span><span>${T(`${next.length} upcoming`,`${next.length} 条后续演出`)}</span></div>${now[0]?`<p class="venue-programme"><strong>${T('On now','正在上演')}</strong><a href="${browsePath('show',now[0].id)}">${esc(now[0].title)}</a></p>`:''}${next[0]?`<p class="venue-programme"><strong>${T('Next up','接下来')}</strong><a href="${browsePath('show',next[0].id)}">${esc(next[0].title)}</a></p>`:''}${!shows.length?`<p>${T('No upcoming listing yet. Check the venue programme.','暂无后续条目，请查看剧院官方节目。')}</p>`:''}</article>`;}).join('')}</div>`);}
