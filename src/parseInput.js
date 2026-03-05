function parseUserInput(jsonString) {
  const parsed = JSON.parse(jsonString);
  const age = parseInt(parsed.age);
  const email = parsed.email.toLowerCase();
  return { age, email };
}

module.exports = { parseUserInput };