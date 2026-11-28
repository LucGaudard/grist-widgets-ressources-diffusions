export const text=v=>typeof v==='string'?v:(typeof v==='number'?String(v):'');
export function label(v){return typeof v==='string'?v.trim()||'Non renseigné':'Non renseigné'}
export function safeColor(v){return typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v)?v:'#cbd5e1'}
export function timestamp(v){if(v instanceof Date)return v.getTime();if(typeof v==='number')return Math.abs(v)<1e11?v*1000:v;return typeof v==='string'&&v?Date.parse(v):NaN}
export function dateLabel(v){const n=timestamp(v);return Number.isFinite(n)?new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris'}).format(n):'—'}
export function visibleResources(rows){return rows.filter(r=>r.archived===false||r.archived===0).sort((a,b)=>(timestamp(b.modified)||0)-(timestamp(a.modified)||0)||String(a.reference).localeCompare(String(b.reference)))}
