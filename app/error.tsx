"use client";
export default function ErrorPage({reset}:{error:Error&{digest?:string};reset:()=>void}){return <main className="not-found"><span>BEKLENMEYEN BİR HATA</span><h1>Sayfa şu anda açılamıyor.</h1><p>Biraz sonra yeniden deneyebilirsin.</p><button className="btn" onClick={()=>reset()}>Yeniden dene</button></main>}
