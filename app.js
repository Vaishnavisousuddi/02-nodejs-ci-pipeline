function add(a, b) {
  return a + b;
}

module.exports = { add };

if (require.main === module) {
  console.log("Hello, Jenkins Node.js Pipeline!");
  console.log("Sum:", add(2, 3));
}
