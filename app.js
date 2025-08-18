const OWNER = "moprojectss";
const REPO = "unionofnationspass";
const PATH = "passport.json";
const BRANCH = "main";

// Fetch passport.json from GitHub
async function fetchPassports() {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${PATH}?ref=${BRANCH}`;
  const res = await fetch(url);
  const data = await res.json();

  // Decode base64 content
  const jsonString = atob(data.content);
  const passports = JSON.parse(jsonString);

  // Ensure it's an array
  return Array.isArray(passports) ? passports : [passports];
}

// Populate table with all passports
async function populateTable() {
  const passports = await fetchPassports();
  const tbody = document.querySelector("#nation-table tbody");
  tbody.innerHTML = "";

  passports.forEach(passport => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${passport["Nation ID"] || ""}</td>
      <td>${passport["Full Name"] || ""}</td>
      <td>${passport["MRZ Code"] || ""}</td>
      <td>${passport["Country"] || ""}</td>
      <td>${passport["Date of Birth"] || ""}</td>
      <td>${passport["Place of Birth"] || ""}</td>
      <td>${passport["Issue Date"] || ""}</td>
      <td>${passport["Expiry Date"] || ""}</td>
    `;
    tbody.appendChild(row);
  });
}

// MRZ Scanner
document.getElementById("scan-btn").addEventListener("click", async () => {
  const inputMRZ = document.getElementById("mrz-input").value.trim();
  const passports = await fetchPassports();

  const match = passports.find(p => p["MRZ Code"] === inputMRZ);

  const result = document.getElementById("scan-result");
  if (match) {
    result.textContent = `✅ MRZ matched! Passport approved for ${match["Full Name"]}`;
    result.style.color = "green";
  } else {
    result.textContent = "❌ MRZ not found!";
    result.style.color = "red";
  }
});

// Initialize table on page load
populateTable();
