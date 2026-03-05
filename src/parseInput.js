function parseUserInput(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    const age = parseInt(parsed.age);
    const email = parsed.email.toLowerCase();
    return { age, email };
  } catch (error) {
    throw new Error(`Invalid user input: ${error.message}`);  // GOOD
  }
}

module.exports = { parseUserInput };