import type { Metadata } from "next";
import { functionContract as fc } from "../../../function-contract-data";
import { localizedAlternates } from "../../../site-config";
export { default } from "../../../products/deterministic-function-contract/page";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const locale=(await params).locale==="en"?"en":"zh";
 return {title:{absolute:fc.title[locale]},description:fc.lead[locale],alternates:localizedAlternates(locale,fc.path),openGraph:{title:fc.title[locale],description:fc.lead[locale],url:`/${locale}${fc.path}`,locale:locale==="en"?"en_US":"zh_TW"}};
}
