// Add money feature

const validPin = 1234;
const transactionData = [];

// functions to get input values
function getInputValueNumber(id) {
  const inputfield = parseInt(document.getElementById(id).value);
  return inputfield;
}

function getInputValue(id) {
  const inputfield = document.getElementById(id).value;
  return inputfield;
}

// function to get innerText
function innerText(id) {
  const element = document.getElementById(id).innerText;
  const elementValueNumber = parseInt(element);
  return elementValueNumber;
}

// function to set inner text
function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance");
  availableBalanceElement.innerText = value;
}

// function to toggle
function handleToggle(id) {
  const forms = document.getElementsByClassName("form");
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}

// function to toggle buttons
function handleButtonToggle(id) {
  const formBtns = document.getElementsByClassName("form-btn");
  for (const formBtn of formBtns) {
    formBtn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    formBtn.classList.add("border-gray-300");
  }
  document.getElementById(id).classList.remove("border-gray-300");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

// Latest payment feature

// document.getElementById("").addEventListener("click",function(){
   const transactionContainer = document.getElementById(
      "latest-payment-container"
    );

    transactionContainer.innerText = "";

    for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = ` 
     <div class=" bg-white rounded-xl p-3 mt-3 flex justify-between items-center">
         <div class="flex items-center">
            <div class=" p-3 rounded-full bg-[#f4f5f7]">
               <img src="./assets/wallet1.png" class="mx-auto" alt="" />
            </div>
            <div class="ml-3">
                <h1>${data.name}</h1>
                <p>${data.Date}</p>
            </div>
        </div>
        <i class="fa-solid fa-ellipsis-vertical"></i>
       </div>
      `;

      transactionContainer.appendChild(div);
    }
// })


// Add money feature
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const bank = getInputValue("bank");
    const accountNumber = getInputValue("account-number");
    const amount = getInputValueNumber("add-amount");
    if (amount <= 0) {
      alert("Invalid amount");
      return;
    }
    const pin = getInputValueNumber("add-pin");

    const availableBalance = innerText("available-balance");

    if (accountNumber.length < 11) {
      alert("Please provide valid account number");
      return;
    }

    if (pin != validPin) {
      alert("Please provide valid pin number");
      return;
    }
    const totalNewAvailableBalance = availableBalance + amount;

    setInnerText(totalNewAvailableBalance);

    const data = {
      name: "Add Money",
      Date: new Date().toLocaleTimeString(),
    };
    transactionData.push(data);
  });

// Cash out feature
document.getElementById("withdraw-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const amount = getInputValueNumber("withdraw-amount");
  const agentNumber = getInputValue("agent-number");
  const pinNumber = getInputValueNumber("withdraw-pin");

  const availableBalance = innerText("available-balance");

  if (amount <= 0 || amount > availableBalance) {
    alert("Invalid Amount");
    return;
  }

  if (agentNumber.length < 11) {
    alert("Please provide valid agent number");
    return;
  }
  if (pinNumber != validPin) {
    alert("Please provide valid pin number");
    return;
  }
  const totalNewAvailableBalance = availableBalance - amount;

  setInnerText(totalNewAvailableBalance);

  const data = {
    name: "Cash Out",
    Date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
});

// transfer money feature
document
  .getElementById("transfer-button")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const agentNumber = getInputValue("user-account-number");
    const amount = getInputValueNumber("transfer-amount");
    const pinNumber = getInputValueNumber("transfer-pin");
    const availableBalance = innerText("available-balance");

    if (amount <= 0 || amount > availableBalance) {
      alert("Invalid Amount");
      return;
    }

    if (agentNumber.length < 11) {
      alert("Please provide valid account number");
      return;
    }
    if (pinNumber != validPin) {
      alert("Please provide valid pin number");
      return;
    }
    const totalNewAvailableBalance = availableBalance - amount;

    setInnerText(totalNewAvailableBalance);

    const data = {
      name: "Transfer Money",
      Date: new Date().toLocaleTimeString(),
    };
    transactionData.push(data);
  });

  // Get bonus
const coupon= 1234;
const bonus=20;
document.getElementById("bonus-btn").addEventListener("click",function(e){
  e.preventDefault();
  const couponNumber=getInputValue("coupon-number");
  if(coupon!=couponNumber){
    alert("Please provide valid coupon number");
    return;
  }
  const availableBalance =innerText("available-balance");

   const totalNewAvailableBalance = availableBalance + bonus;
   setInnerText(totalNewAvailableBalance);


});

// Pay bill feature
document.getElementById("pay-bill-btn").addEventListener("click",function(e){
  e.preventDefault();
  const billSelection= getInputValue("pay-bill");
  const billerAccountNumber=getInputValue("bill-account-number");
  const payAmount=getInputValueNumber("bill-pay-amount");
  const payPinNumber=getInputValueNumber("pay-pin");

  const availableBalance=innerText("available-balance");

  if(payAmount<=0 || payAmount>availableBalance){
alert("Invalid amount");
return;
  }
  if(billerAccountNumber.length<11){
    alert("Invalid account number");
    return;
  }
  if(payPinNumber!=validPin){
    alert("Please provide valid pin");
    return;
  }
  const totalNewAvailableBalance =availableBalance-payAmount;
   setInnerText(totalNewAvailableBalance);

    const data = {
      name: "Electricity Bill",
      Date: new Date().toLocaleTimeString(),
    };
    transactionData.push(data);

})


// transaction feature
document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    const transactionContainer = document.getElementById(
      "transaction-container"
    );

    transactionContainer.innerText = "";

    for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = ` 
     <div class=" bg-white rounded-xl p-3 mt-3 flex justify-between items-center">
         <div class="flex items-center">
            <div class=" p-3 rounded-full bg-[#f4f5f7]">
               <img src="./assets/wallet1.png" class="mx-auto" alt="" />
            </div>
            <div class="ml-3">
                <h1>${data.name}</h1>
                <p>${data.Date}</p>
            </div>
        </div>
        <i class="fa-solid fa-ellipsis-vertical"></i>
       </div>
      `;

      transactionContainer.appendChild(div);
    }
  });

// toggling feature
document
  .getElementById("add-money-button")
  .addEventListener("click", function () {
    handleToggle("add-money-parent");

    handleButtonToggle("add-money-button");
  });

document
  .getElementById("cash-out-button")
  .addEventListener("click", function () {
    handleToggle("cash-out-parent");
    handleButtonToggle("cash-out-button");
  });

document
  .getElementById("transfer-amount-button")
  .addEventListener("click", function () {
    handleToggle("transfer-money-parent");
    handleButtonToggle("transfer-amount-button");
  });

document
  .getElementById("get-bonus-button")
  .addEventListener("click", function () {
    handleToggle("get-bonus-parent");
    handleButtonToggle("get-bonus-button");
  });

document
  .getElementById("pay-bill-button")
  .addEventListener("click", function () {
    handleToggle("pay-bill-parent");
    handleButtonToggle("pay-bill-button");
  });

document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    handleToggle("transaction-parent");
    handleButtonToggle("transaction-button");
  });
