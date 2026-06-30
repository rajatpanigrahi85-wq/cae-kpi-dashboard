-- Optional: Seed data for development

-- Insert test users
INSERT INTO users (email, password_hash, name, role) VALUES
  ('manager@example.com', '$2a$10$YIjlrVyYvV7V7V7V7V7V7O5V7V7V7V7V7V7V7V7V7V7V7V7V7V7V7', 'Manager User', 'manager')
  ON CONFLICT (email) DO NOTHING;

INSERT INTO users (email, password_hash, name, role) VALUES
  ('dev1@example.com', '$2a$10$YIjlrVyYvV7V7V7V7V7V7O5V7V7V7V7V7V7V7V7V7V7V7V7V7V7V7', 'Developer 1', 'member'),
  ('dev2@example.com', '$2a$10$YIjlrVyYvV7V7V7V7V7V7O5V7V7V7V7V7V7V7V7V7V7V7V7V7V7V7', 'Developer 2', 'member'),
  ('dev3@example.com', '$2a$10$YIjlrVyYvV7V7V7V7V7V7O5V7V7V7V7V7V7V7V7V7V7V7V7V7V7V7', 'Developer 3', 'member')
  ON CONFLICT (email) DO NOTHING;
