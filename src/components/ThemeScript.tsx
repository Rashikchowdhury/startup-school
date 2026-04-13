// Default is dark (class absent). If user saved 'light', apply it before hydration.
export function ThemeScript() {
  const code = `
    try {
      var raw = localStorage.getItem('startupschool_v1');
      if (raw) {
        var s = JSON.parse(raw);
        if (s && s.state && s.state.theme === 'light') {
          document.documentElement.classList.add('light');
        }
      }
    } catch (e) {}
  `;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
