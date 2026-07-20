export function log(message) {
  console.log(`[${new Date().toLocaleTimeString()}] ${message}`);
}

export function error(message) {
  console.error(`[${new Date().toLocaleTimeString()}] ❌ ${message}`);
}

export function success(message) {
  console.log(`[${new Date().toLocaleTimeString()}] ✅ ${message}`);
}

export function info(message) {
  console.log(`[${new Date().toLocaleTimeString()}] ℹ️ ${message}`);
}