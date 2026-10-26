// The app is always served with the backend reachable on the same host,
// one port over (see the backend's PORT / BACKEND_PORT convention used by
// the dev scripts). REACT_APP_API_BASE and REACT_APP_BACKEND_PORT are
// available as explicit overrides for anyone running the two on different
// hosts or ports.
const DEFAULT_BACKEND_PORT = 5000;
const API_BASE =
  process.env.REACT_APP_API_BASE ||
  `${window.location.protocol}//${window.location.hostname}:${process.env.REACT_APP_BACKEND_PORT || DEFAULT_BACKEND_PORT}`;

async function request(path, options) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });

  const contentType = res.headers.get('content-type') || '';
  let data = null;
  if (contentType.includes('application/json')) {
    data = await res.json().catch(() => null);
  }

  if (!res.ok || data === null) {
    const message = (data && data.error) || `Request to ${path} failed with ${res.status}`;
    throw new Error(message);
  }
  return data;
}

export function getPeople() {
  return request('/api/people');
}

export function createPerson(name) {
  return request('/api/people', { method: 'POST', body: JSON.stringify({ name }) });
}

export function getItems() {
  return request('/api/items');
}

export function createItem(payload) {
  return request('/api/items', { method: 'POST', body: JSON.stringify(payload) });
}

export function deleteItem(id) {
  return request(`/api/items/${id}`, { method: 'DELETE' });
}

export function getBids() {
  return request('/api/bids');
}

export function placeBid(payload) {
  return request('/api/bids', { method: 'POST', body: JSON.stringify(payload) });
}

export function cancelBid(id) {
  return request(`/api/bids/${id}/cancel`, { method: 'POST' });
}
