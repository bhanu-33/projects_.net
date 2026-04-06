

// Handles LocalStorage persistence
const getData = (key) => JSON.parse(localStorage.getItem(key)) || [];
const saveData = (key, data) => localStorage.setItem(key, JSON.stringify(data));

// Initialize if empty
if (!localStorage.getItem('patients')) saveData('patients', []);
if (!localStorage.getItem('doctors')) saveData('doctors', []);
if (!localStorage.getItem('appointments')) saveData('appointments', []);