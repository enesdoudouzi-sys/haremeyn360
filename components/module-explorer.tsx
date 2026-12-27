"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, BookOpen } from "lucide-react";
import { modules } from "@/lib/content";
const categories=["Tümü",...Array.from(new Set(modules.map((item)=>item.kind)))];
export function ModuleExplorer(){
 const [query,setQuery]=useState(""); const [category,setCategory]=useState("Tümü");
 const filtered=useMemo(()=>modules.filter((item)=>(category==="Tümü"||item.kind===category)&&(`${item.title} ${item.description}`.toLocaleLowerCase("tr").includes(query.toLocaleLowerCase("tr")))),[query,category]);
 return <><div className="explorer-tools"><label className="searchbox"><Search size={17}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Başlık veya konu ara..." aria-label="Modüllerde ara"/></label><div className="filters" aria-label="Kategori filtreleri">{categories.map((item)=><button key={item} onClick={()=>setCategory(item)} className={category===item?"filter active":"filter"}>{item}</button>)}</div></div><div className="grid">{filtered.map((m,index)=><Link className="card module-card" href={"/akademi/"+m.slug} key={m.slug}><div className="card-top"><span className="icon-tile"><BookOpen size={18}/></span><small>{m.kind}</small><ArrowUpRight size={17}/></div><span className="module-index">MODÜL 0{index+1}</span><h3>{m.title}</h3><p>{m.description}</p><b>Öğrenmeye başla <span>↗</span></b></Link>)}</div>{filtered.length===0&&<div className="empty-state">Bu aramayla eşleşen modül bulunamadı.</div>}</>;
}
