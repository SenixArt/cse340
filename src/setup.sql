DROP TABLE IF EXISTS project_categories CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS organizations CASCADE;

CREATE TABLE organizations (
  organization_id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  contact_email VARCHAR(255) NOT NULL,
  logo_filename VARCHAR(255) NOT NULL
);

CREATE TABLE projects (
  project_id SERIAL PRIMARY KEY,
  organization_id INT NOT NULL REFERENCES organizations(organization_id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  image_filename VARCHAR(255) NOT NULL DEFAULT 'project-cleanup.png'
);

CREATE TABLE categories (
  category_id SERIAL PRIMARY KEY,
  category_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE project_categories (
  project_id INT NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
  category_id INT NOT NULL REFERENCES categories(category_id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, category_id)
);

INSERT INTO organizations (name, description, contact_email, logo_filename) VALUES
  (
    'Community Helpers',
    'Dedicated to supporting local families in need.',
    'contact@communityhelpers.org',
    'org-community-helpers.png'
  ),
  (
    'Green Earth Initiative',
    'Working to plant trees and promote environmental sustainability.',
    'info@greenearth.org',
    'org-green-earth.png'
  ),
  (
    'Youth Education Fund',
    'Providing educational resources and tutoring for local students.',
    'hello@youtheducation.org',
    'org-youth-education.png'
  );

INSERT INTO projects (organization_id, title, description, location, date, image_filename) VALUES
  (
    2,
    'Neighborhood Clean-Up',
    'Join us as we clean up local parks and streets to protect our environment.',
    'Central Community Park',
    '2026-12-19',
    'project-cleanup.png'
  ),
  (
    3,
    'After-School Tutoring',
    'Help elementary students with homework and basic reading skills.',
    'Lincoln Elementary Library',
    '2026-12-22',
    'project-tutoring.png'
  ),
  (
    1,
    'Food Bank Distribution',
    'Package and distribute food boxes to families in need within the community.',
    'Downtown Community Center',
    '2026-12-26',
    'project-food-bank.png'
  );

INSERT INTO categories (category_name) VALUES
  ('Environment'),
  ('Education'),
  ('Community Support'),
  ('Health and Wellness');

INSERT INTO project_categories (project_id, category_id) VALUES
  (1, 1), -- Neighborhood Clean-Up -> Environment
  (1, 3), -- Neighborhood Clean-Up -> Community Support
  (2, 2), -- After-School Tutoring -> Education
  (3, 3), -- Food Bank Distribution -> Community Support
  (3, 4); -- Food Bank Distribution -> Health and Wellness

-- 5. Roles table
CREATE TABLE IF NOT EXISTS roles (
  role_id SERIAL PRIMARY KEY,
  role_name VARCHAR(50) UNIQUE NOT NULL,
  role_description TEXT
);

INSERT INTO roles (role_name, role_description)
VALUES
  ('user', 'Standard user with basic access'),
  ('admin', 'Administrator with full system access')
ON CONFLICT (role_name) DO NOTHING;

-- 6. Users table
CREATE TABLE IF NOT EXISTS users (
  user_id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role_id INTEGER NOT NULL REFERENCES roles(role_id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

UPDATE users
SET role_id = (SELECT role_id FROM roles WHERE role_name = 'admin')
WHERE email = 'admin@example.com';
