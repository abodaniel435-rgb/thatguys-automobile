import{c as s,j as e,b as h,g as i,A as d}from"./index-BAnrTKm_.js";import{L as l}from"./react-DkeX-HHx.js";import{C as n}from"./cog-BgbaveGq.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=s("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=s("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o=s("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);function j({vehicle:c,index:r}){const a=c;return e.jsxs(l,{to:`/vehicle/${a.slug}`,className:"vehicle-card reveal","data-magnetic":!0,"aria-label":`View ${a.house} ${a.name}, ${a.year}, ${i(a.price)}`,children:[e.jsxs("div",{className:"media vehicle-card__media",children:[a.featureFlag&&e.jsx("span",{className:"vehicle-card__badge",children:a.featureFlag}),e.jsxs("span",{className:"vehicle-card__status","data-status":a.availability,children:[e.jsx("i",{})," ",a.availability]}),e.jsx("img",{src:h(a.image),alt:`${a.imageAlt||`${a.house} ${a.name}`} — model photograph`,loading:r>2?"lazy":"eager",decoding:"async",onError:t=>{t.currentTarget.style.opacity="0"}})]}),e.jsxs("div",{className:"vehicle-card__body",children:[e.jsxs("span",{className:"vehicle-card__house",children:[a.house," · ",a.year]}),e.jsxs("div",{className:"vehicle-card__title",children:[e.jsx("h3",{children:a.name}),e.jsx("span",{className:"vehicle-card__price",children:i(a.price)})]}),e.jsxs("div",{className:"vehicle-card__specs",children:[e.jsxs("span",{children:[e.jsx(m,{size:13})," ",a.power]}),e.jsxs("span",{children:[e.jsx(n,{size:13})," ",a.engine]}),e.jsxs("span",{children:[e.jsx(o,{size:13})," ",a.transmission]}),e.jsxs("span",{children:[e.jsx(p,{size:13})," ",a.type]})]}),e.jsx("span",{className:"vehicle-card__arrow","aria-hidden":"true",children:e.jsx(d,{})})]})]})}export{p as C,m as G,o as S,j as V};
