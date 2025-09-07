// 插件首次安装时设置默认值
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ bgOpacity: 0.2 });
});

// 当标签页更新时（例如，导航到新页面或刷新）
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // 确保页面加载完成并且是一个正常的网页
  if (changeInfo.status === 'complete' && tab.url && tab.url.startsWith('http')) {
    // 注入内容脚本
    chrome.scripting.executeScript({
      target: { tabId: tabId },
      files: ['content.js']
    }).catch(err => console.log("脚本注入失败: ", err));
  }
});
