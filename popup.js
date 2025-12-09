// ---------- popup.js ----------
// Load saved template on open
document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get('templateData', ({ templateData }) => {
        if (templateData) Object.keys(templateData).forEach(key => {
            const el = document.getElementById(key);
            if (el) el.value = templateData[key];
        });
    });
});

// Save template data
document.getElementById('saveBtn').addEventListener('click', () => {
    const fields = ['firstName', 'lastName', 'fullName', 'email', 'phone', 'subject', 'message'];
    const data = {};
    fields.forEach(f => data[f] = document.getElementById(f).value);
    chrome.storage.local.set({ templateData: data }, () => alert('Template saved!'));
});