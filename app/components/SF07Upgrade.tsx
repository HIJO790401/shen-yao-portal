import { Lang } from "./LanguageControl";
import { SF07_BOUNDARY_EN, SF07_BOUNDARY_ZH, SF07_CASES } from "../sf07-upgrade";
import styles from "../products/semantic-firewall-causal-system/semantic-firewall-causal.module.css";

export function SF07Upgrade({ demo = false }: { demo?: boolean }) {
  return <section className={`${styles.scenarios} ${styles.upgrade}`} aria-labelledby="sf07-upgrade-title">
    <header>
      <p><Lang zh="SF-07 加強版／原版與沿革保留" en="SF-07 ENHANCED EDITION / ORIGINAL WALKTHROUGH PRESERVED" /></p>
      <h2 id="sf07-upgrade-title">{demo ? <Lang zh="七個固定合成案例" en="Seven fixed synthetic cases" /> : <Lang zh="原六項關係核對之外，新增七格" en="Seven additions to the original six checks" />}</h2>
      <p><Lang zh="帳號不等於人。這次設計以本地收據、裝置啟動與在場依據核對本次資格，不把遠端憑證當成授權。" en="An account is not a person. The new design checks the local receipt, device activation and evidence of presence for this request. Remote credentials alone grant no authority." /></p>
    </header>
    <div className={styles.scenarioGrid}>{SF07_CASES.map(({ id, rule, design, scene }, index) =>
      <article id={`sf07-${id}`} key={id}>
        <div><span>{String(index + 1).padStart(2, "0")}</span>{demo && <b><Lang zh="合成" en="SYNTHETIC" /></b>}</div>
        <h3><Lang zh={rule[0]} en={rule[1]} /></h3>
        <p><Lang zh={(demo ? scene : design)[0]} en={(demo ? scene : design)[1]} /></p>
      </article>
    )}</div>
    <p><Lang zh={SF07_BOUNDARY_ZH} en={SF07_BOUNDARY_EN} /></p>
  </section>;
}
