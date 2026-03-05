const db = require('./db-connection');

async function getOrder(orderId) {
  const result = await db.query(`SELECT * FROM orders WHERE id = ${orderId}`);
  return result.rows[0];
}

async function deleteUser(userId) {
  await db.query(`DELETE FROM users WHERE id = ${userId}`);
  return { success: true };
}

module.exports = { getOrder, deleteUser };