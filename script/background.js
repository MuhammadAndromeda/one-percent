chrome.runtime.onMessage.addListener((message, sender) => {
  if (message.action === "close-tab") {
    chrome.tabs.remove(sender.tab.id);
  }
});