let deferredPrompt;

// Wait for the app to load to grab the install button
window.addEventListener('DOMContentLoaded', () => {
  const installBtn = document.getElementById('nav-install');
  
  if (installBtn && !window.matchMedia('(display-mode: standalone)').matches) {
    // We only remove 'hidden' when we actually receive 'beforeinstallprompt'
    // but just in case, we log state here.
  }

  // Register service worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').then(registration => {
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
      }, err => {
        console.log('ServiceWorker registration failed: ', err);
      });
    });
  }
});

// Hide the button if the app is already installed natively or via PWA
window.addEventListener('appinstalled', (evt) => {
  const installBtn = document.getElementById('nav-install');
  if (installBtn) {
    installBtn.classList.add('hidden');
  }
  console.log('App was installed.');
});

// This event will trigger if the browser determines the app is installable
window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent Chrome from automatically showing the prompt
  e.preventDefault();
  // Stash the event so it can be triggered later.
  deferredPrompt = e;
  
  // Show the install button if not installed
  if (!window.matchMedia('(display-mode: standalone)').matches) {
    const installBtn = document.getElementById('nav-install');
    if (installBtn) {
      installBtn.classList.remove('hidden');
    }
  }
});

function promptInstall() {
  const installBtn = document.getElementById('nav-install');
  if (deferredPrompt) {
    // Show the prompt
    deferredPrompt.prompt();
    // Wait for the user to respond to the prompt
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the A2HS prompt');
      } else {
        console.log('User dismissed the A2HS prompt');
      }
      deferredPrompt = null;
      if (installBtn) {
        installBtn.classList.add('hidden');
      }
    });
  } else {
    console.log("No deferredPrompt available");
  }
}
