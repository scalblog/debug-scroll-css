chrome.action.onClicked.addListener(async (tab) => {
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: toggleDebug,
  });
});

function toggleDebug() {
  const ATTR = "data-debug-scroll-active";

  if (document.body.hasAttribute(ATTR)) {
    // Remove — delete injected style tag
    document.body.removeAttribute(ATTR);
    const style = document.getElementById("__debug-scroll-css");
    if (style) style.remove();
  } else {
    // Add — inject a single style rule targeting every element
    document.body.setAttribute(ATTR, "");
    const style = document.createElement("style");
    style.id = "__debug-scroll-css";
    style.textContent = "body[data-debug-scroll-active] * { box-shadow: 0 0 1px green inset !important; }";
    document.head.appendChild(style);
  }
}
