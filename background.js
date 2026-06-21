chrome.runtime.onInstalled.addListener(() => {

  chrome.contextMenus.create({
    id: "formatAspect",
    title: "Format Aspect Code",
    contexts: ["selection"]
  });

});

chrome.contextMenus.onClicked.addListener(
  (info, tab) => {

    if (info.menuItemId === "formatAspect") {

      chrome.tabs.sendMessage(
        tab.id,
        {
          action: "format",
          code: info.selectionText
        }
      );

    }

  }
);