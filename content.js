// QED symbols to replace:
// ∎ (U+220E) - end of proof
// ■ (U+25A0) - black square
// □ (U+25A1) - white square

const MIC_DROP = '🎤⬇️';

// Function to replace QED symbols in text nodes
function replaceQEDSymbols(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const originalText = node.textContent;
    // Replace all QED symbols with mic drop emoji
    const newText = originalText
      .replace(/∎/g, MIC_DROP)
      .replace(/■/g, MIC_DROP)
      .replace(/□/g, MIC_DROP);
    
    if (originalText !== newText) {
      node.textContent = newText;
    }
  } else if (node.nodeType === Node.ELEMENT_NODE) {
    // Skip script and style elements
    if (node.tagName !== 'SCRIPT' && node.tagName !== 'STYLE') {
      // Process all child nodes
      for (let child of node.childNodes) {
        replaceQEDSymbols(child);
      }
    }
  }
}

// Initial replacement on page load
replaceQEDSymbols(document.body);

// Set up MutationObserver to handle dynamic content (e.g., ChatGPT, Gemini)
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    // Check added nodes
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
        replaceQEDSymbols(node);
      }
    });
    
    // Check modified text nodes
    if (mutation.type === 'characterData') {
      replaceQEDSymbols(mutation.target);
    }
  });
});

// Start observing the document for changes
observer.observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true
});

console.log('Math Mic Drop extension loaded! 🎤⬇️');
