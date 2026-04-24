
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

function selectCompany(companyName) {
    localStorage.setItem('filterType', 'company');
    localStorage.setItem('filterValue', companyName);
    window.location.href = 'plans.html';
}




















  