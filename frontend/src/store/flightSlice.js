import { createSlice } from '@reduxjs/toolkit';

const flightSlice = createSlice({
  name: 'flights',
  initialState: {
    liveFlights: [],
    selectedFlight: null,
    searchResults: [],
    favorites: [],
    alerts: [],
    filters: {
      airline: '',
      country: '',
      minAltitude: 0,
      maxAltitude: 60000,
      minSpeed: 0,
      maxSpeed: 1200,
      aircraftType: '',
      flightType: 'all',
    },
    loading: false,
    error: null,
    lastUpdated: null,
  },
  reducers: {
    setLiveFlights: (state, action) => {
      state.liveFlights = action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    setSelectedFlight: (state, action) => { state.selectedFlight = action.payload; },
    clearSelectedFlight: (state) => { state.selectedFlight = null; },
    setSearchResults: (state, action) => { state.searchResults = action.payload; },
    setFavorites: (state, action) => { state.favorites = action.payload; },
    addFavorite: (state, action) => { state.favorites.push(action.payload); },
    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(f => f.id !== action.payload);
    },
    setAlerts: (state, action) => { state.alerts = action.payload; },
    addAlert: (state, action) => { state.alerts.push(action.payload); },
    removeAlert: (state, action) => {
      state.alerts = state.alerts.filter(a => a.id !== action.payload);
    },
    updateFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = {
        airline: '', country: '', minAltitude: 0, maxAltitude: 60000,
        minSpeed: 0, maxSpeed: 1200, aircraftType: '', flightType: 'all',
      };
    },
    setLoading: (state, action) => { state.loading = action.payload; },
    setError: (state, action) => { state.error = action.payload; },
  },
});

export const {
  setLiveFlights, setSelectedFlight, clearSelectedFlight, setSearchResults,
  setFavorites, addFavorite, removeFavorite, setAlerts, addAlert, removeAlert,
  updateFilters, resetFilters, setLoading, setError,
} = flightSlice.actions;
export default flightSlice.reducer;
