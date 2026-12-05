import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";

export interface CheckoutDetails {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface ProductRecord {
  id: string;
  name: string;
  price: string;
  description: string;
}

function resolveDataPath(relativePath: string): string {
  const projectRoot = resolve(__dirname, "..");
  const filePath = isAbsolute(relativePath)
    ? resolve(relativePath)
    : resolve(projectRoot, relativePath);
  const fromRoot = relative(projectRoot, filePath);

  if (fromRoot === ".." || fromRoot.startsWith(`..${sep}`)) {
    throw new Error(`Data path must stay inside the project: ${relativePath}`);
  }

  return filePath;
}

export function loadJson<T>(relativePath: string): T {
  const filePath = resolveDataPath(relativePath);
  return JSON.parse(readFileSync(filePath, "utf8")) as T;
}

function parseCsvRow(row: string): string[] {
  const fields: string[] = [];
  let value = "";
  let quoted = false;

  for (let index = 0; index < row.length; index += 1) {
    const character = row[index];

    if (character === '"') {
      if (quoted && row[index + 1] === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      fields.push(value);
      value = "";
    } else {
      value += character;
    }
  }

  if (quoted) {
    throw new Error("Unclosed quoted field in CSV data.");
  }

  fields.push(value);
  return fields;
}

export function loadCsv<T extends object>(relativePath: string): T[] {
  const filePath = resolveDataPath(relativePath);
  const lines = readFileSync(filePath, "utf8")
    .split(/\r?\n/)
    .filter((line) => line.length > 0);
  const header = lines.shift();

  if (!header) {
    return [];
  }

  const columns = parseCsvRow(header);
  return lines.map((line, rowIndex) => {
    const values = parseCsvRow(line);

    if (values.length !== columns.length) {
      throw new Error(
        `CSV row ${rowIndex + 2} has ${values.length} fields; expected ${columns.length}.`,
      );
    }

    return Object.fromEntries(
      columns.map((column, index) => [column, values[index]]),
    ) as T;
  });
}

export function getProductByName(
  products: ProductRecord[],
  name: string,
): ProductRecord {
  const product = products.find((candidate) => candidate.name === name);

  if (!product) {
    throw new Error(`Product not found in test data: ${name}`);
  }

  return product;
}

export function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function createRuntimeId(prefix = "run"): string {
  return `${prefix}-${randomUUID()}`;
}
