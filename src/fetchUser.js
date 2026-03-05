async function fetchUser(id) {
  try {
    if (!id) throw new Error('User ID is required');
    const res = await fetch(`/api/users/${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch user: ${res.status}`);
    }
    const data = await res.json();
    return data;
  } catch (error) {
    throw new Error(`fetchUser failed: ${error.message}`);  // GOOD
  }
}

module.exports = { fetchUser };