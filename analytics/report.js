import { books, samples, depths, pageNames } from "./catalog";

const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const number = n => n.toLocaleString("en-US");
const date = day => new Date(day).toLocaleDateString("en-US", { month:"short", day:"numeric", timeZone:"UTC" });

export function render(rows, today, days, excluded) {
  const offset = n => new Date(Date.parse(today) - n * 86400000).toISOString().slice(0, 10);
  const start = offset(days - 1);
  const current = rows.filter(r => r.day >= start);
  const previous = rows.filter(r => r.day < start);
  const sum = (list, event, match = () => true) =>
    list.reduce((n, r) => n + (r.event === event && match(r) ? r.total : 0), 0);
  const metrics = [["view","Page views"],["play","Sample plays"],["audible","Audible clicks"],["email","Email clicks"]];
  const daily = Array.from({length:days}, (_,i) => {
    const day = offset(days - 1 - i);
    return [day, sum(current, "view", r => r.day === day)];
  });
  const peak = Math.max(1,...daily.map(d => d[1]));
  const paths = new Map(pageNames);
  for (const r of current) if (!paths.has(r.page)) paths.set(r.page,r.page);

  function ranking(event, title, catalog) {
    const items = new Map(catalog);
    for(const r of current) if(r.event === event && !items.has(r.item)) items.set(r.item,r.item);
    const counts = [...items].map(([id,label]) => [label,sum(current,event,r=>r.item===id)]).sort((a,b)=>b[1]-a[1]);
    return `<section><h2>${title}</h2>${counts.map(([label,n]) =>
      `<div class="row"><span>${esc(label)}</span><b>${number(n)}</b></div>`).join("")}</section>`;
  }

  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Site analytics · Cari Fukura</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#faf6ef;color:#432f3b;font:16px/1.5 system-ui;font-variant-numeric:tabular-nums}
main{max-width:1110px;margin:auto;padding:36px 5%}header,.row,.axis,nav{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
header{border-bottom:1px solid #daccca;padding-bottom:18px}
h1,h2,strong{font:normal 2.8rem/1.15 Georgia,serif;margin:0}h2{font-size:1.45rem;margin-bottom:16px}
small,p,.axis{color:#705b66;font-size:.86rem}a{color:#693445;text-underline-offset:4px}nav{justify-content:start;gap:6px}
nav a{padding:8px 12px;border-radius:24px;text-decoration:none}a[aria-current]{background:#543747;color:white}
.grid,.stats{display:grid;gap:16px;grid-template-columns:repeat(2,minmax(0,1fr));margin:16px 0}
.stats{grid-template-columns:repeat(4,1fr)}strong{display:block;margin:5px 0;font-size:2.35rem}
section{background:#fffdfa;border:1px solid #eaded8;border-radius:16px;padding:22px}
.stats section{background:#f5e2dc;border:none}.row{padding:10px 0;border-top:1px solid #eaded8}
.chart{height:140px;display:flex;align-items:end;gap:clamp(1px,.3vw,5px);border-bottom:1px solid #daccca}
.bar{background:#bc584f;flex:1;border-radius:4px 4px 0 0}.axis{margin:8px 0}
table{border-collapse:collapse;width:100%;text-align:right}th,td{padding:10px 4px;border-bottom:1px solid #eaded8}
th:first-child,td:first-child{text-align:left}summary{cursor:pointer;color:#693445}
@media(max-width:760px){.stats{grid-template-columns:1fr 1fr}.grid{grid-template-columns:1fr}section{padding:14px}h1{font-size:2.2rem}table{font-size:.8rem}td,th{padding:9px 2px}.stats,.grid{gap:10px}}
</style><main><header><b>Cari Fukura</b><a href="/cdn-cgi/access/logout">Sign out</a></header>
<p>PRIVATE ANALYTICS</p><div class="row"><h1>Site activity</h1><nav aria-label="Reporting period">
${[7,30,90].map(n=>`<a href="?days=${n}" ${n===days?'aria-current="page"':''}>${n} days</a>`).join("")}</nav></div>
<p>${date(start)} – ${date(today)} · UTC, including today so far. Compared with the preceding ${days} days.</p>
${current.length ? "" : "<p>No activity recorded for this period yet.</p>"}
<div class="stats">${metrics.map(([key,label])=>`<section>${label}<strong>${number(sum(current,key))}</strong><small>Previous · ${number(sum(previous,key))}</small></section>`).join("")}</div>
<section><h2>Daily page views</h2><div class="chart" aria-hidden="true">${daily.map(([day,n])=>`<div class="bar" style="height:${100*n/peak}%" title="${day} · ${n}"></div>`).join("")}</div>
<div class="axis"><span>${date(start)}</span><span>${date(today)}</span></div>
<details><summary>View daily counts</summary>${daily.reverse().map(([day,n])=>`<div class="row">${day}<b>${number(n)}</b></div>`).join("")}</details></section>
<div class="grid">${ranking("play","Sample plays",samples)}${ranking("audible","Audible clicks",books)}</div>
<section><h2>Reading depth</h2><p>Counts of page views that reached each scroll milestone.</p>
<table><thead><tr><th>Page</th><th>Views</th>${depths.map(d=>`<th>${d}%</th>`).join("")}</tr></thead>
<tbody>${[...paths].map(([page,name])=>`<tr><th scope="row">${esc(name)}</th><td>${sum(current,"view",r=>r.page===page)}</td>${depths.map(d=>`<td>${sum(current,"scroll",r=>r.page===page && r.item===d)}</td>`).join("")}</tr>`).join("")}</tbody></table></section>
<p>${excluded ? "This dashboard excludes visits from this browser." : "This dashboard uses a cookie to exclude your visits. Reload to confirm it’s active."}</p>
<p>Views include repeat visits. Email clicks count opened links, not sent messages. Activity before tracking began is unavailable.</p></main></html>`;
}
