const original = globalThis.fetch;
globalThis.fetch = (url, options) => String(url).startsWith('https://sessionize.com/')
  ? Promise.reject(new Error('Simulated feed outage'))
  : original(url, options);
