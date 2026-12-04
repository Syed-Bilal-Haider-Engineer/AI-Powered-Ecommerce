import { pool } from '../db/database.js';
import bcrypt from 'bcrypt';
import { COPILOT_SCHEMA_SQL } from '../copilot/copilot.schema.js';

const runMigration = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin123!';
    const adminName = process.env.ADMIN_NAME ?? 'Admin';
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    await pool.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
          CREATE TYPE user_role AS ENUM ('admin', 'user');
        END IF;
      END
      $$;

      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'order_status') THEN
          CREATE TYPE order_status AS ENUM (
            'pending',
            'paid',
            'cancelled',
            'shipped',
            'delivered'
          );
        END IF;
      END
      $$;

      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role user_role NOT NULL DEFAULT 'user',
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
        stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
        image_url TEXT,
        image_public_id TEXT,
        search_product tsvector,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        total_amount DECIMAL(10,2) NOT NULL CHECK (total_amount >= 0),
        status order_status NOT NULL DEFAULT 'pending',
        payment_intent_id TEXT UNIQUE,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS order_items (
        id SERIAL PRIMARY KEY,
        order_id INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
        product_id INT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
        quantity INT NOT NULL CHECK (quantity > 0),
        price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
      CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
      CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
      CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
      CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);
      CREATE INDEX IF NOT EXISTS idx_products_search ON products USING GIN(search_product);

      CREATE OR REPLACE FUNCTION products_search_trigger() RETURNS trigger AS $$
      BEGIN
        NEW.search_product :=
          to_tsvector(
            'english',
            COALESCE(NEW.name, '') || ' ' || COALESCE(NEW.description, '')
          );
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;

      DROP TRIGGER IF EXISTS products_search_update ON products;
      CREATE TRIGGER products_search_update
      BEFORE INSERT OR UPDATE ON products
      FOR EACH ROW
      EXECUTE FUNCTION products_search_trigger();

      CREATE OR REPLACE FUNCTION update_updated_at_column()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.updated_at = NOW();
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;

      DROP TRIGGER IF EXISTS trigger_users_updated_at ON users;
      CREATE TRIGGER trigger_users_updated_at
      BEFORE UPDATE ON users
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();

      DROP TRIGGER IF EXISTS trigger_products_updated_at ON products;
      CREATE TRIGGER trigger_products_updated_at
      BEFORE UPDATE ON products
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();

      DROP TRIGGER IF EXISTS trigger_orders_updated_at ON orders;
      CREATE TRIGGER trigger_orders_updated_at
      BEFORE UPDATE ON orders
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();

      UPDATE products
      SET search_product = to_tsvector('english', COALESCE(name, '') || ' ' || COALESCE(description, ''))
      WHERE search_product IS NULL;
    `);

    await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, 'admin')
       ON CONFLICT (email) DO NOTHING`,
      [adminName, adminEmail, hashedPassword],
    );

    await pool.query(`
      INSERT INTO products (name, description, price, stock, image_url)
      SELECT * FROM (VALUES
        ('Oak Lounge Chair', 'Minimal oak lounge chair with a soft neutral cushion.', 249.00, 12, 'https://images.unsplash.com/photo-1517705008128-361805f42e86'),
        ('Ceramic Table Lamp', 'Warm handmade ceramic lamp for modern interiors.', 89.00, 20, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c'),
        ('Walnut Coffee Table', 'Low walnut coffee table with rounded edges.', 319.00, 8, 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc'),
        ('Woven Storage Basket', 'Natural woven basket for blankets, toys, or everyday storage.', 45.00, 30, 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace')
      ) AS seed(name, description, price, stock, image_url)
      WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);
    `);

    await pool.query(COPILOT_SCHEMA_SQL);

    console.log('Migration completed safely');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed', error);
    process.exit(1);
  }
};

runMigration();
