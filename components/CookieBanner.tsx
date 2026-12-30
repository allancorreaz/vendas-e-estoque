"use client";
import { useEffect, useState } from "react";
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { if (!localStorage.getItem("vendas-estoque-aviso")) setShow(true); } catch {} }, []);
  if (!show) return null;
  return (
    <div role="region" aria-label="Aviso de cookies" style={{position:"fixed",left:12,right:12,bottom:12,zIndex:9999,maxWidth:720,margin:"0 auto",background:"#141a22",color:"#f2f5f8",borderRadius:12,padding:"14px 16px",fontSize:14,lineHeight:1.5,boxShadow:"0 8px 30px rgba(0,0,0,.35)"}}>
      <strong>Privacidade:</strong> usamos apenas cookies e armazenamento local essenciais, sem publicidade nem rastreamento.{" "}
      <a href="/privacidade" style={{color:"#8ecbff"}}>Privacidade</a> · <a href="/termos" style={{color:"#8ecbff"}}>Termos</a> · <a href="/cookies" style={{color:"#8ecbff"}}>Cookies</a>{" "}
      <button type="button" style={{marginLeft:10,padding:"8px 16px",border:0,borderRadius:8,background:"#2f9e6e",color:"#fff",fontWeight:600,cursor:"pointer"}}
        onClick={() => { try { localStorage.setItem("vendas-estoque-aviso", new Date().toISOString()); } catch {} setShow(false); }}>Entendi</button>
    </div>
  );
}
