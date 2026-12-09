(() => {
  const ROOT_CLASS = "retrotube-active";
  const DEFAULTS = { enabled: true };

  async function applyPreference() {
    try {
      const { enabled } = await chrome.storage.local.get(DEFAULTS);
      document.documentElement.classList.toggle(ROOT_CLASS, enabled);
    } catch (error) {
      console.error("[RetroTube] Could not read theme preference:", error);
    }
  }

  // Apply the saved preference on initial load.
  void applyPreference();

  // YouTube is a single-page app; keep the preference applied as routes change.
  document.addEventListener("yt-navigate-finish", () => {
    void applyPreference();
  });

  // The popup can change this preference while YouTube remains open.
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local" || !Object.hasOwn(changes, "enabled")) return;
    document.documentElement.classList.toggle(
      ROOT_CLASS,
      Boolean(changes.enabled.newValue)
    );
  });

  console.info("[RetroTube] Ready");
})();