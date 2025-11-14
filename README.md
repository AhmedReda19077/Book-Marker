# 🌐 Bookmarker

**Bookmarker** is an interactive web application to save, organize, and manage your favorite websites. It features **live validation**, **duplicate checks**, and **persistent local storage** for a smooth and user-friendly experience.

---

## ✨ Features

- 🖊️ Add site names and URLs with **live validation** using Bootstrap styling.  
- 🚫 Prevent duplicate entries (checks for both name and URL).  
- ✅ Validate inputs:
  - **Site Name:** 3–30 characters, letters, numbers, spaces allowed.  
  - **Site URL:** Must be a valid web address (with or without `https://` or `www.`).  
- 🔔 Alert messages for errors and success using **SweetAlert2**.  
- 💾 Bookmarks are stored in **localStorage** to persist between sessions.  
- 📋 Dynamic table to **visit** or **delete** bookmarks easily.

---

## 🚀 How to Use

1. Enter a **Site Name** and **Site URL** in the inputs.  
2. Live feedback will indicate if your inputs are valid (green border) or invalid (red border).  
3. Click the **Save** button to add the bookmark.  
4. Bookmarks are displayed in a table with options to:
   - 🔗 **Visit** the site.  
   - ❌ **Delete** the bookmark (with confirmation prompt).

---

## 🛠 Technologies Used

- HTML, CSS, JavaScript  
- [Bootstrap 5](https://getbootstrap.com/)  
- [SweetAlert2](https://sweetalert2.github.io/)  

---
