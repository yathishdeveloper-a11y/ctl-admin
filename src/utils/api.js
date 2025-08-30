// Simple API helper - replace with axios or fetch wrapper as needed
export const fetchJson = async (url, opts = {}) => {
  const res = await fetch(url, opts);
  if (!res.ok) {
    throw new Error('Network response was not ok');
  }
  return res.json();
};
