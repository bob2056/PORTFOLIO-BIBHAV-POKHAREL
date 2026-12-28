import { pool } from "./database";

export interface Row {
  _id?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// The queries shared by every model. Only the listed columns are ever read from
// input, so unknown request fields are ignored and names are never user supplied.
export const table = <T extends Row>(
  name: string,
  columns: readonly (keyof T & string)[],
  { lowercase = [], hidden = [] }: { lowercase?: string[]; hidden?: string[] } = {},
) => {
  const selected = ["id", "createdAt", "updatedAt", ...columns]
    .filter((column) => !hidden.includes(column))
    .map((column) => (column === "id" ? `"id" AS "_id"` : `"${column}"`))
    .join(", ");

  const entries = (data: object): [string, unknown][] =>
    Object.entries(data)
      .filter(([key, value]) => value !== undefined && (columns as readonly string[]).includes(key))
      .map(([key, value]) => {
        if (typeof value !== "string") return [key, value];
        const text = value.trim();
        return [key, lowercase.includes(key) ? text.toLowerCase() : text];
      });

  const find = async (
    where: Partial<T> = {},
    { orderBy, search }: { orderBy?: string; search?: { sql: string; value: string } } = {},
  ): Promise<T[]> => {
    const filters = entries(where);
    const conditions = filters.map(([key], i) => `"${key}" = $${i + 1}`);
    const values = filters.map(([, value]) => value);
    if (search) {
      values.push(search.value);
      conditions.push(search.sql.replace("?", `$${values.length}`));
    }
    const result = await pool.query(
      `SELECT ${selected} FROM ${name}` +
        (conditions.length ? ` WHERE ${conditions.join(" AND ")}` : "") +
        (orderBy ? ` ORDER BY ${orderBy}` : ""),
      values,
    );
    return result.rows as T[];
  };

  return {
    find,
    findOne: async (where: Partial<T> = {}): Promise<T | null> =>
      (await find(where))[0] ?? null,
    findById: async (id: string): Promise<T | null> => {
      const result = await pool.query(`SELECT ${selected} FROM ${name} WHERE "id" = $1`, [id]);
      return (result.rows[0] as T | undefined) ?? null;
    },
    create: async (data: object): Promise<T> => {
      const fields = entries(data);
      const names = fields.map(([key]) => `"${key}"`).join(", ");
      const marks = fields.map((_, i) => `$${i + 1}`).join(", ");
      const result = await pool.query(
        `INSERT INTO ${name} ${fields.length ? `(${names}) VALUES (${marks})` : "DEFAULT VALUES"} RETURNING ${selected}`,
        fields.map(([, value]) => value),
      );
      return result.rows[0] as T;
    },
    update: async (id: string, data: object): Promise<T | null> => {
      const fields = entries(data);
      const changes = [...fields.map(([key], i) => `"${key}" = $${i + 2}`), `"updatedAt" = now()`];
      const result = await pool.query(
        `UPDATE ${name} SET ${changes.join(", ")} WHERE "id" = $1 RETURNING ${selected}`,
        [id, ...fields.map(([, value]) => value)],
      );
      return (result.rows[0] as T | undefined) ?? null;
    },
    remove: async (id: string): Promise<boolean> => {
      const result = await pool.query(`DELETE FROM ${name} WHERE "id" = $1`, [id]);
      return result.rowCount === 1;
    },
    count: async (): Promise<number> => {
      const result = await pool.query(`SELECT count(*)::int AS total FROM ${name}`);
      return result.rows[0].total as number;
    },
  };
};
