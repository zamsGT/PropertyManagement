const express = require('express');
const app = express();
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.db');
const path = require('path');

app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));

// ------------------ API Routes ------------------

// Get Owners
app.get('/api/owners', (req,res)=>{
    db.all(`SELECT * FROM Owners`, (err,rows)=>res.json(rows));
});

// Add Owner
app.post('/api/owners', (req,res)=>{
    const {name, email, phone} = req.body;
    db.run(`INSERT INTO Owners(name,email,phone) VALUES(?,?,?)`, [name,email,phone], ()=>res.sendStatus(200));
});

// Get Properties
app.get('/api/properties', (req,res)=>{
    db.all(`SELECT p.*, o.name as owner_name FROM Properties p LEFT JOIN Owners o ON p.owner_id=o.id`, (err,rows)=>res.json(rows));
});

// Add Property
app.post('/api/properties', (req,res)=>{
    const {name,address,owner_id} = req.body;
    db.run(`INSERT INTO Properties(name,address,owner_id) VALUES(?,?,?)`, [name,address,owner_id], ()=>res.sendStatus(200));
});

// Get Units
app.get('/api/units', (req,res)=>{
    db.all(`SELECT u.*, p.name as property_name FROM Units u LEFT JOIN Properties p ON u.property_id=p.id`, (err,rows)=>res.json(rows));
});

// Add Unit
app.post('/api/units', (req,res)=>{
    const {property_id,unit_name,rent,maintenance} = req.body;
    db.run(`INSERT INTO Units(property_id,unit_name,rent,maintenance) VALUES(?,?,?,?)`, [property_id,unit_name,rent,maintenance], ()=>res.sendStatus(200));
});

// Get Banks
app.get('/api/banks', (req,res)=>{
    db.all(`SELECT * FROM Banks`, (err,rows)=>res.json(rows));
});

// Add Bank
app.post('/api/banks', (req,res)=>{
    const {owner_id,name,account,ifsc,branch,type} = req.body;
    db.run(`INSERT INTO Banks(owner_id,name,account,ifsc,branch,type) VALUES(?,?,?,?,?,?)`, [owner_id,name,account,ifsc,branch,type], ()=>res.sendStatus(200));
});

// Get Leases
app.get('/api/leases', (req,res)=>{
    db.all(`SELECT l.*, u.unit_name, p.name as property_name 
            FROM Leases l 
            LEFT JOIN Units u ON l.unit_id=u.id 
            LEFT JOIN Properties p ON u.property_id=p.id`, (err,rows)=>res.json(rows));
});

// Add Lease
app.post('/api/leases', (req,res)=>{
    const {unit_id,start,end,percent_escalation,tenure,maintained_by_association,rent_bank_id,maintenance_bank_id,security_deposit,security_deposit_ref1,security_deposit_ref2,notice_period_months,minimum_stay_months,comments} = req.body;
    db.run(`INSERT INTO Leases(unit_id,start,end,percent_escalation,tenure,maintained_by_association,rent_bank_id,maintenance_bank_id,security_deposit,security_deposit_ref1,security_deposit_ref2,notice_period_months,minimum_stay_months,comments)
            VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
            [unit_id,start,end,percent_escalation,tenure,maintained_by_association,rent_bank_id,maintenance_bank_id,security_deposit,security_deposit_ref1,security_deposit_ref2,notice_period_months,minimum_stay_months,comments],
            ()=>res.sendStatus(200));
});

// Get Tenants
app.get('/api/tenants', (req,res)=>{
    db.all(`SELECT t.*, l.unit_id, u.unit_name, p.name as property_name, l.start, l.end 
            FROM Tenants t 
            LEFT JOIN Leases l ON t.lease_id=l.id
            LEFT JOIN Units u ON l.unit_id=u.id
            LEFT JOIN Properties p ON u.property_id=p.id`, (err,rows)=>res.json(rows));
});

// Add Tenant
app.post('/api/tenants', (req,res)=>{
    const {lease_id,name,age,permanent_address,father_name,husband_name,adhaar,pan,passport,emrgcycntnm1,emrgcycntnmmob1,emrgcycntnm2,emrgcycntnmmob2,emrgcycntnm3,emrgcycntnmmob3} = req.body;
    db.run(`INSERT INTO Tenants(lease_id,name,age,permanent_address,father_name,husband_name,adhaar,pan,passport,emrgcycntnm1,emrgcycntnmmob1,emrgcycntnm2,emrgcycntnmmob2,emrgcycntnm3,emrgcycntnmmob3)
            VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
            [lease_id,name,age,permanent_address,father_name,husband_name,adhaar,pan,passport,emrgcycntnm1,emrgcycntnmmob1,emrgcycntnm2,emrgcycntnmmob2,emrgcycntnm3,emrgcycntnmmob3],
            ()=>res.sendStatus(200));
});

// ---------------- Dashboard API -----------------
app.get('/api/dashboard', (req,res)=>{
    const now = new Date();
    const next30 = new Date();
    next30.setDate(now.getDate() + 30);

    db.serialize(()=>{
        let dashboard = {};
        db.get(`SELECT COUNT(*) AS count FROM Properties`, (err,row)=>{
            dashboard.totalProperties = row.count;
            db.get(`SELECT COUNT(*) AS count FROM Units`, (err,row)=>{
                dashboard.totalUnits = row.count;
                db.get(`SELECT COUNT(*) AS count FROM Leases`, (err,row)=>{
                    dashboard.totalLeases = row.count;
                    db.get(`SELECT COUNT(*) AS count FROM Tenants`, (err,row)=>{
                        dashboard.totalTenants = row.count;
                        db.get(`SELECT SUM(rent) AS totalRent FROM Leases`, (err,row)=>{
                            dashboard.totalRentDue = row.totalRent || 0;
                            db.get(`SELECT SUM(maintenance) AS totalMaintenance FROM Leases`, (err,row)=>{
                                dashboard.totalMaintenanceDue = row.totalMaintenance || 0;
                                db.get(`SELECT COUNT(*) AS expiring FROM Leases WHERE DATE(end) <= DATE('now','+30 day')`, (err,row)=>{
                                    dashboard.leasesExpiringSoon = row.expiring;
                                    res.json(dashboard);
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});

// Start server
app.listen(3000, ()=>console.log("Server running at http://localhost:3000"));
