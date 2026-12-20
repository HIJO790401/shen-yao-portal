import type { Metadata } from "next";
import { FunctionContractEvidence, FunctionContractDetails } from "../../components/FunctionContractEvidence";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { functionContract as fc } from "../../function-contract-data";
import { localizedAlternates } from "../../site-config";
import styles from "../../components/function-contract.module.css";
export const metadata: Metadata = {title:fc.title.zh,description:fc.lead.zh,alternates:localizedAlternates("zh",fc.path)};
export default function FunctionContractPage(){return <><SiteHeader/><main className={styles.page}><FunctionContractEvidence detail/><FunctionContractDetails/></main><SiteFooter/></>;}
