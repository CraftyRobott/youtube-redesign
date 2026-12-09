const toggle = document.getElementById("enabled");
const status = document.getElementById("status");

function renderStatus(enabled) {
  status.textContent = enabled
    ? "■ SYSTEM ONLINE"
    : "□ THEME DISABLED";
}

async function initialize() {
  try {
    const { enabled = true } = await chrome.storage.local.get({
      enabled: true
    });
    toggle.checked = enabled;
    renderStatus(enabled);
  } catch (error) {
    status.textContent = "ERROR LOADING SETTINGS";
    console.error("[RetroTube] Settings load failed:", error);
  }
}

toggle.addEventListener("change", async () => {
  toggle.disabled = true;
  const enabled = toggle.checked;

  try {
    await chrome.storage.local.set({ enabled });
    renderStatus(enabled);
  } catch (error) {
    toggle.checked = !enabled;
    renderStatus(!enabled);
    console.error("[RetroTube] Could not save setting:", error);
  } finally {
    toggle.disabled = false;
  }
});

void initialize();