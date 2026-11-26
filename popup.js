// === Update the clock every second ===
function updateClock() {
  const now = new Date();
  const format = document.querySelector('input[name="format"]:checked').value;

  let hours = now.getUTCHours();
  let minutes = now.getUTCMinutes();
  let seconds = now.getUTCSeconds();
  let ampm = "";

  if (format === "12") {
    ampm = hours >= 12 ? " PM" : " AM";
    hours = hours % 12 || 12;
  }

  const timeStr =
    `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}${ampm}`;
  document.getElementById("time").textContent = timeStr + " (UTC)";

  // Display full UTC date/time below main UTC time
  const dateStr = new Date().toUTCString().split(" ").slice(0, 4).join(" ");
  document.getElementById("date").textContent = dateStr;

  updateConvertedTime();
}

function handleUtcConversionToggle() {
    const utcConversionToggle = document.getElementById("utc-conversion-toggle");
    const utcContainer = document.getElementById("utc-conversion-inputs");
    const isActive = utcConversionToggle.checked;
    
    // Show/Hide the arbitrary conversion container
    utcContainer.style.display = isActive ? 'block' : 'none';
    
    // Perform conversion immediately if enabled
    if (isActive) {
        // Set default time input value to local time on toggle if it's currently empty
        const timeInput = document.getElementById("conversion-time-input");
        if (!timeInput.value) {
            const now = new Date();
            const defaultTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
            timeInput.value = defaultTime;
        }
        
        updateConvertedTime();
    }
    
    // Save toggle state
    chrome.storage.sync.set({ utcConversionActive: isActive });
}

// === UPDATED: Update converted timezone time AND date (Current Time) ===
function updateConvertedTime() {
  const timezone = document.getElementById("timezone").value;
  const format = document.querySelector('input[name="format"]:checked').value;
  const now = new Date();

  // Options for Time (e.g., 06:27:54 PM)
  const timeOptions = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: (format === "12"),
    timeZone: timezone
  };

  // Options for Date (e.g., Wed, Sep 20, 2025)
  const dateOptions = {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: timezone
  };

  // Format strings
  const timeStr = new Intl.DateTimeFormat("en-US", timeOptions).format(now);
  const dateStr = new Intl.DateTimeFormat("en-US", dateOptions).format(now);
  
  // Combine and update, using a span for the date line to apply custom styling
  document.getElementById("converted-time").innerHTML = timeStr + `<br><span class="converted-date-line">${dateStr}</span>`;
}

// === NEW FUNCTION: Arbitrary Time Conversion ===
function convertArbitraryTime() {
    // Exit if the feature is hidden
    const arbitraryContainer = document.getElementById("arbitrary-conversion-inputs");
    if (!arbitraryContainer || arbitraryContainer.style.display === 'none') {
        return;
    }
    
    const timeValue = document.getElementById("conversion-time-input").value; // e.g., "14:30"
    const targetTimezone = document.getElementById("conversion-timezone").value;
    const format = document.querySelector('input[name="format"]:checked').value;
    const arbitraryResultDisplay = document.getElementById("arbitrary-converted-result");
    
    if (!timeValue) {
        arbitraryResultDisplay.textContent = "Select a time.";
        return;
    }

    // Parse the input time into a Date object, assuming the user is entering their current local time
    // We create a Date object using today's date and the user's selected time (interpreted in local system timezone)
    const [hours, minutes] = timeValue.split(':').map(Number);
    const now = new Date();
    const userDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0);

    // Format the time for the target timezone
    const timeOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: (format === "12"),
        timeZone: targetTimezone
    };
    const dateOptions = {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: targetTimezone
    };
    
    // Note: The conversion uses the built-in Date object methods to accurately account for the time difference,
    // even if it results in a different date in the target timezone.
    const timeStr = new Intl.DateTimeFormat("en-US", timeOptions).format(userDate);
    const dateStr = new Intl.DateTimeFormat("en-US", dateOptions).format(userDate);
    
    arbitraryResultDisplay.innerHTML = timeStr + `<br><span class="converted-date-line">${dateStr}</span>`;
}

// === NEW FUNCTION: Handle the toggle switch logic ===
function handleConversionToggle() {
    const conversionToggle = document.getElementById("conversion-toggle");
    const arbitraryContainer = document.getElementById("arbitrary-conversion-inputs");
    const isActive = conversionToggle.checked;
    
    // Show/Hide the arbitrary conversion container
    arbitraryContainer.style.display = isActive ? 'block' : 'none';
    
    // Perform conversion immediately if enabled
    if (isActive) {
        // Set default time input value to local time on toggle if it's currently empty
        const timeInput = document.getElementById("conversion-time-input");
        if (!timeInput.value) {
            const now = new Date();
            const defaultTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
            timeInput.value = defaultTime;
        }
        
        convertArbitraryTime();
    }
    
    // Save toggle state
    chrome.storage.sync.set({ arbitraryConversionActive: isActive });
}


// === Save user settings in chrome.storage ===
function saveSettings() {
  const format = document.querySelector('input[name="format"]:checked').value;
  const timezone = document.getElementById("timezone").value;

  chrome.storage.sync.set({ format, timezone }, () => {
    console.log("Main settings saved:", { format, timezone });
  });
}

// === Save arbitrary conversion settings in chrome.storage ===
function saveArbitrarySettings() {
    const arbitraryTimezone = document.getElementById("conversion-timezone").value;
    chrome.storage.sync.set({ conversionTimezone: arbitraryTimezone });
}

function saveArbitraryTime() {
    const arbitraryTime = document.getElementById("conversion-time-input").value;
    chrome.storage.sync.set({ arbitraryTime: arbitraryTime });
}

function saveShowSecondsInBadge() {
    const showSecondsInBadge = document.getElementById("show-seconds-toggle").checked;
    chrome.storage.sync.set({ showSecondsInBadge: showSecondsInBadge });
}

// === Load settings from chrome.storage ===
function loadSettings() {
  chrome.storage.sync.get(["format", "timezone", "utcConversionActive", "arbitraryConversionActive", "arbitraryTime", "conversionTimezone", "showSecondsInBadge"], (data) => {
    // 1. Existing clock settings
    const format = data.format || "12";
    const timezone = data.timezone || "Etc/UTC";
    document.querySelector(`input[name="format"][value="${format}"]`).checked = true;
    document.getElementById("timezone").value = timezone;

    const utcConversionActive = data.utcConversionActive || false;
    document.getElementById("utc-conversion-toggle").checked = utcConversionActive;
    
    // 2. New arbitrary conversion settings
    const arbitraryConversionActive = data.arbitraryConversionActive || false;
    document.getElementById("conversion-toggle").checked = arbitraryConversionActive;

    // 3. New Show Seconds Settings
    const showSecondsInBadge = data.showSecondsInBadge || false;
    document.getElementById("show-seconds-toggle").checked = showSecondsInBadge;
    
    // Set default time input value to current local time on load if not set
    const timeInput = document.getElementById("conversion-time-input");
    if(data?.arbitraryTime?.length > 0) {
      timeInput.value = data.arbitraryTime;
    } else {
      if (!timeInput.value || timeInput.value === "12:00") { // Check default HTML value as well
          const now = new Date();
          const defaultTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
          timeInput.value = defaultTime;
      }
    }
    document.getElementById("conversion-timezone").value = data.conversionTimezone || "Etc/UTC";

    // 3. Initial setup
    handleUtcConversionToggle();
    handleConversionToggle(); // Sets visibility and performs initial conversion if needed
    updateClock(); // Starts the main clock
  });
}

// === Event Listeners ===

// Existing listeners
document.getElementById("timezone").addEventListener("change", () => {
  saveSettings();
  updateConvertedTime();
});

document.querySelectorAll('input[name="format"]').forEach(el => {
  el.addEventListener("change", () => {
    saveSettings();
    // Update both clocks as the format affects both
    updateClock(); 
    convertArbitraryTime(); 
  });
});


// New Feature Listeners
document.getElementById("utc-conversion-toggle").addEventListener("change", handleUtcConversionToggle);
document.getElementById("conversion-toggle").addEventListener("change", handleConversionToggle);
document.getElementById("conversion-time-input").addEventListener("input", convertArbitraryTime); // Recalculate when time changes
document.getElementById("conversion-time-input").addEventListener("change", saveArbitraryTime);
document.getElementById("conversion-timezone").addEventListener("change", () => {
  saveArbitrarySettings();
  convertArbitraryTime(); // Recalculate when timezone changes
});
document.getElementById("show-seconds-toggle").addEventListener("change", saveShowSecondsInBadge);

document.addEventListener('DOMContentLoaded', function() {
  const currentYearSpan = document.getElementById('currentYear');
  const currentYear = new Date().getFullYear();
  currentYearSpan.textContent = currentYear;
});

// === Init ===
loadSettings();
setInterval(updateClock, 1000); // Keep the main clock running and updating the current time conversion