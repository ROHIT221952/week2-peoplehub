
const API_URL = 'https://dummyjson.com/users'

export const getEmployees = async (limit = 10, skip = 0) => {
  const response = await fetch(`${API_URL}?limit=${limit}&skip=${skip}`)

  if (!response.ok) {
    throw new Error('Failed to fetch employees')
  }

  const data = await response.json()

  return data
}



export const searchEmployees = async (query, limit = 10, skip = 0) => {
  const response = await fetch(
    `https://dummyjson.com/users/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`
  )

  if (!response.ok) {
    throw new Error('Failed to search employees')
  }

  const data = await response.json()

  return data
}

// Fetch Single Employee by ID
export const getEmployeeById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch employee details");
  }

  const data = await response.json();
  return data;
};


