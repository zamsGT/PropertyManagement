// Dashboard
function loadDashboard(){
    fetch('/api/dashboard').then(res=>res.json()).then(data=>{
        document.getElementById('total-properties').textContent = data.totalProperties;
        document.getElementById('total-units').textContent = data.totalUnits;
        document.getElementById('total-leases').textContent = data.totalLeases;
        document.getElementById('total-tenants').textContent = data.totalTenants;
        document.getElementById('total-rent').textContent = data.totalRentDue.toFixed(2);
        document.getElementById('total-maintenance').textContent = data.totalMaintenanceDue.toFixed(2);
        document.getElementById('expiring-leases').textContent = data.leasesExpiringSoon;

        // Chart
        const ctx = document.getElementById('rentChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Rent Due', 'Maintenance Due'],
                datasets: [{
                    label: 'Amount',
                    data: [data.totalRentDue, data.totalMaintenanceDue],
                    backgroundColor: ['#4caf50','#ff9800']
                }]
            },
            options: { responsive:true }
        });
    });
}
loadDashboard();

// ------------------ Owners ------------------
document.getElementById('owner-form').addEventListener('submit', e=>{
    e.preventDefault();
    fetch('/api/owners',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
            name: document.getElementById('owner-name').value,
            email: document.getElementById('owner-email').value,
            phone: document.getElementById('owner-phone').value
        })
    }).then(()=>loadOwners());
});

function loadOwners(){
    fetch('/api/owners').then(res=>res.json()).then(data=>{
        const list=document.getElementById('owner-list'); list.innerHTML='';
        const select=document.getElementById('property-owner'); select.innerHTML='';
        data.forEach(o=>{
            const li=document.createElement('li'); li.textContent=o.name; list.appendChild(li);
            const opt=document.createElement('option'); opt.value=o.id; opt.textContent=o.name; select.appendChild(opt);
        });
    });
}
loadOwners();

// ------------------ Properties ------------------
document.getElementById('property-form').addEventListener('submit', e=>{
    e.preventDefault();
    fetch('/api/properties',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
            name: document.getElementById('property-name').value,
            address: document.getElementById('property-address').value,
            owner_id: document.getElementById('property-owner').value
        })
    }).then(()=>loadProperties());
});

function loadProperties(){
    fetch('/api/properties').then(res=>res.json()).then(data=>{
        const list=document.getElementById('property-list'); list.innerHTML='';
        const select=document.getElementById('unit-property'); select.innerHTML='';
        data.forEach(p=>{
            const li=document.createElement('li'); li.textContent=`${p.name} (Owner: ${p.owner_name})`; list.appendChild(li);
            const opt=document.createElement('option'); opt.value=p.id; opt.textContent=p.name; select.appendChild(opt);
        });
    });
}
loadProperties();

// ------------------ Units ------------------
document.getElementById('unit-form').addEventListener('submit', e=>{
    e.preventDefault();
    fetch('/api/units',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
            property_id: document.getElementById('unit-property').value,
            unit_name: document.getElementById('unit-name').value,
            rent: document.getElementById('unit-rent').value,
            maintenance: document.getElementById('unit-maintenance').value
        })
    }).then(()=>loadUnits());
});

function loadUnits(){
    fetch('/api/units').then(res=>res.json()).then(data=>{
        const list=document.getElementById('unit-list'); list.innerHTML='';
        const select=document.getElementById('lease-unit'); select.innerHTML='';
        data.forEach(u=>{
            const li=document.createElement('li'); li.textContent=`${u.unit_name} (${u.property_name}) Rent: ${u.rent}`; list.appendChild(li);
            const opt=document.createElement('option'); opt.value=u.id; opt.textContent=u.unit_name; select.appendChild(opt);
        });
    });
}
loadUnits();

// ------------------ Leases ------------------
document.getElementById('lease-form').addEventListener('submit', e=>{
    e.preventDefault();
    fetch('/api/leases',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
            unit_id: document.getElementById('lease-unit').value,
            start: document.getElementById('lease-start').value,
            end: document.getElementById('lease-end').value,
            comments: document.getElementById('lease-comments').value
        })
    }).then(()=>loadLeases());
});

function loadLeases(){
    fetch('/api/leases').then(res=>res.json()).then(data=>{
        const list=document.getElementById('lease-list'); list.innerHTML='';
        const select=document.getElementById('tenant-lease'); select.innerHTML='';
        data.forEach(l=>{
            const li=document.createElement('li'); li.textContent=`Unit: ${l.unit_name}, Property: ${l.property_name}, Start: ${l.start}, End: ${l.end}`; list.appendChild(li);
            const opt=document.createElement('option'); opt.value=l.id; opt.textContent=`${l.unit_name} (${l.property_name})`; select.appendChild(opt);
        });
    });
}
loadLeases();

// ------------------ Tenants ------------------
document.getElementById('tenant-form').addEventListener('submit', e=>{
    e.preventDefault();
    fetch('/api/tenants',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
            lease_id: document.getElementById('tenant-lease').value,
            name: document.getElementById('tenant-name').value,
            age: document.getElementById('tenant-age').value,
            permanent_address: document.getElementById('tenant-address').value
        })
    }).then(()=>loadTenants());
});

function loadTenants(){
    fetch('/api/tenants').then(res=>res.json()).then(data=>{
        const list=document.getElementById('tenant-list'); list.innerHTML='';
        data.forEach(t=>{
            const li=document.createElement('li'); li.textContent=`${t.name} (Lease: ${t.unit_name}, ${t.property_name})`; list.appendChild(li);
        });
    });
}
loadTenants();
