// 获取HTML元素
const imageInput = document.getElementById('imageInput');
const opacitySlider = document.getElementById('opacitySlider');

// 当窗口加载时，从存储中加载并设置当前值
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get(['bgOpacity'], (result) => {
    if (result.bgOpacity) {
      opacitySlider.value = result.bgOpacity;
    }
  });
});

// 监听文件上传
imageInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target.result;
      // 保存图片到storage
      chrome.storage.local.set({ bgImage: imageUrl }, () => {
        // 通知内容脚本更新背景
        sendMessageToContentScript({ type: 'UPDATE_BACKGROUND' });
      });
    };
    reader.readAsDataURL(file);
  }
});

// 监听透明度滑块变化
opacitySlider.addEventListener('input', (event) => {
  const opacity = event.target.value;
  // 保存透明度到storage
  chrome.storage.local.set({ bgOpacity: opacity }, () => {
    // 通知内容脚本更新背景
    sendMessageToContentScript({ type: 'UPDATE_BACKGROUND' });
  });
});

// 向当前活动标签页发送消息的辅助函数
function sendMessageToContentScript(message) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0] && tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, message);
    }
  });
}
