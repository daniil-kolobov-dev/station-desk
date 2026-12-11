import {station} from './js/site-data.js';
import {mountObservation} from './bridge/write-window.js';
const $=s=>document.querySelector(s), p=t=>{const e=document.createElement('p');e.textContent=t;return e;};
$('#station-label').textContent=station.label;$('#station-region').textContent=station.region;$('#sample-note').hidden=!station.sample;
for(const s of station.shifts)$('#blocks').append(p(`${s.shift} · ${s.routeMiles.p50} mi median (${s.routeMiles.p25}–${s.routeMiles.p75} middle half) · ${s.overrunMinutes} min overrun · ${s.reportCount} reports`));
$('#tips').append(p(`Updated ${station.updated}`),...station.tips.map(t=>p(`${t.date} · ${t.text}`)));
mountObservation($('#observation'));
