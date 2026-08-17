export function lowercase(value) {
  const regex = /[a-z]+/;
  return regex.test(value);
}

export function uppercase(value) {
  const regex = /[A-Z]+/;
  return regex.test(value);
}

export function maxLength(value) {
  const regex = /.{8,}/;
  return regex.test(value);
}

export function oneNumber(value) {
  const regex = /[0-9]+/;
  return regex.test(value);
}

export function regExpression(value) {
  const regex = /^A-Za-z0-9/;
  return regex.test(value);
}
