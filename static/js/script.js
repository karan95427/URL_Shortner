// DOM Elements
const urlForm = document.getElementById('urlForm');
const urlInput = document.getElementById('urlInput');
const shortenBtn = document.getElementById('shortenBtn');
const loading = document.getElementById('loading');
const result = document.getElementById('result');
const error = document.getElementById('error');
const originalUrl = document.getElementById('originalUrl');
const shortUrl = document.getElementById('shortUrl');
const copyBtn = document.getElementById('copyBtn');
const errorMessage = document.getElementById('errorMessage');

// Form submission handler
urlForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const url = urlInput.value.trim();
    if (!url) {
        showError('Please enter a URL');
        return;
    }

    // Show loading state
    showLoading();

    try {
        const response = await fetch('/shorten', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: url })
        });

        const data = await response.json();

        if (data.success) {
            showResult(data.original_url, data.short_url);
        } else {
            showError(data.error || 'Failed to shorten URL');
        }
    } catch (err) {
        console.error('Error:', err);
        showError('Network error. Please check your connection and try again.');
    }
});

// Show loading state
function showLoading() {
    hideAllStates();
    loading.style.display = 'block';
    shortenBtn.disabled = true;
    shortenBtn.textContent = 'Shortening...';
}

// Show result
function showResult(original, shortened) {
    hideAllStates();
    originalUrl.textContent = original;
    shortUrl.textContent = shortened;
    result.style.display = 'block';
}

// Show error
function showError(message) {
    hideAllStates();
    errorMessage.textContent = message;
    error.style.display = 'block';
    resetButton();
}

// Hide all states
function hideAllStates() {
    loading.style.display = 'none';
    result.style.display = 'none';
    error.style.display = 'none';
}

// Reset button state
function resetButton() {
    shortenBtn.disabled = false;
    shortenBtn.textContent = 'Shorten URL';
}

// Reset form
function resetForm() {
    hideAllStates();
    urlInput.value = '';
    urlInput.focus();
    resetButton();
}

// Copy to clipboard function
async function copyToClipboard() {
    const text = shortUrl.textContent;

    try {
        // Modern browsers
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            document.execCommand('copy');
            textArea.remove();
        }

        // Visual feedback
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ Copied!';
        copyBtn.classList.add('copied');

        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);

    } catch (err) {
        console.error('Failed to copy:', err);
        // Fallback: select the text
        if (window.getSelection) {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(shortUrl);
            selection.removeAllRanges();
            selection.addRange(range);
        }
        alert('Please manually copy the URL: ' + text);
    }
}

// URL validation helper
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        // Try with https:// prefix
        try {
            new URL('https://' + string);
            return true;
        } catch (_) {
            return false;
        }
    }
}

// Input validation
urlInput.addEventListener('input', function () {
    const value = this.value.trim();
    if (value && !isValidUrl(value)) {
        this.style.borderColor = '#dc3545';
    } else {
        this.style.borderColor = '#e0e0e0';
    }
});

// Enter key handling
urlInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        urlForm.dispatchEvent(new Event('submit'));
    }
});

// Focus input on page load
window.addEventListener('load', function () {
    urlInput.focus();
});

// Handle escape key to reset form
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        resetForm();
    }
});