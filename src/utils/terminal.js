export function supportsColor(stream = process.stdout, env = process.env) {
  return !('NO_COLOR' in env) && env.TERM !== 'dumb' && Boolean(stream.isTTY);
}

export function formatStatus(message, type = 'info') {
  const symbol = type === 'error' ? '✗' : type === 'success' ? '✓' : '•';
  return `${symbol} ${message}`;
}

export function formatError(message) {
  return `✗ ${message}`;
}

export function formatSuccess(message) {
  return `✓ ${message}`;
}

export function formatInfo(message) {
  return `• ${message}`;
}
