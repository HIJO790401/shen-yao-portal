import type { Metadata } from "next";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { Lang, LocalizedLink } from "../../../components/LanguageControl";
import { localizedAlternates } from "../../../site-config";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({params}:Props): Promise<Metadata> {
  const locale = (await params).locale === "en" ? "en" : "zh";
  return { title: locale === "en" ? "SF-07 × WIF-Pay | Authorization Gate & Responsibility Replay" : "SF-07 × WIF-Pay｜授權閘門與責任回放", alternates: localizedAlternates(locale,"/demo/authorization-replay") };
}
export default async function Page({params}:Props) {
  const en=(await params).locale==="en";
  const source="/demos/authorization-replay-"+(en?"en":"zh")+".html";
  return <><SiteHeader/><main className="subpage demo-page">
  <p className="brand-section-label">SYNTHETIC CANDIDATE · v0.1</p>
  <h1><Lang zh="SF-07 × WIF-Pay｜授權閘門與責任回放" en="SF-07 × WIF-Pay | Authorization Gate & Responsibility Replay" /></h1>
  <p><Lang zh="獨立候選橋接／未接正式引擎；無真實交易或外部執行。" en="Standalone candidate bridge. No official engine integration, real transactions, or external execution." /></p>
  <p><LocalizedLink href="/products/semantic-firewall-causal-system">SF-07</LocalizedLink> · <LocalizedLink href="/demo/wif-pay">RG-05 · WIF-Pay</LocalizedLink> · <a href={source}><Lang zh="直接開啟獨立 Demo" en="Open standalone demo" /></a></p>
  <iframe src={source} title={en?"Fixed synthetic demo":"固定合成 Demo"} sandbox="allow-scripts" referrerPolicy="no-referrer" style={{width:"100%",height:"min(1400px, 105vh)",minHeight:"600px",border:"0"}}/>
  </main><SiteFooter/></>;
}
