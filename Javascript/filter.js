let plans= [
    {name: "Zurich Basic Plan", company: "Zurich", vehicle: "Car", price: "RS 27,500" },
    {name: " Zurich Premium Plan", company: "Zurich", vehicle: "Bike", price: "RS 20,000" },
    {name: " Zurich Advance Plan", company: "Zurich", vehicle: "Car", price: "RS 30,000" },
     {name: "Allianz Basic Plan", company: "Allianz", vehicle: "Baic", price: "RS 18,000" },
    {name: "Allianz Premium Plan", company: "Allianz", vehicle: "Car", price: "RS 32,000" },
    {name: "Allianz Advance Plan", company: "Allianz", vehicle: "Commercial", price: "RS 36,500" },
     {name: "AutoGuard Basic Plan", company: "AutoGuard", vehicle: "Car", price: "RS 20,500" },
      {name: "AutoGuard Premium Plan", company: "AutoGuard", vehicle: "Bike", price: "RS 15,000" },
    {name: "Star Basic Plan", company: "Star", vehicle: "Car", price: "RS 17,500"},
     {name: " Star Premium Plan", company: "Star", vehicle: "Bike", price: "RS 12,000" },
      {name: "Takaful Basic Plan", company: "Takaful", vehicle: "Bike", price: "RS 16,000" },
       {name: " Takaful Premium Plan", company: "Takaful", vehicle: "Car", price: "RS 22,000" },
        {name: " Takaful Advance Plan", company: "Takaful", vehicle: "Commercial", price: "RS 30,500" },
];
function showPlans(data) {
    let container =
    document.getElementById("plansContainer");
    if (! container) return;
    container.innerHTML =data.map(plan => `
        <div class="col-lg-6 col-md-6 col-12 mb-4">
           <div class="plan-card">
<h5 class="fw-bold">${plan.name}</h5>
        <p class="text-muted small">Company: ${plan.company}</p>
        <p class="text-muted small">Vehicle: ${plan.vehicle}</p>
         <ul class="small text-muted">
          <li>Accidental damage</li>
          <li>Theft protection</li>
          <li>Third-party liability</li>
        </ul>

        <div class="d-flex justify-content-between align-items-center mt-3">
          <div>
            <div class="price">${plan.price}/yr</div>
          </div>
            <span class="details">Details →</span>
        </div>

      </div>
    </div>
  `).join("");
    }
  const companyFilter = document.getElementById("companyFilter");
const vehicleFilter = document.getElementById("vehicleFilter");

if (companyFilter && vehicleFilter) {
  companyFilter.addEventListener("change", filterData);
  vehicleFilter.addEventListener("change", filterData);
}

function filterData() {
  let filtered = plans;

  if (companyFilter.value !== "All Companies") {
     filtered = filtered.filter(p => p.company === companyFilter.value);
  }

  if (vehicleFilter.value !== "All Vehicle") {
    filtered = filtered.filter(p => p.vehicle === vehicleFilter.value);
  }

  showPlans(filtered);
}
// COMPANY → GO TO PLANS PAGE
function goToPlansByCompany(company) {
  localStorage.setItem("selectedCompany", company);
  localStorage.removeItem("selectedVehicle");
  window.location.href = "plans.html";
}
// VEHICLE → GO TO PLANS PAGE
function goToPlansByVehicle(vehicle) {
  localStorage.setItem("selectedVehicle", vehicle);
  localStorage.removeItem("selectedCompany");
  window.location.href = "plans.html";
}
// APPLY SAVED FILTER (ON PLANS PAGE LOAD)

function applySavedFilters() {

  const savedCompany = localStorage.getItem("selectedCompany");
  const savedVehicle = localStorage.getItem("selectedVehicle");

  let filtered = plans;
   if (savedCompany) {
    filtered = filtered.filter(p => p.company === savedCompany);
  }

  if (savedVehicle) {
    filtered = filtered.filter(p => p.vehicle === savedVehicle);
  }

  showPlans(filtered);

  // clear after use
  localStorage.removeItem("selectedCompany");
  localStorage.removeItem("selectedVehicle");
}
// INITIAL LOAD
if (document.getElementById("plansContainer")) {
     showPlans(plans);
  applySavedFilters();
}