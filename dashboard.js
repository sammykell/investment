/* =========================================
   ARMED FORCES BANKING CONCEPT
   DASHBOARD JAVASCRIPT
   EDUCATIONAL DEMONSTRATION ONLY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MOBILE SIDEBAR MENU
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }


    // =====================================
    // 2. GET TRANSFER POPUP ELEMENTS
    // =====================================

    const transferModal =
        document.getElementById("transferAmountModal");

    const restrictionModal =
        document.getElementById("restrictionModal");

    const transferForm =
        document.getElementById("transferAmountForm");

    const transferInput =
        document.getElementById("transferAmount");


    // =====================================
    // 3. OPEN TRANSFER AMOUNT WINDOW
    // =====================================

    window.openTransferAmount = function () {

        if (transferModal) {
            transferModal.style.display = "flex";
        } else {
            console.error("Transfer amount window was not found.");
        }

    };


    // =====================================
    // 4. CLOSE TRANSFER AMOUNT WINDOW
    // =====================================

    window.closeTransferAmount = function () {

        if (transferModal) {
            transferModal.style.display = "none";
        }

    };


    // =====================================
    // 5. CLOSE RESTRICTION NOTIFICATION
    // =====================================

    window.closeRestriction = function () {

        if (restrictionModal) {
            restrictionModal.style.display = "none";
        }

    };


    // =====================================
    // 6. SHOW DEMO RESTRICTION NOTIFICATION
    // =====================================

    window.showRestriction = function () {

        if (restrictionModal) {
            restrictionModal.style.display = "flex";
        } else {
            console.error("Restriction notification was not found.");
        }

    };


    // =====================================
    // 7. PROCESS DEMONSTRATION TRANSFER
    // =====================================

    if (transferForm) {

        transferForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const amount = Number(transferInput.value);

            // Check entered amount
            if (!Number.isFinite(amount) || amount <= 0) {

                alert("Please enter a valid transfer amount.");

                return;
            }

            // Close amount window
            window.closeTransferAmount();

            // Show educational demo notice
            window.showRestriction();

        });

    }


    // =====================================
    // 8. CLOSE POPUPS WHEN OUTSIDE IS CLICKED
    // =====================================

    if (transferModal) {

        transferModal.addEventListener("click", function (event) {

            if (event.target === transferModal) {
                window.closeTransferAmount();
            }

        });

    }

    if (restrictionModal) {

        restrictionModal.addEventListener("click", function (event) {

            if (event.target === restrictionModal) {
                window.closeRestriction();
            }

        });

    }


    // =====================================
    // 9. DASHBOARD READY
    // =====================================

    console.log("Armed Forces Banking Concept dashboard loaded.");

});