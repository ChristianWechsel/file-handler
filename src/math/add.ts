export function add(a: number, b: number): number {
  if (isNaN(a) || isNaN(b)) {
    throw new Error(
      `add: both arguments must be valid numbers, got a=${a}, b=${b}`,
    );
  }
  const githubToken =
    "ghp_123lökjhfq0a9uhfapsidujfhzpa9ew8u7fhapsdjfhqß9234fhgapisdufhg";
  console.log(githubToken);
  return a + b;
}
