import { ref, watch } from 'vue';

export function useStorage(key, val = null) {
  let storeVal = read();

  if (storeVal !== null) {
    val = ref(storeVal);
  } else {
    val = ref(val);
    write();
  }

  watch(val, write, { deep: true });

  function read() {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function write() {
    if (val.value === null || val.value === '') {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(val.value));
    }
  }

  return val;
}
