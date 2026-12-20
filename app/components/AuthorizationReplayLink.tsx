import { Lang, LocalizedLink } from "./LanguageControl";

export function AuthorizationReplayLink() {
  return <LocalizedLink href="/demo/authorization-replay" className="button primary"><Lang zh="試跑合成 Demo" en="Run the synthetic demo" /></LocalizedLink>;
}

export function AuthorizationReplayEntry() {
  return <section className="website-audit-panel" aria-labelledby="authorization-replay-title" style={{padding:"1.5rem",margin:"1.5rem 0",border:"1px solid currentColor",borderRadius:"1rem"}}>
    <p className="brand-section-label">SYNTHETIC CANDIDATE · v0.1</p>
    <h2 id="authorization-replay-title"><Lang zh="SF-07 × WIF-Pay｜授權閘門與責任回放" en="SF-07 × WIF-Pay | Authorization Gate & Responsibility Replay" /></h2>
    <p><Lang zh="帳號登入，不等於你授權了這一筆。選一個固定案例，看同一筆模擬代辦為什麼被攔下、什麼條件下才放行，以及怎麼回放當時的判定與回執。" en="Signing in does not authorize a transaction. Run a fixed scenario to see why a simulated request is stopped or allowed, then replay the decision and its records." /></p>
    <AuthorizationReplayLink />
  </section>;
}
