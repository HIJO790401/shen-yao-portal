import Image from "next/image";
import { FunctionContractEvidence } from "./components/FunctionContractEvidence";
import {
  Boxes,
  Fingerprint,
  Home as HomeIcon,
  Images,
  Landmark,
  LibraryBig,
  Microscope,
  RadioTower,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { IntroGate } from "./components/IntroGate";
import { Lang, LocalizedLink } from "./components/LanguageControl";
import { SereneWaterHero } from "./components/SereneWaterHero";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { ContactComposer } from "./components/ContactComposer";
import { products } from "./site-data";
import { gp3027Research, hf2007Research } from "./research-data";
import { homeManifesto } from "./home-manifesto-data";
import { introVideoSource, scbkrMicrosoftStore } from "./site-config";
import styles from "./serene-home.module.css";

const quickLinks: Array<{ href: string; icon: LucideIcon; zh: string; en: string }> = [
  { href: "/", icon: HomeIcon, zh: "首頁", en: "HOME" },
  { href: "/products", icon: Boxes, zh: "產品", en: "PRODUCTS" },
  { href: "/#works", icon: Images, zh: "作品", en: "WORKS" },
  { href: "/research", icon: Microscope, zh: "研究", en: "RESEARCH" },
  { href: "/news", icon: LibraryBig, zh: "新聞台 × 博物館", en: "NEWS × MUSEUM" },
  { href: "/#founder", icon: Fingerprint, zh: "自介", en: "ABOUT" },
];

const featuredWorks = [
  {
    titleZh: "語之神神器展覽篇",
    titleEn: "Artifacts of the Language God",
    labelZh: "音樂動畫作品",
    labelEn: "MUSIC-ANIMATION WORK",
    image: "/media/works/language-god-exhibition-16x9.png",
    href: "/works#music-animation",
  },
  {
    titleZh: "實相上線",
    titleEn: "Reality Goes Live",
    labelZh: "新聞台 × 責任博物館啟動前導",
    labelEn: "NEWSROOM × MUSEUM LAUNCH PRELUDE",
    image: "/media/works/reality-goes-live-16x9.png",
    href: "/news#reality-goes-live",
  },
  {
    titleZh: "去偽存真：全民偵查黑客松",
    titleEn: "Agent for Truth Hackathon",
    labelZh: "本人紀錄的 SCBKR + R-Lock 現場展示",
    labelEn: "OWNER-REPORTED SCBKR + R-LOCK DEMONSTRATION",
    image: "/media/public-activity/agent-for-truth-hackathon.jpg",
    href: "/about#public-activity",
  },
];

const acceptanceDocuments = [
  {
    href: gp3027Research.acceptanceUrl,
    image: gp3027Research.acceptanceImage,
    zh: "MLPR 2026 · GP3027 完整錄取通知",
    en: "MLPR 2026 · GP3027 full acceptance letter",
  },
  {
    href: "/research/hf2007-t0-path-legitimacy",
    image: hf2007Research.acceptanceImage,
    zh: "ICAISG 2026 · HF2007 錄取函",
    en: "ICAISG 2026 · HF2007 acceptance letter",
  },
];

type PublicRecord = {
  label: string;
  zh: string;
  en: string;
  href: string;
  textZh?: string;
  textEn?: string;
};

const publicRecords: PublicRecord[] = [
  { label: "MICROSOFT STORE · OFFICIAL DISTRIBUTION · 2026.08.25", zh: "SCBKR Windows 應用免費取得", en: "GET THE SCBKR WINDOWS APPLICATION FREE", href: scbkrMicrosoftStore.url },
  { label: "GITHUB", zh: "官方工程作品總入口", en: "Official Engineering Archive", href: "https://github.com/HIJO790401" },
  { label: "VOCUS", zh: "沈耀公開文章與研究", en: "Public Writing and Research", href: "https://vocus.cc/salon/hijo19900401/room/hijo1990" },
  { label: "NVIDIA COMMUNITY", zh: "SCBKR 技術文章", en: "SCBKR Technical Post", href: "https://forums.developer.nvidia.com/t/scbkr-a-local-responsibility-chain-workbench-for-llms-with-human-confirmed-generation-storage-replay-and-retrieval-gates/373910" },
  { label: "AI-ARTS", zh: "動畫、音樂與跨域創作", en: "Animation, Music and Cross-disciplinary Work", href: "https://ai-arts.org/artists/shen-yao-888" },
  {
    label: "SECURITYBRIEF ASIA · THIRD-PARTY PRESS · 2025.11.18",
    zh: "語意防火牆獲第三方科技媒體報導",
    en: "SEMANTIC FIREWALL IN THIRD-PARTY TECH COVERAGE",
    textZh: "報導聚焦語意治理、AI 推論成本與對話安全；文中效能數據為歸因主張，不是媒體獨立驗證。",
    textEn: "Coverage focuses on semantic governance, AI inference cost and conversational safety. Performance figures remain attributed claims, not independent findings.",
    href: "https://securitybrief.asia/story/semantic-firewall-promises-ai-cost-savings-safer-chat-models",
  },
  {
    label: "TAIWAN AI VIDEO CREATOR DIRECTORY · NO.024 · 2026.12.09",
    zh: "台灣 AI 影視創作者圖鑑收錄",
    en: "Listed in the Taiwan AI Video Creator Directory",
    textZh: "第三方圖鑑收錄許文耀／沈耀888π及三支敘事 MV：《承擔青春》、《鏡頭還沒關》與《黑山布衣謠》。",
    textEn: "The independent directory lists Wen-Yao Hsu / Shen Yao 888π and three narrative music videos: Carrying Youth, The Camera Is Still Rolling, and The Ballad of Heishan.",
    href: "https://hallucination28.com/creator/hsu-wen-yao/",
  },
];

export default function Home() {
  return (
    <div className={styles.site}>
      <IntroGate src={introVideoSource} />
      <SiteHeader />
      <main>
        <SereneWaterHero />

        <nav className={styles.quickNav} aria-label="首頁快速導覽">
          {quickLinks.map((item) => (
            <LocalizedLink href={item.href} key={item.href + item.en}>
              <span aria-hidden="true"><item.icon strokeWidth={1.55} /></span>
              <b><Lang zh={item.zh} en={item.en} /></b>
            </LocalizedLink>
          ))}
        </nav>

        <section className={styles.manifestoPreview} id="manifesto" aria-labelledby="manifesto-preview-title" data-serene-reveal="rise">
          <div className={styles.manifestoIndex}>
            <p className={styles.sectionKicker}><i aria-hidden="true" /> <Lang zh="工作室核心宣言" en="THE STUDIO MANIFESTO" /></p>
            <span><Lang zh="許文耀／沈耀888π・創辦人" en="WEN-YAO HSU / SHEN-YAO 888π · FOUNDER" /></span>
          </div>
          <div className={styles.manifestoPreviewBody}>
            <h2 id="manifesto-preview-title"><Lang {...homeManifesto.lead} /></h2>
            {homeManifesto.paragraphs.map((paragraph, index) => <p key={index}><Lang {...paragraph} /></p>)}
            <LocalizedLink href="/about#manifesto"><Lang zh="閱讀完整宣言" en="READ THE FULL MANIFESTO" /> <span aria-hidden="true">↗</span></LocalizedLink>
          </div>
        </section>

        <FunctionContractEvidence />

        <section className={styles.overview} id="about">
          <div className={styles.aboutPanel} data-serene-reveal="rise">
            <p className={styles.sectionKicker}><i aria-hidden="true" /> <Lang zh="關於沉靜流派" en="ABOUT THE STUDIO" /></p>
            <h2><Lang zh="古文明符號 × 數學公式 × 系統架構。" en="ANCIENT SYMBOLS × FORMULAS × SYSTEMS." /></h2>
            <p><Lang zh="我在沉靜流派把符號做成語言、把公式做成責任結構，再把 AI 安全、AI 治理的判斷路徑落成 SCBKR、語意防火牆與 AICC 架構；固定案例 Demo、動畫、音樂與書寫，都是我用不同媒介承擔同一套判斷的方法。" en="At SERENE SCHOOL, I turn symbols into language and formulas into responsibility structures, then make judgment paths for AI safety and AI governance concrete through SCBKR, the Semantic Firewall and AICC architecture. Fixed-case demos, animation, music and writing are different media through which I take responsibility for the same method." /></p>
            <p><Lang zh="這些不是只停在概念的提案：SCBKR 2.3.1 已在 Microsoft Store 免費上架，GitHub 提供獨立的 SCBKR 合成 API 範例，論文、文章、音樂動畫與書籍試讀也各自保留可核對的入口。" en="These are not proposals left at the level of concepts: SCBKR 2.3.1 is available free on Microsoft Store, GitHub hosts a separate synthetic SCBKR API example, and the paper, essays, music-animation work and book previews each retain a traceable entry point." /></p>
            <LocalizedLink href="/#founder"><Lang zh="了解更多" en="DISCOVER MORE" /> <span aria-hidden="true">›</span></LocalizedLink>
          </div>

          <div className={styles.productPreview} data-serene-reveal="rise">
            <div className={styles.panelHeading}>
              <p className={styles.sectionKicker}><i aria-hidden="true" /> <Lang zh="核心產品" en="CORE PRODUCTS" /></p>
              <LocalizedLink href="/products"><Lang zh="查看全部" en="VIEW ALL" /> <span aria-hidden="true">›</span></LocalizedLink>
            </div>
            <div className={styles.miniProductGrid}>
              {products.map((product, index) => {
                const card = <>
                  <span className={styles.productGlyph}>{["S", "AI", "Rπ", "W", "AICC"][index]}</span>
                  <h3><Lang zh={product.title} en={product.en} /></h3>
                  <p>
                    <Lang
                      zh={product.href ? (product.kindZh ?? product.kind) : "合法產品空位"}
                      en={product.href ? product.kind : "LEGAL PRODUCT SLOT"}
                    />
                  </p>
                  <b className={!product.href ? styles.productStatus : undefined}>
                    <Lang
                      zh={product.href ? "了解更多" : (product.statusZh ?? "開發中")}
                      en={product.href ? "DETAILS" : (product.statusEn ?? "IN DEVELOPMENT")}
                    />
                    <span aria-hidden="true">{product.href ? "→" : "—"}</span>
                  </b>
                </>;

                return product.href ? (
                  <LocalizedLink className={styles.miniProductCard} href={product.href} key={product.slug}>
                    {card}
                  </LocalizedLink>
                ) : (
                  <article className={`${styles.miniProductCard} ${styles.productPending}`} key={product.slug}>
                    {card}
                  </article>
                );
              })}
            </div>
          </div>

          <div className={styles.worksPreview} id="works" data-serene-reveal="rise">
            <div className={styles.panelHeading}>
              <p className={styles.sectionKicker}><i aria-hidden="true" /> <Lang zh="精選作品" en="FEATURED WORKS" /></p>
              <LocalizedLink href="/works"><Lang zh="瀏覽更多作品" en="VIEW MORE" /> <span aria-hidden="true">›</span></LocalizedLink>
            </div>
            <div className={styles.workGrid}>
              {featuredWorks.map((work) => (
                <LocalizedLink href={work.href} key={work.titleEn}>
                  <span className={styles.workImage}>
                    <Image src={work.image} alt="" fill unoptimized sizes="(max-width: 760px) 44vw, 18vw" />
                  </span>
                  <h3><Lang zh={work.titleZh} en={work.titleEn} /></h3>
                  <p><Lang zh={work.labelZh} en={work.labelEn} /></p>
                </LocalizedLink>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.literatureBand} aria-labelledby="latest-book-title" data-serene-reveal="rise">
          <div className={styles.literatureCover}>
            <Lang
              zh={<Image src="/media/books/stillness-is-a-language/cover-zh.jpg" alt="《沉靜是一種語言》繁中版封面" fill unoptimized sizes="(max-width: 760px) 58vw, 19vw" />}
              en={<Image src="/media/books/stillness-is-a-language/cover-en.jpg" alt="Stillness Is a Language English cover" fill unoptimized sizes="(max-width: 760px) 58vw, 19vw" />}
            />
          </div>
          <div className={styles.literatureBandCopy}>
            <p className={styles.sectionKicker}><i aria-hidden="true" /> <Lang zh="最新書籍" en="LATEST BOOK" /></p>
            <span className={styles.literatureMeta}>2025 ORIGINAL · 2026 REVISED EDITION</span>
            <h2 id="latest-book-title"><Lang zh="沉靜是一種語言" en="STILLNESS IS A LANGUAGE" /></h2>
            <h3><Lang zh="在找不到語言之前" en="BEFORE WORDS ARE FOUND" /></h3>
            <p><Lang zh="我從理解、沉默與選擇寫到責任；這本書保存我在語言尚未命名以前的起點，也是我後來把責任做成系統的前身。繁中與英文試讀分開呈現。" en="I wrote from understanding, silence and choice toward responsibility. This book preserves my starting point before the language had a name, and the origin from which I later made responsibility concrete as systems. The Chinese and English previews remain separate." /></p>
            <div className={styles.literatureActions}>
              <LocalizedLink href="/books/stillness-is-a-language"><Lang zh="進入書籍頁" en="ENTER THE BOOK" /> <span aria-hidden="true">→</span></LocalizedLink>
              <LocalizedLink href="/books"><Lang zh="瀏覽全部書籍" en="VIEW ALL BOOKS" /> <span aria-hidden="true">↗</span></LocalizedLink>
            </div>
          </div>
        </section>

        <section className={styles.newsMuseum} aria-labelledby="news-museum-title" data-serene-reveal="focus">
          <div className={styles.newsIntro}>
            <p className={styles.sectionKicker}><i aria-hidden="true" /> ARCHIVE / NEWSROOM</p>
            <h2 id="news-museum-title"><Lang zh="實相新聞台 × 責任博物館" en="REALITY NEWSROOM × RESPONSIBILITY MUSEUM" /></h2>
            <p><Lang zh="我建立實相新聞台記錄正在發生的事，也建立責任博物館保存事件留下的責任軌跡；報導、影像、來源與責任證據在同一座公開架構中接受核對。" en="I built the Reality Newsroom to record events in motion and the Responsibility Museum to preserve the trails of responsibility they leave behind. Reporting, moving image, sources and responsibility evidence remain together in one public architecture for verification." /></p>
            <LocalizedLink href="/news"><Lang zh="探索更多內容" en="EXPLORE THE ARCHIVE" /> <span aria-hidden="true">→</span></LocalizedLink>
          </div>
          <div className={styles.newsPillars}>
            <LocalizedLink href="/news">
              <span aria-hidden="true"><RadioTower strokeWidth={1.45} /></span>
              <div><h3><Lang zh="實相新聞台" en="REALITY NEWSROOM" /></h3><p><Lang zh="我把公開報導、影音與來源整理成可回查的事件紀錄。" en="I organize public reporting, video and sources into event records that can be checked again." /></p></div>
            </LocalizedLink>
            <LocalizedLink href="/news#museum">
              <span aria-hidden="true"><Landmark strokeWidth={1.45} /></span>
              <div><h3><Lang zh="責任博物館" en="RESPONSIBILITY MUSEUM" /></h3><p><Lang zh="我保存事件中的主體、決策、後果與承擔，不讓責任在敘事裡消失。" en="I preserve the subjects, decisions, consequences and accountability within events so responsibility does not disappear inside narrative." /></p></div>
            </LocalizedLink>
            <LocalizedLink href="/news">
              <span aria-hidden="true"><ShieldCheck strokeWidth={1.45} /></span>
              <div><h3><Lang zh="讓責任留下來" en="KEEP RESPONSIBILITY VISIBLE" /></h3><p><Lang zh="我公開依據與邊界，讓每一項判斷都能被追問、核對與回放。" en="I publish grounds and boundaries so every judgment can be questioned, verified and replayed." /></p></div>
            </LocalizedLink>
          </div>
        </section>

        <section className={styles.publicRecord} id="public-record" data-serene-reveal="rise">
          <div>
            <p className={styles.sectionKicker}><i aria-hidden="true" /> <Lang zh="公開紀錄" en="PUBLIC RECORD" /></p>
            <h2><Lang zh="我把作品、工程與公開證據收回同一條可查、可讀、可回放的路徑。" en="I BRING MY WORK, ENGINEERING AND PUBLIC EVIDENCE INTO ONE SEARCHABLE, READABLE, REPLAYABLE PATH." /></h2>
          </div>
          <div className={styles.recordGrid}>
            <article className={styles.recordFeatured}>
              <span>MLPR 2026 · ICAISG 2026</span>
              <h3><LocalizedLink href="/research#acceptances">
                <Lang zh="我的兩篇論文錄取紀錄" en="My two conference paper acceptances" />
              </LocalizedLink></h3>
              <p><Lang
                zh="11 月 20 日，MLPR 錄取了我的 GP3027，探討為何僅靠另一個模型監督，仍無法確立誰應對結果負責。9 月 9 日，ICAISG 錄取了我的 HF2007。我在這篇論文用 51 筆固定案例檢驗 T0 閘門能否在推理前辨別哪些轉移獲得授權。"
                en="On 20 November, MLPR accepted my paper GP3027 on why oversight by another model alone cannot establish who is accountable for an outcome. On 9 September, ICAISG accepted my paper HF2007. In that study I used 51 fixed cases to test whether the T0 gate could distinguish authorized from unauthorized transitions before reasoning."
              /></p>
              <div className={styles.acceptanceDocuments}>
                {acceptanceDocuments.map((document) => (
                  <LocalizedLink className={styles.recordDocumentLink} key={document.href} href={document.href}>
                    <figure className={styles.recordDocumentPreview}>
                      <Image src={document.image} alt="" fill unoptimized sizes="(max-width: 760px) 86vw, 28vw" />
                    </figure>
                    <Lang zh={document.zh} en={document.en} />
                  </LocalizedLink>
                ))}
              </div>
            </article>
            {publicRecords.map((record) => (
              <a href={record.href} key={record.href} target="_blank" rel="noreferrer">
                <span>{record.label}</span>
                <h3><Lang zh={record.zh} en={record.en} /></h3>
                {record.textZh && <p><Lang zh={record.textZh} en={record.textEn ?? ""} /></p>}
                <b aria-hidden="true">↗</b>
              </a>
            ))}
          </div>
        </section>

        <section className={styles.contactBand} id="contact" aria-labelledby="contact-title" data-serene-reveal="rise">
          <div>
            <p className={styles.sectionKicker}><i aria-hidden="true" /> <Lang zh="合作聯絡" en="COLLABORATION" /></p>
            <h2 id="contact-title"><Lang zh="讓合作先有清楚的主體、範圍與責任。" en="BEGIN WITH A CLEAR SUBJECT, SCOPE AND RESPONSIBILITY." /></h2>
          </div>
          <ContactComposer />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
