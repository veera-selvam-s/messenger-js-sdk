const scriptElementId = "_gist_npm_loader";
const gistInitFlag = "_gist_initialized";

const gistMethods = ['trackPageView', 'identify', 'track', 'setAppId', 'init'];

const gistFactory = function(t: string) {
  return function(...args: any[]) {
    const e = Array.prototype.slice.call(args);
    e.unshift(t);
    window.gist.push(e);
    return window.gist;
  };
};

const addWidgetToPage = function () {
  const d = document;
  if (d.getElementById(scriptElementId)) {
    return;
  }
  const s = d.createElement("script");
  s.type = "text/javascript";
  s.async = true;
  s.id = scriptElementId;
  s.src = "https://widget.getgist.com";
  const x = d.getElementsByTagName("head")[0];
  x.appendChild(s);
  s.addEventListener('load', () => {}, false);
};

export const init = () => {
  const w = window as any;
  
  // Check if gist has already been initialized
  if (w[gistInitFlag]) {
    console.warn('Gist has already been initialized. Skipping duplicate initialization.');
    return;
  }
  
  w.gist = w.gist ?? [];

  for (let i = 0; i < gistMethods.length; i++) {
    const c = gistMethods[i];
    w.gist[c] = gistFactory(c);
  }

  addWidgetToPage();

  if (w.gistSettings) {
    w.gist.setAppId(w.gistSettings.app_id);
  }

  w.gist.trackPageView();
  
  // Mark gist as initialized
  w[gistInitFlag] = true;
};