// localStorage utility functions for better data persistence

export const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    console.log(`Data saved to localStorage with key: ${key}`, data);
    return true;
  } catch (error) {
    console.error(`Error saving to localStorage:`, error);
    return false;
  }
};

export const loadFromLocalStorage = (key, defaultValue = []) => {
  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    const parsedData = JSON.parse(item);
    console.log(`Data loaded from localStorage with key: ${key}`, parsedData);
    return parsedData;
  } catch (error) {
    console.error(`Error loading from localStorage:`, error);
    return defaultValue;
  }
};

export const clearLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
    console.log(`Cleared localStorage for key: ${key}`);
    return true;
  } catch (error) {
    console.error(`Error clearing localStorage:`, error);
    return false;
  }
};
