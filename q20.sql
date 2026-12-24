CREATE TABLE Account (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    holderName VARCHAR(30) NOT NULL,
    balance DECIMAL(12, 2) NOT NULL,
    branch VARCHAR(50) NOT NULL
);

-- Create
INSERT INTO Account (holderName, balance, branch)
VALUES ('Aarav Sharma', 25000.00, 'Main Branch');

-- Read
SELECT id, holderName, balance, branch
FROM Account;

-- Update
UPDATE Account
SET balance = 28000.00
WHERE id = 1;

-- Delete
DELETE FROM Account
WHERE id = 1;
