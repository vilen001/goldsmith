document.addEventListener("DOMContentLoaded", () => {
  // Dummy data (replace with DB calls later)
  const totalCredit = 50000;
  const totalDebit = 30000;
  const pendingCredit = 20000;
  const pendingPeople = 5;

  document.getElementById("totalCredit").innerText = `₹${totalCredit}`;
  document.getElementById("totalDebit").innerText = `₹${totalDebit}`;
  document.getElementById("pendingCredit").innerText = `₹${pendingCredit}`;
  document.getElementById("pendingPeople").innerText = pendingPeople;

  // Chart.js - Top Pending Customers
  const ctx1 = document.getElementById("pendingChart").getContext("2d");
  new Chart(ctx1, {
    type: "bar",
    data: {
      labels: ["Ramesh", "Suresh", "Vijay", "Anil", "Manoj"],
      datasets: [{
        label: "Pending Amount",
        data: [5000, 4000, 3500, 3000, 2500],
        backgroundColor: "#ffc107"
      }]
    }
  });

  // Chart.js - Monthly Trend
  const ctx2 = document.getElementById("trendChart").getContext("2d");
  new Chart(ctx2, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May"],
      datasets: [
        {
          label: "Credit",
          data: [8000, 9000, 7000, 8500, 9500],
          borderColor: "#198754",
          fill: false
        },
        {
          label: "Debit",
          data: [5000, 4000, 4500, 4800, 5000],
          borderColor: "#dc3545",
          fill: false
        }
      ]
    }
  });
});
