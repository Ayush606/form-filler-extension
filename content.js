chrome.storage.local.get('templateData', ({ templateData }) => {
    if (!templateData) return;

    const map = { '1': 'firstName', '2': 'lastName', '3': 'fullName', '4': 'email', '5': 'phone', '6': 'subject', '7': 'message' };

    const attachKeyListener = () => {
        document.addEventListener('keydown', e => {
            // console.log(e);
            if (e.altKey || e.shiftKey || e.ctrlKey || e.metaKey || !e.code.startsWith('Numpad')) return;
            const key = e.key.toLowerCase();
            if (!(key in map)) return;
            const active = document.activeElement;
            if (!active || !(active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;
            e.preventDefault();
            const value = templateData[map[key]];
            if (value) {
                active.focus();
                active.value = value;
                active.dispatchEvent(new Event('input', { bubbles: true }));
            }
        }, { capture: true });
    };

    attachKeyListener();

    new MutationObserver(attachKeyListener).observe(document.body, { childList: true, subtree: true });
});
