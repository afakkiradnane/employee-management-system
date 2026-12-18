CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(80) NOT NULL,
    last_name VARCHAR(80) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    department VARCHAR(100) NOT NULL,
    position VARCHAR(120) NOT NULL,
    salary NUMERIC(12, 2) CHECK (salary IS NULL OR salary >= 0),
    hire_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO employees (first_name, last_name, email, department, position, salary, hire_date)
VALUES
    ('Sara', 'Alaoui', 'sara.alaoui@example.com', 'Engineering', 'Software Engineer', 12500, '2023-04-17'),
    ('Youssef', 'Bennani', 'youssef.bennani@example.com', 'IT', 'System Administrator', 11000, '2022-09-05'),
    ('Meryem', 'Idrissi', 'meryem.idrissi@example.com', 'Human Resources', 'HR Manager', 13500, '2021-02-15'),
    ('Omar', 'Tazi', 'omar.tazi@example.com', 'Finance', 'Financial Analyst', 9800, '2024-01-08'),
    ('Salma', 'Fassi', 'salma.fassi@example.com', 'Engineering', 'QA Engineer', 11500, '2023-11-20')
ON CONFLICT (email) DO NOTHING;
