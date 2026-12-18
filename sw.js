"use strict";

const CACHE_VERSION = "circuits-study-v6";
const SHELL_CACHE = CACHE_VERSION + "-shell";
const ASSET_CACHE = CACHE_VERSION + "-assets";
const APP_SHELL = [
  "./index.html",
  "./styles.css",
  "./data.js",
  "./app.js",
  "./app.webmanifest",
  "./icons/app-icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];
const SHELL_URLS = new Set(
  APP_SHELL.map(function (path) {
    return new URL(path, self.registration.scope).href;
  })
);

self.addEventListener("install", function (event) {
  event.waitUntil((async function () {
    const shellCache = await caches.open(SHELL_CACHE);
    await shellCache.addAll(APP_SHELL);

    const dataResponse = await shellCache.match(new URL("./data.js", self.registration.scope));
    if (!dataResponse) {
      throw new Error("The app data file was not cached during installation.");
    }

    const dataText = await dataResponse.text();
    const imagePaths = Array.from(
      dataText.matchAll(/\bimage\s*:\s*["']([^"']+)["']/g),
      function (match) {
        return match[1];
      }
    );
    const assetUrls = Array.from(new Set(imagePaths), function (path) {
      const url = new URL(path, self.registration.scope);
      if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) {
        throw new Error("An app image is outside the service worker scope: " + path);
      }
      return url.href;
    });

    const assetCache = await caches.open(ASSET_CACHE);
    await assetCache.addAll(assetUrls);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", function (event) {
  event.waitUntil((async function () {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map(function (cacheName) {
      if (
        cacheName.startsWith("circuits-study-") &&
        cacheName !== SHELL_CACHE &&
        cacheName !== ASSET_CACHE
      ) {
        return caches.delete(cacheName);
      }
    }));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async function () {
      try {
        return await fetch(request);
      } catch (error) {
        const cachedPage = await caches.match(new URL("./index.html", self.registration.scope));
        if (cachedPage) return cachedPage;
        throw error;
      }
    })());
    return;
  }

  if (SHELL_URLS.has(url.href)) {
    event.respondWith((async function () {
      const cachedResponse = await caches.match(request);
      if (cachedResponse) return cachedResponse;
      return fetch(request);
    })());
    return;
  }

  if (!url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async function () {
    const assetCache = await caches.open(ASSET_CACHE);
    const cachedResponse = await assetCache.match(request);
    if (cachedResponse) return cachedResponse;

    const response = await fetch(request);
    if (response.ok) {
      await assetCache.put(request, response.clone());
    }
    return response;
  })());
});
