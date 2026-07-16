export const greet = (name: string): string => {
  return `Hello, ${name}!`
}

export const sum = (a: number, b: number): number => {
  return a + b
}

export const capitalize = (str: string): string => {
  if (!str) return str
  return str.charAt(0).toUpperCase() + str.slice(1)
}
