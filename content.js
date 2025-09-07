const BACKGROUND_DIV_ID = 'custom-page-background-by-plugin';

// 应用背景的函数
function applyBackground(imageUrl, opacity) {
  let backgroundDiv = document.getElementById(BACKGROUND_DIV_ID);

  // 如果背景层不存在，则创建它
  if (!backgroundDiv) {
    backgroundDiv = document.createElement('div');
    backgroundDiv.id = BACKGROUND_DIV_ID;
    document.body.appendChild(backgroundDiv);
  }

  // 设置样式
  Object.assign(backgroundDiv.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100vw',
    height: '100vh',
    zIndex: '-2147483647', // 确保在最底层
    pointerEvents: 'none', // 允许点击穿透
    backgroundImage: `url(${imageUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: opacity
  });
}

// 监听来自popup或background脚本的消息
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'UPDATE_BACKGROUND') {
    loadAndApplySettings();
  }
});

// 加载并应用设置的函数
function loadAndApplySettings() {
  chrome.storage.local.get(['bgImage', 'bgOpacity'], (result) => {
    if (result.bgImage) { // 只有在用户设置过图片后才应用
      applyBackground(result.bgImage, result.bgOpacity || 0.2);
    }
  });
}

// 页面加载时立即执行一次
loadAndApplySettings();
