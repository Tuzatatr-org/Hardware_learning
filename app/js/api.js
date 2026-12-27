// Telegram bilan aloqa. Demo rejimda server o'rnini demo.js bosadi.
export const demo = document.documentElement.dataset.mode === "demo";
export const tg = !demo && window.Telegram?.WebApp?.initData ? window.Telegram.WebApp : null;

export function call(name, input = {}) {
  if (demo) return import("./demo.js").then((m) => m.call(name, input));
  return new Promise((resolve, reject) => {
    tg.Serverless.call(name, input, (err, result) => (err ? reject(err) : resolve(result)));
  });
}

export const haptic = {
  ok: () => tg?.HapticFeedback?.notificationOccurred("success"),
  no: () => tg?.HapticFeedback?.notificationOccurred("error"),
  tap: () => tg?.HapticFeedback?.selectionChanged(),
};

export function setup(onBack) {
  const root = document.documentElement;
  if (!tg) return;
  const theme = () => { root.dataset.theme = tg.colorScheme === "dark" ? "dark" : "light"; };
  theme();
  tg.onEvent("themeChanged", theme);
  tg.BackButton.onClick(onBack);
  tg.ready();
  tg.expand();
  tg.disableVerticalSwipes?.();
}

// Telegram sarlavhasi va "orqaga" tugmasi ochiq sahifaga moslanadi
export function chrome({ color, back }) {
  if (!tg) return;
  try { tg.setHeaderColor(color); tg.setBackgroundColor(color); } catch { /* eski Telegram */ }
  back ? tg.BackButton.show() : tg.BackButton.hide();
}

export function openLink(url) {
  if (tg) tg.openLink(url);
  else window.open(url, "_blank", "noopener");
}
