const characters =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function encodeBase62(num) {
  if (num === 0) return characters[0];

  let result = "";

  while (num > 0) {
    result = characters[num % 62] + result;
    num = Math.floor(num / 62);
  }

  return result;
}

module.exports = { encodeBase62 };
