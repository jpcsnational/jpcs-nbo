// Reads and checks the files in src/content.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';

export type Entry<Data> = Data & {
  /** The file name, used in the page's address. */
  slug: string;
  /** The Markdown text under the fields. Empty for .yaml files. */
  body: string;
};

/** Splits a file into its fields and its text. A .yaml file is all fields. */
export function parseEntry<Schema extends z.ZodType>(
  schema: Schema,
  fileName: string,
  text: string,
): Entry<z.infer<Schema>> {
  const [, fields, body] = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/) ?? [
    '',
    text,
    '',
  ];
  const result = schema.safeParse(parse(fields));
  if (!result.success) throw new Error(`${fileName}\n${z.prettifyError(result.error)}`);
  return { ...(result.data as object), slug: path.parse(fileName).name, body } as Entry<
    z.infer<Schema>
  >;
}

export function readFolder<Schema extends z.ZodType>(schema: Schema, folder: string) {
  const directory = path.join(process.cwd(), 'src/content', folder);
  return readdirSync(directory).map((fileName) =>
    parseEntry(schema, fileName, readFileSync(path.join(directory, fileName), 'utf8')),
  );
}
