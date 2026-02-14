// Listen for extension icon click
chrome.action.onClicked.addListener(() => {
  // 5cm ≈ 189px, 2.5cm ≈ 95px (at standard 96 DPI)
  // Adding a bit more for practicality
  const width = 220;  // ~5.8cm
  const height = 140; // ~3.7cm
  
  // Create a popup window
  chrome.windows.create({
    url: 'popup.html',
    type: 'popup',
    width: width,
    height: height,
    focused: true
  });
});
