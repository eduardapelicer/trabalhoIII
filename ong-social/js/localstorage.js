// js/storage.js - Armazenamento local
const Storage = {
  save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },
  get(key) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  },
  clear(key) {
    localStorage.removeItem(key);
  }
};