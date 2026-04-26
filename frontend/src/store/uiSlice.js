import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarOpen: false,
    filterPanelOpen: false,
    theme: localStorage.getItem('theme') || 'dark',
    toasts: [],
    searchQuery: '',
  },
  reducers: {
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen; },
    setSidebarOpen: (state, action) => { state.sidebarOpen = action.payload; },
    toggleFilterPanel: (state) => { state.filterPanelOpen = !state.filterPanelOpen; },
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem('theme', action.payload);
    },
    addToast: (state, action) => {
      state.toasts.push({ id: Date.now(), ...action.payload });
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter(t => t.id !== action.payload);
    },
    setSearchQuery: (state, action) => { state.searchQuery = action.payload; },
  },
});

export const {
  toggleSidebar, setSidebarOpen, toggleFilterPanel,
  setTheme, addToast, removeToast, setSearchQuery,
} = uiSlice.actions;
export default uiSlice.reducer;
