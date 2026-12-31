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
    id: "id",
    number: {
      type: "integer",
      notNull: true,
      unique: true,
      check: "number > 0",
    },
    capacity: { type: "integer", notNull: true },
  });

  pgm.createTable("reservations", {
    id: { type: "id" },
    customer_id: {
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
    start_time: { type: "timestamptz", notNull: true },
    end_time: { type: "timestamptz", notNull: true },
    status: {
      type: "text",
      notNull: true,
      default: "confirmed",
      check: "status IN ('confirmed', 'canceled')",
    },
  });

  pgm.createTable("revoked_token", {
    jti: { type: "text", primaryKey: true },
    expire_at: { type: "timestamptz", notNull: true },
  });

  pgm.addConstraint("tables", "capacity_positive", {
    check: "capacity > 0",
  });
  pgm.addConstraint("reservations", "party_size_positive", {
    check: "party_size > 0",
  });
  pgm.addConstraint("reservations", "end_after_start", {
    check: "end_time > start_time",
  });
  pgm.createExtension("btree_gist", { ifNotExists: true });
  pgm.addConstraint("reservations", "time_overlap", {
    exclude: `USING gist (
      table_id WITH =,
      tstzrange(start_time, end_time) WITH &&
    ) WHERE (status = 'confirmed')`,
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
    pgm.dropTable("customer"),
    pgm.dropTable("revoked_token"));
};
