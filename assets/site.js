// Google Analytics 4 — existing website data stream.
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
window.gtag('js', new Date());
window.gtag('config', 'G-HVPSYQKV0G');
const googleAnalyticsTag = document.createElement('script');
googleAnalyticsTag.async = true;
googleAnalyticsTag.src = 'https://www.googletagmanager.com/gtag/js?id=G-HVPSYQKV0G';
document.head.appendChild(googleAnalyticsTag);

const form=document.querySelector('.site-search'); form.addEventListener('submit', e=>{e.preventDefault();const terms=document.querySelector('#q').value.toLowerCase().trim().split(/\s+/).filter(Boolean);const list=document.querySelector('#results');list.replaceChildren();const matches=window.siteSearchIndex.filter(p=>terms.every(t=>(p.title+' '+p.text).toLowerCase().includes(t)));const status=document.createElement('p');status.textContent=matches.length?matches.length+' result'+(matches.length===1?'':'s'):'No results';list.append(status);for(const p of matches){const a=document.createElement('a');a.href=p.url;a.textContent=p.title;list.append(a)}});
