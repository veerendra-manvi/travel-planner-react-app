// Local Storage utility functions for managing trips and checklists

export const getTrips = () => {
  const trips = localStorage.getItem('trips');
  return trips ? JSON.parse(trips) : [];
};

export const saveTrips = (trips) => {
  localStorage.setItem('trips', JSON.stringify(trips));
};

export const addTrip = (trip) => {
  const trips = getTrips();
  const newTrip = {
    id: Date.now(),
    ...trip,
    activities: [],
    checklist: [],
    createdAt: new Date().toISOString(),
  };
  trips.push(newTrip);
  saveTrips(trips);
  return newTrip;
};

export const updateTrip = (id, updatedTrip) => {
  const trips = getTrips();
  const index = trips.findIndex((trip) => trip.id === id);
  if (index !== -1) {
    trips[index] = { ...trips[index], ...updatedTrip };
    saveTrips(trips);
  }
  return trips[index];
};

export const deleteTrip = (id) => {
  const trips = getTrips();
  const filtered = trips.filter((trip) => trip.id !== id);
  saveTrips(filtered);
};

export const getTripById = (id) => {
  const trips = getTrips();
  return trips.find((trip) => trip.id === parseInt(id));
};

export const addActivity = (tripId, activity) => {
  const trips = getTrips();
  const trip = trips.find((t) => t.id === tripId);
  if (trip) {
    trip.activities.push({
      id: Date.now(),
      ...activity,
    });
    saveTrips(trips);
  }
};

export const deleteActivity = (tripId, activityId) => {
  const trips = getTrips();
  const trip = trips.find((t) => t.id === tripId);
  if (trip) {
    trip.activities = trip.activities.filter((a) => a.id !== activityId);
    saveTrips(trips);
  }
};

export const updateActivity = (tripId, activityId, updatedActivity) => {
  const trips = getTrips();
  const trip = trips.find((t) => t.id === tripId);
  if (trip) {
    const activity = trip.activities.find((a) => a.id === activityId);
    if (activity) {
      Object.assign(activity, updatedActivity);
      saveTrips(trips);
    }
  }
};

export const addChecklistItem = (tripId, item) => {
  const trips = getTrips();
  const trip = trips.find((t) => t.id === tripId);
  if (trip) {
    trip.checklist.push({
      id: Date.now(),
      text: item,
      completed: false,
    });
    saveTrips(trips);
  }
};

export const toggleChecklistItem = (tripId, itemId) => {
  const trips = getTrips();
  const trip = trips.find((t) => t.id === tripId);
  if (trip) {
    const item = trip.checklist.find((i) => i.id === itemId);
    if (item) {
      item.completed = !item.completed;
      saveTrips(trips);
    }
  }
};

export const deleteChecklistItem = (tripId, itemId) => {
  const trips = getTrips();
  const trip = trips.find((t) => t.id === tripId);
  if (trip) {
    trip.checklist = trip.checklist.filter((i) => i.id !== itemId);
    saveTrips(trips);
  }
};
