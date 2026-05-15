declare namespace chrome {
  namespace runtime {
    export function sendMessage(message: any, callback?: (response: any) => void): void;
    export const onMessage: {
      addListener(callback: (message: any, sender: any, sendResponse: (response: any) => void) => boolean | void): void;
    };
  }

  namespace storage {
    namespace local {
      export function get(keys: string | string[] | null, callback: (items: Record<string, any>) => void): void;
      export function set(items: Record<string, any>, callback?: () => void): void;
      export function remove(keys: string | string[], callback?: () => void): void;
      export function clear(callback?: () => void): void;
    }
    export const onChanged: {
      addListener(callback: (changes: Record<string, StorageChange>, areaName: string) => void): void;
    };
  }

  namespace tabs {
    export interface Tab {
      id?: number;
      url?: string;
      status?: string;
    }
    export function create(createProperties: { url: string; active?: boolean }, callback?: (tab: Tab) => void): void;
    export function remove(tabIds: number | number[], callback?: () => void): void;
    export function update(tabId: number, updateProperties: any, callback?: (tab: Tab) => void): void;
    export const onRemoved: {
      addListener(callback: (tabId: number) => void): void;
    };
    export const onUpdated: {
      addListener(callback: (tabId: number, changeInfo: any, tab: Tab) => void): void;
    };
  }

  export interface StorageChange {
    newValue?: any;
    oldValue?: any;
  }
}
