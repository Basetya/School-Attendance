const PREFIX = "school_attendance_";

export function getItem(key, fallback = null) {
  try {
    const value = localStorage.getItem(`${PREFIX}${key}`);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn("Storage read failed", error);
    return fallback;
  }
}

export function setItem(key, value) {
  localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
}

export function removeItem(key) {
  localStorage.removeItem(`${PREFIX}${key}`);
}
