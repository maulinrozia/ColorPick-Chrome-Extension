// background.js
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.action === "toggleColorPicker") {
    chrome.tabs.sendMessage(sender.tab.id, { action: "toggleColorPicker" });
  }
});
