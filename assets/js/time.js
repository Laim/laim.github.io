// ========
// Time Conversion - this is a modified version from gls-202612221
// ========
function formatLocalTime(el) {
    const utc = el.dataset.utc;
    if (!utc) return;

    const date = new Date(utc);
    if (isNaN(date)) return; // avoids "Invalid Date" if data-utc isn't a valid date yet

    // Tooltip (full date + time)
    const tooltip = date.toLocaleTimeString([], {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });

    // BST / GMT
    const tzShort = date.toLocaleTimeString([], {
        timeZoneName: 'short'
    }).split(' ').pop();

    const mode = el.dataset.mode ?? "replace";

    if (mode === "replace") {
        el.textContent = date.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    if (mode === "replace-full-date") {
        const datePart = date.toLocaleDateString([], {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        const timePart = date.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });

        el.textContent = `${datePart} ${timePart}`;
    }

    // Set tooltip content & refresh Bootstrap tooltip instance if present
    el.setAttribute("data-bs-title", `${tooltip} (${tzShort})`);

    if (el.dataset.bsToggle === "tooltip") {
        const existing = bootstrap.Tooltip.getInstance(el);
        if (existing) existing.dispose();
        new bootstrap.Tooltip(el);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.local-time').forEach(formatLocalTime);

    // Initialize any other tooltips that aren't .local-time
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
        bootstrap.Tooltip.getOrCreateInstance(el);
    });
});