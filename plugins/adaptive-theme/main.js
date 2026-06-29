let updateTimeout;
let currentTint = 12;

function mixColor(accentColor, baseColor, tintStrength) {
    const safeAccent = Number(accentColor) || 0;
    const safeBase = Number(baseColor) || 0;
    const safeTint = Number(tintStrength) || 0;

    return Math.round((safeAccent * safeTint) + (safeBase * (1 - safeTint)));
}

function buildAndInjectTheme() {
    const root = document.documentElement;
    const computed = getComputedStyle(root);
    const accentStr = computed.getPropertyValue('--accent').trim();

    const match = accentStr.match(/\d+/g);
    if (!match || match.length < 3) return;

    const [r, g, b] = match.map(Number);

    // Use the globally tracked tint value updated by the event listener
    const tint = currentTint / 100;

    const bgPrimaryR = mixColor(r, 10, tint);
    const bgPrimaryG = mixColor(g, 10, tint);
    const bgPrimaryB = mixColor(b, 10, tint);

    const css = `
    :root {
        --bg-primary: rgba(${bgPrimaryR}, ${bgPrimaryG}, ${bgPrimaryB}, 0.95);
        --bg-secondary: rgba(${mixColor(r, 18, tint)}, ${mixColor(g, 18, tint)}, ${mixColor(b, 18, tint)}, 0.85);
        --bg-tertiary: rgba(${mixColor(r, 30, tint)}, ${mixColor(g, 30, tint)}, ${mixColor(b, 30, tint)}, 0.9);
        --bg-solid: rgb(${bgPrimaryR}, ${bgPrimaryG}, ${bgPrimaryB});
        --glass-bg: rgba(${mixColor(r, 20, tint)}, ${mixColor(g, 20, tint)}, ${mixColor(b, 20, tint)}, 0.75);
        --glass-light-bg: rgba(${mixColor(r, 35, tint)}, ${mixColor(g, 35, tint)}, ${mixColor(b, 35, tint)}, 0.6);
        --glass-heavy-bg: rgba(${mixColor(r, 12, tint)}, ${mixColor(g, 12, tint)}, ${mixColor(b, 12, tint)}, 0.92);
    }
    `;

    aurora.theme.injectCSS(css);
}

// Dedicated handler to catch the exact value directly from the event payload
function handleSettingChange(key, value) {
    if (key === 'tintStrength') {
        currentTint = (value !== undefined && value !== null) ? Number(value) : 12;
        if (isNaN(currentTint)) currentTint = 12;
        buildAndInjectTheme();
    }
}

exports.onActivate = function () {
    let initialSetting = aurora.settings.get('tintStrength');
    currentTint = (initialSetting !== undefined && initialSetting !== null) ? Number(initialSetting) : 12;
    if (isNaN(currentTint)) currentTint = 12;

    buildAndInjectTheme();
    aurora.settings.onChange(handleSettingChange);
};

exports.onDeactivate = function () {
    aurora.theme.injectCSS('');
    aurora.settings.offChange(handleSettingChange);
};

exports.onTrackChange = function () {
    clearTimeout(updateTimeout);
    updateTimeout = setTimeout(buildAndInjectTheme, 500);
};
