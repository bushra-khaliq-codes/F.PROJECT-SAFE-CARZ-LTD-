

let insurancePlans = [
    { 
        company: 'Zurich', 
        vehicle: 'Four Wheeler', 
        name: 'BASIC PLAN', 
        price: '20,500/yr', 
        coverage: ['Third Party Coverage',
             'Basic Protection',
              'Emergency Medical Cover']
    }, 
    { 
        company: 'Zurich', 
        vehicle: 'Two Wheeler', 
        name: 'PREMIUM PLAN', 
        price: '15,000/yr', 
        coverage: ['Accidental Damage',
             'Theft Protection',
              'Fire And Natural Disasters']
    },
    { 
        company: 'Zurich', 
        vehicle: 'Commercial', 
        name: 'ADVANCE PLAN', 
        price: '22,000/yr', 
        coverage: ['Engine Protection',
             'Roadside Assistance',
              'Fire And Natural Disasters']
    },
    { 
        company: 'Allianz', 
        vehicle: 'Two Wheeler', 
        name: 'BASIC PLAN', 
        price: '18,000/yr', 
        coverage: ['Third Party Coverage',
             'Theft Protection',
              'Full Medical Expenses']
    },
    { 
        company: 'Allianz', 
        vehicle: 'Four Wheeler', 
        name: 'PREMIUM PLAN', 
        price: '23,000/yr', 
        coverage: ['Full Vehicle Coverage',
             'Advance Coverage',
              'Roadside Assistance']
    },
    { 
        company: 'Allianz', 
        vehicle: 'Commercial', 
        name: 'ADVANCE PLAN', 
        price: '25,000/yr', 
        coverage: ['Passenger Injuries',
             'Roadside Assistance', 
             'Compensation benefits included']
    },
    { 
        company: 'Takaful', 
        vehicle: 'Two Wheeler', 
        name: 'BASIC PLAN', 
        price: '12,000/yr', 
        coverage: ['Accidental Damage',
             'Legal Protection',
              'Theft Coverage']
    },
    { 
        company: 'Takaful', 
        vehicle: 'Four Wheeler', 
        name: 'PREMIUM PLAN', 
        price: '18,000/yr', 
        coverage: ['Full Vehicle Coverage',
             'Shariah-Compliant Protection',
              'Fire Damage']
    },
    { 
        company: 'Takaful', 
        vehicle: 'Commercial', 
        name: 'ADVANCE PLAN', 
        price: '19,000/yr', 
        coverage: ['Everything In Premium',
             'Theft Protection',
              'Priority Claims']
    },
    { 
        company: 'Star', 
        vehicle: 'Two Wheeler', 
        name: 'BASIC PLAN', 
        price: '18,000/yr', 
        coverage: ['Third-Party Liability', 
            'Injury or Death of Third Party',
             'Basic Personal Accident']
    },
    { 
        company: 'Star', 
        vehicle: 'Four Wheeler', 
        name: 'PREMIUM PLAN', 
        price: '21,000/yr', 
        coverage: ['Theft Protection',
             'Legal Compensation', 
             'Own Vehicle Damage']
    },
    { 
        company: 'Star', 
        vehicle: 'Commercial', 
        name: 'ADVANCE PLAN', 
        price: '22,000/yr', 
        coverage: ['Full Vehicle Coverage',
             'Fire Damage', 
             'Priority Claims']
    },
    { 
        company: 'Auto Guard', 
        vehicle: 'Two Wheeler', 
        name: 'BASIC PLAN', 
        price: '16,000/yr', 
        coverage: ['Third-Party Liability', 
            'Emergency Medical Cover',
             'Theft Coverage']
    },
    { 
        company: 'Auto Guard', 
        vehicle: 'Four Wheeler', 
        name: 'PREMIUM PLAN', 
        price: '18,000/yr', 
        coverage: ['Personal Accident Cover',
             'Theft Protection',
              'Fire Damage']
    },
    { 
        company: 'Auto Guard', 
        vehicle: 'Commercial', 
        name: 'ADVANCE PLAN', 
        price: '24,000/yr', 
        coverage: ['Full Vehicle Coverage',
             'Malicious Damage',
              'Personal Accident']
    }
];




let plansGrid = document.getElementById('plans-grid');

function renderPlans(filteredData) {
    // Using .map() to create an array of HTML strings, then joining them
    let cardsHTML = filteredData.map((plan, index) => `
<div class="col-md-6 col-lg-4 d-flex mb-4">
    <div class="company-card h-100 w-100 d-flex flex-column p-3">
        <div class="company-logo-box">
            <i class="bi bi-shield-shaded"></i>
        </div>

        <h5 class="company-name mt-2">${plan.name}</h5>
        <span class="tag-line">${plan.company}</span>

        <div class="com-details mt-3">
            <p class="com-description mb-1">
                <strong>Type:</strong> ${plan.vehicle}
            </p>
            <p class="price-text fw-bold">
                <strong>Price:</strong> PKR ${plan.price}
            </p>
        </div>

        <div class="coverage-list mt-3 mb-3">
            <h6 class="small fw-bold">Coverage Details:</h6>
            <ul class="list-unstyled text-muted">
                ${plan.coverage.map(item => `
                    <li class="small mb-1 d-flex align-items-center">
                        <i class="bi bi-check2-circle icon me-2"></i>
                        ${item}
                    </li>
                `).join('')}
            </ul>
        </div>

        <div class="mt-auto">
            
            <a href="#" class="btn-com-link text-center w-100">
                Claim Now <i class="bi bi-chevron-right"></i>
            </a>
        </div>
    </div>
</div>
    `).join('');
    
    plansGrid.innerHTML = cardsHTML || `<p class="text-center">No plans found.</p>`;
}

function applyFilters() {
    let compVal = document.getElementById('companyFilter').value;
    let vehVal = document.getElementById('vehicleFilter').value;

    let filtered = insurancePlans.filter(plan => {
        let matchComp = (compVal === "All" || plan.company === compVal);
        let matchVeh = (vehVal === "All" || plan.vehicle === vehVal);
        return matchComp && matchVeh;
    });

    renderPlans(filtered);
}

// Logic to handle clicks from previous pages
window.onload = () => {
    let type = localStorage.getItem('filterType');
    let val = localStorage.getItem('filterValue');

    if (type === 'company') {
        document.getElementById('companyFilter').value = val;
    } else if (type === 'vehicle') {
        document.getElementById('vehicleFilter').value = val;
    }
    
    applyFilters();
    // Clear storage so refresh doesn't keep the filter forever
    localStorage.clear(); 
};






























