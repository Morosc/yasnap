import { STORAGE_KEYS } from './constants';

export async function getStorage<T>(key: string): Promise<T | null> {
  return new Promise((resolve) => {
    chrome.storage.local.get(key, (result) => {
      resolve(result[key] || null);
    });
  });
}

export async function setStorage<T>(key: string, value: T): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [key]: value }, resolve);
  });
}

export async function removeStorage(key: string): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.remove(key, resolve);
  });
}

export async function clearStorage(): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.clear(resolve);
  });
}

export async function getStorageAll(): Promise<Record<string, any>> {
  return new Promise((resolve) => {
    chrome.storage.local.get(null, (result) => {
      resolve(result || {});
    });
  });
}

export function onStorageChange(callback: (changes: Record<string, chrome.StorageChange>, areaName: string) => void) {
  chrome.storage.onChanged.addListener(callback);
}
