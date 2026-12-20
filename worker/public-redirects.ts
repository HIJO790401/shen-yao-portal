/** Only verified historical paths and the explicitly approved www alias. */
export function publicRedirectTarget(input: URL): URL | undefined {
  const target = new URL(input.href);
  let changed = false;
  if (target.hostname === "www.silentschool.studio") {
    target.protocol = "https:";
    target.hostname = "silentschool.studio";
    target.port = "";
    changed = true;
  }
  if (target.pathname === "/research") {
    target.pathname = "/zh/research";
    changed = true;
  } else if (target.pathname === "/research/hf2007-t0-path-legitimacy") {
    target.pathname = "/zh/research/hf2007-t0-path-legitimacy";
    changed = true;
  } else if (target.pathname === "/media/mlpr/GP3027-MLPR-2026-acceptance-excerpt.pdf") {
    target.pathname = "/media/mlpr/GP3027-MLPR-2026-acceptance.pdf";
    changed = true;
  } else if (target.pathname === "/media/mlpr/GP3027-MLPR-2026-acceptance-excerpt.png") {
    target.pathname = "/media/mlpr/GP3027-MLPR-2026-acceptance-page-1.png";
    changed = true;
  } else if (target.pathname === "/HOME") {
    target.pathname = "/zh";
    changed = true;
  }
  return changed ? target : undefined;
}
