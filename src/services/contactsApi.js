const BASE_URL = "http://localhost:3001/contacts";
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  if (response.status === 204) return null;
  return response.json();
}
export async function getContacts() {
  return request(BASE_URL);
}
export async function createContact(contact) {
  return request(BASE_URL, {
    method: "POST",
    body: JSON.stringify(contact),
  });
}
export async function updateContact(id, updatedData) {
  return request(`${BASE_URL}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updatedData),
  });
}
export async function deleteContact(id) {
  return request(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
}
