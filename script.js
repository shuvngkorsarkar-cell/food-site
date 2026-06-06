document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. Dynamic Live Clock Ingestion (Job Sheet Requirement Rule #12) ---
    function initializeDynamicClock() {
        const structuralClockPlaceholder = document.getElementById("live-clock");
        if (structuralClockPlaceholder) {
            setInterval(() => {
                const globalDateObject = new Date();
                
                // Formats target elements consistently: YYYY-MM-DD HH:MM:SS
                const dynamicYearString = globalDateObject.getFullYear();
                const dynamicMonthString = String(globalDateObject.getMonth() + 1).padStart(2, '0');
                const dynamicDayString = String(globalDateObject.getDate()).padStart(2, '0');
                
                const dynamicHoursString = String(globalDateObject.getHours()).padStart(2, '0');
                const dynamicMinutesString = String(globalDateObject.getMinutes()).padStart(2, '0');
                const dynamicSecondsString = String(globalDateObject.getSeconds()).padStart(2, '0');
                
                structuralClockPlaceholder.innerHTML = `<i class="far fa-clock me-1"></i> ${dynamicYearString}-${dynamicMonthString}-${dynamicDayString} ${dynamicHoursString}:${dynamicMinutesString}:${dynamicSecondsString}`;
            }, 1000);
        }
    }
    initializeDynamicClock();

    // --- 2. Step 11: jQuery Dish Image Move Zoom Module Logic ---
    // Safely validates if jQuery execution context is initialized locally first
    if (typeof jQuery !== 'undefined' && document.getElementById('zoom-target')) {
        $(document).ready(function () {
            const $zoomSurfaceContainer = $('.zoom-container');
            const $zoomTargetImage = $('#zoom-target');

            $zoomSurfaceContainer.on('mousemove', function (event) {
                const surfaceBoundingRect = this.getBoundingClientRect();
                
                // Maps pixel spatial coordinate positions against local bounds
                const relativeCoordinateX = event.clientX - surfaceBoundingRect.left;
                const relativeCoordinateY = event.clientY - surfaceBoundingRect.top;
                
                const percentageX = Math.round((relativeCoordinateX / surfaceBoundingRect.width) * 100);
                const percentageY = Math.round((relativeCoordinateY / surfaceBoundingRect.height) * 100);
                
                $zoomTargetImage.css({
                    'transform-origin': `${percentageX}% ${percentageY}%`,
                    'transform': 'scale(1.8)'
                });
            });

            $zoomSurfaceContainer.on('mouseleave', function () {
                $zoomTargetImage.css({
                    'transform-origin': 'center center',
                    'transform': 'scale(1)'
                });
            });
        });
    }

    // --- 3. Step 10: Authentication Interceptor and Summary Modal Setup ---
    const structuralLoginFormElement = document.getElementById("loginForm");
    if (structuralLoginFormElement) {
        structuralLoginFormElement.addEventListener("submit", function (event) {
            event.preventDefault(); 
            
            const usernamePayload = document.getElementById("loginUser").value;
            const notificationPlaceholder = document.getElementById("loginModalMsg");
            
            notificationPlaceholder.textContent = `Welcome back, ${usernamePayload}! Authorization processing completed successfully.`;
            
            // Fires native structural Bootstrap modular popup context safely
            const targetBootstrapModalInstance = new bootstrap.Modal(document.getElementById('loginPopupModal'));
            targetBootstrapModalInstance.show();
            
            // Automatically clear form input definitions out
            structuralLoginFormElement.reset();
        });
    }

    // --- 4. Reservation Interception & Verified Output Generator ---
    const structuralReservationFormElement = document.getElementById("reservationForm");
    if (structuralReservationFormElement) {
        structuralReservationFormElement.addEventListener("submit", function (event) {
            event.preventDefault();
            
            const clientName = document.getElementById("resName").value;
            const clientEmail = document.getElementById("resEmail").value;
            const clientPhone = document.getElementById("resPhone").value;
            const countGuests = document.getElementById("resGuests").value;
            const targetDate = document.getElementById("resDate").value;
            const targetTime = document.getElementById("resTime").value;
            const specialText = document.getElementById("resRequest").value || "No special requests designated.";

            const structuredDataMapping = [
                { marker: "Lead Patron Name", value: clientName },
                { marker: "Contact Email", value: clientEmail },
                { marker: "Contact Phone", value: clientPhone },
                { marker: "Seat Allocation Count", value: `${countGuests} Guests` },
                { marker: "Reservation Schedule Date", value: targetDate },
                { marker: "Reservation Arrival Time", value: targetTime },
                { marker: "Operational Log Notes", value: specialText }
            ];

            const collectionTableBodyContainer = document.getElementById("summaryTableBody");
            collectionTableBodyContainer.innerHTML = ""; // Flushes old memory buffers out cleanly

            structuredDataMapping.forEach(entryPair => {
                const generatedRowDOM = document.createElement("tr");
                generatedRowDOM.innerHTML = `
                    <td class="fw-bold text-secondary" style="width: 40%;">${entryPair.marker}</td>
                    <td class="text-dark">${entryPair.value}</td>
                `;
                collectionTableBodyContainer.appendChild(generatedRowDOM);
            });

            const targetSummaryModalInstance = new bootstrap.Modal(document.getElementById('summaryModal'));
            targetSummaryModalInstance.show();

            structuralReservationFormElement.reset();
        });
    }
});