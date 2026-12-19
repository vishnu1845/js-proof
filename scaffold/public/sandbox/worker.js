// The sandbox worker. Each run gets a fresh worker; the host terminates it when the run ends
// (or when the code never finishes). See src/app/practice/runner/run-code.ts.
importScripts('runtime.js');
self.onmessage = (e) => {
  if (e.data && e.data.type === 'run') __jspStart(e.data);
};
