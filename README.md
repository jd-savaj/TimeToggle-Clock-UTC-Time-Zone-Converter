# TimeToggle Clock: UTC Time & Zone Converter

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.0-blue.svg)](manifest.json)

A modern, lightweight Chrome Extension designed for professionals and global teams who need immediate access to **Coordinated Universal Time (UTC)** and powerful, instant time zone conversion tools.

## ✨ Features

This extension goes beyond a simple clock by integrating powerful conversion and customization features:

1.  **Live UTC Clock:** Displays the current time and date in UTC, updated every second in the pop-up.
2.  **Current Timezone Conversion:** Instantly converts the current UTC time to a selected custom time zone, dynamically updating alongside the main clock.
3.  **Arbitrary Time Conversion (Meeting Planner):** A dedicated section allowing you to input *any* local time and date, then convert it to a chosen target timezone. Perfect for planning international meetings without manual calculation.
4.  **Badge Seconds Toggle:** An optional feature to display the current UTC time in the browser toolbar badge. When enabled, the badge text will alternate between `HH:MM` and `SS s` (seconds) every second for more active time monitoring.
5.  **12-Hour/24-Hour Format:** Easily switch the display format for all times in the pop-up.

---

## 📸 Screenshots & Demo





---

## 🛠️ Installation (Developer Mode)

To install this extension locally:

1.  **Download/Clone:** Download or clone this repository to your local machine.
2.  **Open Chrome Extensions:** Navigate to `chrome://extensions` in your Chrome browser.
3.  **Enable Developer Mode:** Toggle the **Developer mode** switch in the top right corner.
4.  **Load Unpacked:** Click the **Load unpacked** button.
5.  **Select Folder:** Select the root directory of the cloned repository (e.g., `TimeToggle-Clock`).

The extension icon will appear in your toolbar, displaying the current UTC time in `HH:MM` format.

---

## 📝 Usage

Open the extension pop-up by clicking the icon in your toolbar.

### 1. Main UTC Clock & Format
* The large time display at the top shows the **Live UTC Time**.
* Use the radio buttons under **Time Format (Only For Popup)** to switch between **12-Hour (AM/PM)** and **24-Hour** formats.

### 2. Current Timezone Conversion
* Toggle **Current Timezone Conversion** to enable this section.
* Select your desired timezone from the dropdown.
* The display immediately updates to show the *current* time and date in that zone.

### 3. Arbitrary Time Conversion
* Toggle **Arbitrary Time Conversion** to enable the meeting planner tool.
* **Time (Local) to Convert:** Enter the time from your current local timezone.
* **Convert to Timezone:** Select the target timezone for your meeting participant.
* The result instantly shows the time and date in the target zone based on your local input.

### 4. Badge Seconds Toggle
* The **Show Seconds in Badge** toggle controls the behavior of the time displayed in the Chrome toolbar icon.
* **Checked (On):** The badge will alternate, showing `HH:MM` one second, and the current seconds (`SS s`) the next.
* **Unchecked (Off):** The badge only displays `HH:MM`.

---

## ⚠️ Developer Note (Anti-Tampering)

This project includes a basic client-side **JavaScript Anti-Tampering Check** for educational purposes.

To ensure the clock functions correctly, you **must** ensure the following lines in your code match your setup:
1.  In **`popup.js`**, update the `CORRECT_DEV_NAME` constant.
2.  In **`popup.html`**, update the text content of the `<a id="developer-name">` element.

If these two values do not match, the script will execute `stopAllClocks()` and disable all functionality.

---

## ⚙️ Project Structure
TimeToggle-Clock/ 
├── background.js # Manages the toolbar badge and state. 
├── manifest.json # Extension metadata, permissions, and service worker definition. 
├── popup.html # The UI structure of the pop-up window. 
├── popup.js # Core JavaScript logic, clock updates, and conversion functions. 
├── style.css # Custom dark-mode styling. 
└── images/ # Folder containing all necessary icon sizes (16, 48, 128).
└── Fonts/ # Folder containing all necessary fonts.

---

## 🤝 Contribution

Contributions are welcome! If you find bugs or have suggestions for new features (like more complex timezone comparisons), please open an issue or submit a pull request.

## 📜 License

This project is open source and licensed under the **MIT License**. See the **[LICENSE](LICENSE)** file for full details.