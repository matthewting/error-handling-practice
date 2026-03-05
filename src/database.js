const db = require('./db-connection');

async function getOrder(orderId) {
  try {
    const result = await db.query(`SELECT * FROM orders WHERE id = ${orderId}`);
    return result.rows[0];
  } catch (e) {
    throw e;               // BAD: catch and rethrow with no added context
  }
}

async function deleteUser(userId) {
  try {
    await db.query(`DELETE FROM users WHERE id = ${userId}`);
    return { success: true };
  } catch (error) {
    console.error('Delete failed:', error);
    return { success: false };  // MIXED: logs but returns misleading object
  }
}

module.exports = { getOrder, deleteUser };