
document.addEventListener("DOMContentLoaded", () => {
  console.log("Skyline PWA frontend loaded successfully.");

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
      try {
        const registration =
          await navigator.serviceWorker.register(
            "./service-worker.js"
          );

        console.log(
          "Skyline Service Worker registered:",
          registration.scope
        );
      } catch (error) {
        console.error(
          "Service Worker registration failed:",
          error
        );
      }
    });
  }
});
