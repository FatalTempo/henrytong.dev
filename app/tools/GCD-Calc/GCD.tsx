const MAX_INT32 = 2147483647;
const BIG_ZERO = BigInt(0);
const BIG_ONE = BigInt(1);
const BIG_TWO = BigInt(2);
const SMALL_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37].map(BigInt);
const MILLER_RABIN_BASES = [2, 325, 9375, 28178, 450775, 9780504, 1795265022].map(BigInt);

function gcdBigInt(a: bigint, b: bigint): bigint {
  while (b !== BIG_ZERO) {
    [a, b] = [b, a % b];
  }
  return a;
}

function modPow(base: bigint, exponent: bigint, modulus: bigint): bigint {
  let result = BIG_ONE;
  base %= modulus;

  while (exponent > BIG_ZERO) {
    if (exponent % BIG_TWO === BIG_ONE) result = (result * base) % modulus;
    base = (base * base) % modulus;
    exponent /= BIG_TWO;
  }

  return result;
}

function isPrime(n: bigint): boolean {
  if (n < BIG_TWO) return false;

  for (const prime of SMALL_PRIMES) {
    if (n === prime) return true;
    if (n % prime === BIG_ZERO) return false;
  }

  let oddPart = n - BIG_ONE;
  let powersOfTwo = 0;
  while (oddPart % BIG_TWO === BIG_ZERO) {
    oddPart /= BIG_TWO;
    powersOfTwo++;
  }

  // This base set makes Miller-Rabin deterministic for integers below 2^64.
  for (const base of MILLER_RABIN_BASES) {
    if (base % n === BIG_ZERO) continue;

    let witness = modPow(base, oddPart, n);
    if (witness === BIG_ONE || witness === n - BIG_ONE) continue;

    let probablyPrime = false;
    for (let i = 1; i < powersOfTwo; i++) {
      witness = (witness * witness) % n;
      if (witness === n - BIG_ONE) {
        probablyPrime = true;
        break;
      }
    }

    if (!probablyPrime) return false;
  }

  return true;
}

function pollardRho(n: bigint): bigint {
  for (let constant = BIG_ONE; ; constant++) {
    let x = BIG_TWO + constant;
    let y = x;
    let divisor = BIG_ONE;
    let iterations = 0;

    while (divisor === BIG_ONE && iterations < 100000) {
      x = (x * x + constant) % n;
      y = (y * y + constant) % n;
      y = (y * y + constant) % n;
      divisor = gcdBigInt(x > y ? x - y : y - x, n);
      iterations++;
    }

    if (divisor !== BIG_ONE && divisor !== n) return divisor;
  }
}

function collectPrimeFactors(n: bigint, factors: bigint[]): void {
  if (n === BIG_ONE) return;
  if (isPrime(n)) {
    factors.push(n);
    return;
  }

  for (const prime of SMALL_PRIMES) {
    if (n % prime === BIG_ZERO) {
      collectPrimeFactors(prime, factors);
      collectPrimeFactors(n / prime, factors);
      return;
    }
  }

  const divisor = pollardRho(n);
  collectPrimeFactors(divisor, factors);
  collectPrimeFactors(n / divisor, factors);
}

export function factorsOf(value: number): number[] {
  if (!Number.isSafeInteger(value) || value < 1) return [];

  const primeFactors: bigint[] = [];
  collectPrimeFactors(BigInt(value), primeFactors);
  primeFactors.sort((a, b) => a < b ? -1 : a > b ? 1 : 0);

  const divisors = [BIG_ONE];
  for (let i = 0; i < primeFactors.length;) {
    const prime = primeFactors[i];
    let exponent = 0;
    while (primeFactors[i] === prime) {
      exponent++;
      i++;
    }

    const existingDivisors = [...divisors];
    let multiplier = BIG_ONE;
    for (let power = 1; power <= exponent; power++) {
      multiplier *= prime;
      for (const divisor of existingDivisors) {
        divisors.push(divisor * multiplier);
      }
    }
  }

  return divisors.sort((a, b) => a < b ? -1 : a > b ? 1 : 0).map(Number);
}

export function gcfFromString(str: string): number {
  const matches = str.matchAll(/\d+/g);
  const first = matches.next();
  if (first.done) return 0;

  let result = +first.value[0];
  if (result === 1) return 1;

  // Phase 1: Optimistic 32-bit Stein's Binary GCD
  if (result <= MAX_INT32) {
    for (const match of matches) {
      let b = +match[0];
      if (b > MAX_INT32) {
        // Handle this 53-bit number immediately, then switch to Phase 2
        while (b !== 0) {
          const temp = b;
          b = result % b;
          result = temp;
        }
        if (result === 1) return 1;
        break;
      }

      if (b === 0 || b === result) continue;
      if (result === 0) {
        result = b;
        continue;
      }

      const shift = Math.clz32(result & -result) > Math.clz32(b & -b)
        ? 31 - Math.clz32(result & -result)
        : 31 - Math.clz32(b & -b);

      result >>>= 31 - Math.clz32(result & -result);

      do {
        b >>>= 31 - Math.clz32(b & -b);
        if (result > b) {
          const temp = result;
          result = b;
          b = temp;
        }
        b -= result;
      } while (b !== 0);

      result <<= shift;
      if (result === 1) return 1;
    }
  }

  // Phase 2: 53-bit Euclidean Fallback (continues consuming the same iterator)
  for (const match of matches) {
    let b = +match[0];
    if (b === 0 || b === result) continue;
    while (b !== 0) {
      const temp = b;
      b = result % b;
      result = temp;
    }
    if (result === 1) return 1;
  }

  return result;
}
