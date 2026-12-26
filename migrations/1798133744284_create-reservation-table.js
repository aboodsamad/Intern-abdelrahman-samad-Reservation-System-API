import { password } from "pg/lib/defaults";

/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable("customer", {
    id: "id",
    name: { type: "text", notNull: true },
    email: { type: "text", notNull: true, unique: true },
    password: { type: "text", notNull: true },
    role: {
      type: "text",
      notNull: true,
      default: "user",
      check: "role IN ('admin', 'user')",
    },
    created_at: {
      type: "timestamptz",
      notNull: true,
      default: pgm.func("now()"),
    },
  });

  pgm.createTable("tables", {
    number: "id",
    capacity: { type: "integer", notNull: true },
  });

  pgm.createTable("reservations", {
    cutomer_id: {
      type: "integer",
      notNull: true,
      references: "customer",
      onDelete: "RESTRICT",
    },
    table_id: {
      type: "integer",
      notNull: true,
      references: "tables",
      onDelete: "RESTRICT",
    },

    party_size: { type: "integer", notNull: true },
    start_time: { type: "timestamp", notNull: true },
    end_time: { type: "timestamp", notNull: true },
    status: {
      type: "text",
      notNull: true,
      defautl: "confirmed",
      check: "status IN ('confirmed', 'canceled')",
    },
  });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  (pgm.dropTable("reservations"),
    pgm.dropTable("tables"),
    pgm.dropTable("customer"));
};
