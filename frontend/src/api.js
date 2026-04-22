const API_BASE_URL = 'http://127.0.0.1:8000/api';

export const fetchDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard/stats`);
  if (!response.ok) throw new Error('Failed to fetch dashboard stats');
  return response.json();
};

export const fetchTimetable = async () => {
  const response = await fetch(`${API_BASE_URL}/timetable`);
  if (!response.ok) throw new Error('Failed to fetch timetable');
  return response.json();
};

export const fetchCourses = async () => {
  const response = await fetch(`${API_BASE_URL}/courses`);
  if (!response.ok) throw new Error('Failed to fetch courses');
  return response.json();
};
