/**
 * Converts OKLAB (L, a, b) to sRGB (r, g, b) string.
 */
function oklabToRgb(L: number, a: number, b: number, alpha: number = 1): string {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l_3 = l_ * l_ * l_;
  const m_3 = m_ * m_ * m_;
  const s_3 = s_ * s_ * s_;

  const rLinear = +4.0767416621 * l_3 - 3.3077115913 * m_3 + 0.2309699292 * s_3;
  const gLinear = -1.2684380046 * l_3 + 2.6097574011 * m_3 - 0.3413193965 * s_3;
  const bLinear = -0.0041960863 * l_3 - 0.7034186147 * m_3 + 1.7076147010 * s_3;

  const gamma = (c: number) => {
    const absC = Math.abs(c);
    const sign = c < 0 ? -1 : 1;
    if (absC <= 0.0031308) {
      return sign * 12.92 * absC;
    }
    return sign * (1.055 * Math.pow(absC, 1 / 2.4) - 0.055);
  };

  const R = Math.min(255, Math.max(0, Math.round(gamma(rLinear) * 255)));
  const G = Math.min(255, Math.max(0, Math.round(gamma(gLinear) * 255)));
  const B = Math.min(255, Math.max(0, Math.round(gamma(bLinear) * 255)));

  if (alpha < 1) {
    return `rgba(${R}, ${G}, ${B}, ${alpha})`;
  }
  return `rgb(${R}, ${G}, ${B})`;
}

/**
 * Converts any oklab() or oklch() color function into a standard rgb/rgba or hex string.
 */
export function replaceOklabOklch(cssText: string): string {
  if (!cssText || (!cssText.includes('oklab') && !cssText.includes('oklch'))) {
    return cssText;
  }

  // Matches oklab(...) or oklch(...) with nested parens or standard args
  const colorFuncRegex = /(oklab|oklch)\((?:[^()]+|\([^()]*\))*\)/gi;

  return cssText.replace(colorFuncRegex, (match) => {
    // 1. Try canvas native conversion
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillStyle = match;
        const converted = ctx.fillStyle;
        if (converted && !converted.includes('oklab') && !converted.includes('oklch') && converted !== '#ffffff') {
          return converted;
        }
      }
    } catch (e) {
      // ignore
    }

    // 2. Parse OKLCH mathematically: oklch(L C H [/ A])
    const oklchMatch = match.match(/oklch\(\s*([\d.%]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.%]+))?\s*\)/i);
    if (oklchMatch) {
      let [, lStr, cStr, hStr, aStr] = oklchMatch;
      let L = lStr.endsWith('%') ? parseFloat(lStr) / 100 : parseFloat(lStr);
      let C = parseFloat(cStr);
      let H = parseFloat(hStr);
      let alpha = aStr ? (aStr.endsWith('%') ? parseFloat(aStr) / 100 : parseFloat(aStr)) : 1;

      const hRad = (H * Math.PI) / 180;
      const a = C * Math.cos(hRad);
      const b = C * Math.sin(hRad);

      return oklabToRgb(L, a, b, alpha);
    }

    // 3. Parse OKLAB mathematically: oklab(L a b [/ A])
    const oklabMatch = match.match(/oklab\(\s*([\d.%]+)\s+([-\d.]+)\s+([-\d.]+)(?:\s*\/\s*([\d.%]+))?\s*\)/i);
    if (oklabMatch) {
      let [, lStr, aStr, bStr, alphaStr] = oklabMatch;
      let L = lStr.endsWith('%') ? parseFloat(lStr) / 100 : parseFloat(lStr);
      let a = parseFloat(aStr);
      let b = parseFloat(bStr);
      let alpha = alphaStr ? (alphaStr.endsWith('%') ? parseFloat(alphaStr) / 100 : parseFloat(alphaStr)) : 1;

      return oklabToRgb(L, a, b, alpha);
    }

    // If completely unparseable, return white instead of dark slate to prevent dark text on dark backgrounds
    return 'rgb(255, 255, 255)';
  });
}

/**
 * Prepares a cloned Document for html2canvas by replacing all oklab/oklch syntax
 * across all stylesheets, <style> tags, <link> tags, and element style attributes.
 */
export function sanitizeClonedDocForHtml2Canvas(clonedDoc: Document): void {
  const allCssChunks: string[] = [];

  // 1. Collect CSS rules from all styleSheets in clonedDoc (handles Vite injected sheets, <link> sheets, etc.)
  try {
    const stylesheets = Array.from(clonedDoc.styleSheets);
    for (const sheet of stylesheets) {
      try {
        if (sheet.cssRules) {
          for (let i = 0; i < sheet.cssRules.length; i++) {
            const rule = sheet.cssRules[i];
            if (rule && rule.cssText) {
              allCssChunks.push(rule.cssText);
            }
          }
        }
      } catch (e) {
        // Cross-origin stylesheet security restrictions, skip
      }
    }
  } catch (e) {
    console.warn('Could not read clonedDoc.styleSheets:', e);
  }

  // 2. Collect text content from all <style> tags
  const styleElements = Array.from(clonedDoc.querySelectorAll('style'));
  styleElements.forEach((styleTag) => {
    if (styleTag.textContent) {
      allCssChunks.push(styleTag.textContent);
    }
  });

  // 3. Combine and sanitize all collected CSS
  let combinedCss = allCssChunks.join('\n');
  combinedCss = replaceOklabOklch(combinedCss);

  // 4. Remove all existing <style> and <link rel="stylesheet"> elements from clonedDoc
  clonedDoc.querySelectorAll('style, link[rel="stylesheet"]').forEach((el) => {
    try {
      el.remove();
    } catch (e) {}
  });

  // 5. Create a single new <style> tag in clonedDoc.head with the sanitized CSS
  const cleanStyle = clonedDoc.createElement('style');
  cleanStyle.textContent = combinedCss;
  clonedDoc.head.appendChild(cleanStyle);

  // 6. Clean inline style attributes and computed styles on all elements
  const colorProps = [
    'color',
    'backgroundColor',
    'borderColor',
    'borderTopColor',
    'borderRightColor',
    'borderBottomColor',
    'borderLeftColor',
    'outlineColor',
    'fill',
    'stroke',
    'boxShadow',
    'textShadow',
  ];

  const allElements = clonedDoc.querySelectorAll('*');
  allElements.forEach((node) => {
    const el = node as HTMLElement;

    // Clean inline style attribute if present
    const styleAttr = el.getAttribute('style');
    if (styleAttr && (styleAttr.includes('oklab') || styleAttr.includes('oklch'))) {
      el.setAttribute('style', replaceOklabOklch(styleAttr));
    }

    // Clean style.cssText
    if (el.style && el.style.cssText && (el.style.cssText.includes('oklab') || el.style.cssText.includes('oklch'))) {
      el.style.cssText = replaceOklabOklch(el.style.cssText);
    }

    // Check computed style
    try {
      const computed = window.getComputedStyle(el);
      colorProps.forEach((prop) => {
        const val = computed.getPropertyValue(prop) || (computed as any)[prop];
        if (val && (val.includes('oklab') || val.includes('oklch'))) {
          const safeVal = replaceOklabOklch(val);
          el.style.setProperty(prop, safeVal, 'important');
        }
      });
    } catch (e) {
      // ignore non-styleable elements
    }
  });
}
