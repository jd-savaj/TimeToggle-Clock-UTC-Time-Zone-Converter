// Function to determine the badge text based on settings
function getBadgeText(now, showSecondsInBadge) {
    const s = now.getUTCSeconds();
    const h = String(now.getUTCHours()).padStart(2, "0");
    const m = String(now.getUTCMinutes()).padStart(2, "0");

    if (showSecondsInBadge) {
        if (s % 2 === 0) {
            // Even seconds: show hours and minutes (e.g., 15:36)
            return `${h}:${m}`;
        } else {
            // Odd seconds: show current seconds (e.g., 57s)
            return String(s).padStart(2, "0") + ' s';
        }
    } else {
        // Setting disabled or not found: always show hours and minutes
        return `${h}:${m}`;
    }
}

function updateClock() {
  const now = new Date();

  // Read the setting from storage asynchronously
  chrome.storage.sync.get(['showSecondsInBadge'], (data) => {
    const showSecondsInBadge = data.showSecondsInBadge || false;
    
    const badgeText = getBadgeText(now, showSecondsInBadge);

    chrome.action.setBadgeText({ text: badgeText });
    chrome.action.setBadgeBackgroundColor({ color: "#ff6c00" });
  });
}

// Ensure updateClock runs every second
setInterval(updateClock, 1000);
updateClock();