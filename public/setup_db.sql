-- Drop tables if they exist
DROP TABLE IF EXISTS Owners;
DROP TABLE IF EXISTS Properties;
DROP TABLE IF EXISTS Units;
DROP TABLE IF EXISTS Banks;
DROP TABLE IF EXISTS Leases;
DROP TABLE IF EXISTS Tenants;

-- Owners
CREATE TABLE Owners(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    contact TEXT
);

-- Properties
CREATE TABLE Properties(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    owner_id INTEGER,
    FOREIGN KEY(owner_id) REFERENCES Owners(id)
);

-- Units
CREATE TABLE Units(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    property_id INTEGER,
    FOREIGN KEY(property_id) REFERENCES Properties(id)
);

-- Banks
CREATE TABLE Banks(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entity_type TEXT, -- 'Owner', 'Maintenance', 'Association'
    entity_id INTEGER,
    bank_name TEXT,
    account_name TEXT,
    ifsc_code TEXT,
    branch_address TEXT,
    account_type TEXT
);

-- Leases
CREATE TABLE Leases(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    unit_id INTEGER,
    rent REAL,
    maintenance REAL,
    start TEXT,
    end TEXT,
    percent_escalation REAL,
    tenure INTEGER,
    maintained_by_association INTEGER,
    rent_bank_id INTEGER,
    maintenance_bank_id INTEGER,
    security_deposit REAL,
    security_deposit_ref1 TEXT,
    security_deposit_ref2 TEXT,
    notice_period_months INTEGER,
    minimum_stay_months INTEGER,
    lease_unit_pics TEXT,
    comments TEXT,
    FOREIGN KEY(unit_id) REFERENCES Units(id),
    FOREIGN KEY(rent_bank_id) REFERENCES Banks(id),
    FOREIGN KEY(maintenance_bank_id) REFERENCES Banks(id)
);

-- Tenants
CREATE TABLE Tenants(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lease_id INTEGER,
    name TEXT,
    age INTEGER,
    permanent_address TEXT,
    father_name TEXT,
    husband_name TEXT,
    adhaar TEXT,
    pan TEXT,
    passport TEXT,
    emrgcycntnm1 TEXT,
    emrgcycntnmmob1 TEXT,
    emrgcycntnm2 TEXT,
    emrgcycntnmmob2 TEXT,
    emrgcycntnm3 TEXT,
    emrgcycntnmmob3 TEXT,
    FOREIGN KEY(lease_id) REFERENCES Leases(id)
);

-- Sample Owners
INSERT INTO Owners(name, contact) VALUES
('John Doe','1234567890'),
('Alice Smith','9876543210');

-- Sample Properties
INSERT INTO Properties(name, owner_id) VALUES
('Green Apartments',1),
('Sunrise Villas',2);

-- Sample Units
INSERT INTO Units(name, property_id) VALUES
('Unit 101',1),
('Unit 102',1),
('Villa A',2),
('Villa B',2);

-- Sample Banks
INSERT INTO Banks(entity_type, entity_id, bank_name, account_name, ifsc_code, branch_address, account_type) VALUES
('Owner',1,'Bank of America','John Doe Account','BOFAUS3N','New York, NY','Savings'),
('Owner',2,'Chase Bank','Alice Smith Account','CHASUS33','Los Angeles, CA','Savings'),
('Association',NULL,'Wells Fargo','Green Apartments Association','WFBIUS6S','New York, NY','Current');

-- Sample Leases
INSERT INTO Leases(unit_id, rent, maintenance, start, end, percent_escalation, tenure, maintained_by_association, rent_bank_id, maintenance_bank_id, security_deposit, security_deposit_ref1, security_deposit_ref2, notice_period_months, minimum_stay_months, lease_unit_pics, comments)
VALUES
(1, 1000, 50, '2025-01-01','2025-12-31',5,12,1,1,3,500,'RefA1','RefA2',2,6,'','First Lease'),
(2, 1200, 60, '2025-02-01','2026-01-31',4,12,1,1,3,600,'RefB1','RefB2',2,6,'','Second Lease');

-- Sample Tenants
INSERT INTO Tenants(lease_id, name, age, permanent_address, father_name, husband_name, adhaar, pan, passport, emrgcycntnm1, emrgcycntnmmob1)
VALUES
(1,'Rajesh Kumar',30,'123 Street, NY','Mr Kumar',NULL,'1234-5678-9012','ABCDE1234F','N1234567','Suresh', '9876543210'),
(2,'Priya Sharma',28,'456 Lane, LA','Mr Sharma',NULL,'2345-6789-0123','BCDEF2345G','P2345678','Anil', '8765432109');
