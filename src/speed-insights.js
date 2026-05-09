/**
 * Vercel Speed Insights Configuration
 * 
 * This module provides Speed Insights integration for the github-readme-stats project.
 * 
 * NOTE: Speed Insights is designed to track Core Web Vitals (LCP, FID, CLS, etc.)
 * on HTML web pages. Since this project primarily serves SVG images through API
 * endpoints, Speed Insights metrics won't be captured by default.
 * 
 * This configuration is provided for future use if HTML pages are added to the project.
 * 
 * To use Speed Insights with HTML pages:
 * 1. Enable Speed Insights in your Vercel project dashboard
 * 2. Import and use the injectSpeedInsights function in your HTML response
 * 3. The tracking script will be automatically injected
 * 
 * @see https://vercel.com/docs/speed-insights/quickstart
 */

/**
 * Generates the Speed Insights script injection code for HTML responses
 * @returns {string} HTML script tags for Speed Insights
 */
export const getSpeedInsightsScript = () => {
  return `<script>
  window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
</script>
<script defer src="/_vercel/speed-insights/script.js"></script>`;
};

/**
 * Injects Speed Insights tracking into an HTML string
 * @param {string} html - The HTML content to inject Speed Insights into
 * @returns {string} HTML with Speed Insights script injected before </head> or </body>
 */
export const injectSpeedInsights = (html) => {
  const script = getSpeedInsightsScript();
  
  // Try to inject before </head> tag
  if (html.includes("</head>")) {
    return html.replace("</head>", `${script}\n</head>`);
  }
  
  // Fallback: inject before </body> tag
  if (html.includes("</body>")) {
    return html.replace("</body>", `${script}\n</body>`);
  }
  
  // If no head or body tags, append to end
  return html + script;
};

export default {
  getSpeedInsightsScript,
  injectSpeedInsights,
};
