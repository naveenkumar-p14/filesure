
// ======================================
// FILESURE - CIN & LLPIN CHECKER
// ======================================

// Indian State Codes
const states = {
    OR: "Odisha",
    UR: "Uttarakhand",
    CT: "Chhattisgarh",
    TG: "Telangana",
    DN: "Dadra and Nagar Haveli",
    AN: "Andaman and Nicobar Islands",
    AP: "Andhra Pradesh",
    AR: "Arunachal Pradesh",
    AS: "Assam",
    BR: "Bihar",
    CH: "Chandigarh",
    CG: "Chhattisgarh",
    DD: "Dadra and Nagar Haveli and Daman and Diu",
    DL: "Delhi",
    GA: "Goa",
    GJ: "Gujarat",
    HR: "Haryana",
    HP: "Himachal Pradesh",
    JK: "Jammu and Kashmir",
    JH: "Jharkhand",
    KA: "Karnataka",
    KL: "Kerala",
    LA: "Ladakh",
    LD: "Lakshadweep",
    MH: "Maharashtra",
    ML: "Meghalaya",
    MN: "Manipur",
    MP: "Madhya Pradesh",
    MZ: "Mizoram",
    NL: "Nagaland",
    OD: "Odisha",
    PB: "Punjab",
    PY: "Puducherry",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TN: "Tamil Nadu",
    TR: "Tripura",
    TS: "Telangana",
    UK: "Uttarakhand",
    UP: "Uttar Pradesh",
    WB: "West Bengal"
};

// Company types
const companyTypes = {
    SGC: "State Government Company",
    FTC: "Subsidiary of a Foreign Company",
    FLC: "Financial Lease Company (Public)",
    ULL: "Public Unlimited Company",
    ULT: "Private Unlimited Company",
    GAP: "General Association (Public)",
    GAT: "General Association (Private)",
    PLC: "Public Limited Company",
    PTC: "Private Limited Company",
    OPC: "One Person Company",
    GOI: "Government of India Company",
    GON: "State Government Company",
    NPL: "Not-for-profit Company"
};

// Get HTML elements
const input = document.getElementById("cin");
const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");

const statusText = document.getElementById("status");
const companyText = document.getElementById("company");
const listedText = document.getElementById("listed");
const stateText = document.getElementById("state");
const yearText = document.getElementById("year");
const typeText = document.getElementById("type");

// Get selected identification type
function getSelectedType() {
    return document.querySelector(
        'input[name="idType"]:checked'
    ).value;
}

// Clear result details
function clearResults() {
    companyText.textContent = "-";
    listedText.textContent = "-";
    stateText.textContent = "-";
    yearText.textContent = "-";
    typeText.textContent = "-";
}

// Display error
function showError(message) {
    clearResults();
    statusText.textContent = "✖ " + message;
    statusText.style.color = "#dc2626";
}

// Display success
function showSuccess() {
    statusText.textContent = "✔ Valid Format!";
    statusText.style.color = "#15803d";
}

// CIN validation
function checkCIN(cin) {

    const pattern = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/;

    if (!pattern.test(cin)) {
        showError("Please enter a valid 21-character CIN format.");
        return;
    }

    const listing = cin[0];
    const stateCode = cin.substring(6, 8);
    const year = Number(cin.substring(8, 12));
    const companyCode = cin.substring(12, 15);

    if (!states[stateCode]) {
        showError("Invalid state code: " + stateCode);
        return;
    }

    if (year < 1850 || year > new Date().getFullYear()) {
        showError("Invalid incorporation year.");
        return;
    }

    if (!companyTypes[companyCode]) {
        showError("Unknown company type code: " + companyCode);
        return;
    }

    showSuccess();

    companyText.textContent = "Company";
    listedText.textContent =
        listing === "L" ? "Listed" : "Unlisted";
    stateText.textContent = states[stateCode];
    yearText.textContent = year;
    typeText.textContent = companyTypes[companyCode];
}

// LLPIN validation
function checkLLPIN(llpin) {

    const pattern = /^[A-Z]{3}-?\d{4}$/;

    if (!pattern.test(llpin)) {
        showError("LLPIN must contain 3 letters followed by 4 digits.");
        return;
    }

    showSuccess();

    companyText.textContent = "Limited Liability Partnership";
    listedText.textContent = "Not Applicable";
    stateText.textContent = "Not encoded in LLPIN";
    yearText.textContent = "Not encoded in LLPIN";
    typeText.textContent = "LLP";
}

// Main verification function
function verifyNumber() {

    const value = input.value.trim().toUpperCase();
    const selectedType = getSelectedType();

    if (value === "") {
        showError("Please enter a CIN or LLPIN number.");
        return;
    }

    if (selectedType === "cin") {
        checkCIN(value);
    } else {
        checkLLPIN(value);
    }
}

// Verify button
checkBtn.addEventListener("click", verifyNumber);

// Clear button
clearBtn.addEventListener("click", function() {

    input.value = "";

    clearResults();

    statusText.textContent = "Your result will appear here.";
    statusText.style.color = "#777";

});

// Convert input to uppercase
input.addEventListener("input", function() {
    this.value = this.value.toUpperCase();
});

// Update placeholder based on selection
document.querySelectorAll('input[name="idType"]').forEach(function(radio) {

    radio.addEventListener("change", function() {

        input.value = "";

        clearResults();

        statusText.textContent = "Your result will appear here.";

        input.placeholder =
            this.value === "cin"
            ? "Enter your CIN number"
            : "Enter your LLPIN number";

    });

});

// ===== Live breakdown, counter, sample, Enter key =====
const breakdown = document.getElementById("breakdown");
const counter = document.getElementById("counter");
const resultBox = document.getElementById("result");
const parts = [["Listing", 0, 1], ["Industry", 1, 6], ["State", 6, 8],
    ["Year", 8, 12], ["Type", 12, 15], ["Reg. no.", 15, 21]];

function refresh() {
    const isCIN = getSelectedType() === "cin";
    const value = input.value;
    input.maxLength = isCIN ? 21 : 8;
    counter.textContent = value.length + " / " + input.maxLength;
    breakdown.hidden = !isCIN;
    breakdown.innerHTML = "";
    parts.forEach(function ([name, start, end]) {
        const box = document.createElement("div");
        const code = document.createElement("b");
        const label = document.createElement("span");
        code.textContent = value.slice(start, end).padEnd(end - start, "·");
        label.textContent = name;
        if (value.length >= end) box.className = "filled";
        box.append(code, label);
        breakdown.append(box);
    });
}

// Old result goes away when the number changes
function resetResult() {
    clearResults();
    statusText.textContent = "Your result will appear here.";
    statusText.style.color = "#777";
    resultBox.classList.remove("valid", "invalid");
    refresh();
}

input.addEventListener("input", resetResult);
clearBtn.addEventListener("click", resetResult);
document.querySelectorAll('input[name="idType"]').forEach(function (radio) {
    radio.addEventListener("change", resetResult);
});

function markResult() {
    const ok = statusText.textContent.startsWith("✔");
    resultBox.classList.remove("valid", "invalid");
    void resultBox.offsetWidth; // restart animation
    resultBox.classList.add(ok ? "valid" : "invalid");
}
checkBtn.addEventListener("click", markResult);

input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") checkBtn.click();
});

document.getElementById("sampleBtn").addEventListener("click", function () {
    input.value = getSelectedType() === "cin" ? "U72900TN2020PTC123456" : "AAB-1234";
    resetResult();
    checkBtn.click();
});

refresh();
