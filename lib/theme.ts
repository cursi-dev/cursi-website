/** Apply a saved theme before paint. System preference stays in CSS when unset. */
export const themeScript = `(function(){try{var t=localStorage.getItem('cursi-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}})()`;
