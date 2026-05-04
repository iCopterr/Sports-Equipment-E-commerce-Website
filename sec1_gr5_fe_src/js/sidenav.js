const menuIcon = document.getElementById('menu');
        const sidenav = document.getElementById('mySidenav');
        const closeBtn = document.getElementById('closeSidenavBtn');
        const sidenavWidth = "250px"; // Define the width of the open sidenav

        function openNav() {
            if (sidenav) {
                sidenav.style.width = sidenavWidth;
            }
        }

        function closeNav() {
            if (sidenav) {
                sidenav.style.width = "0";
            }
        }

        if (menuIcon) {
            menuIcon.addEventListener('click', openNav);
        } else {
            console.error("Menu icon with id 'menu' not found.");
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeNav);
        } else {
            console.error("Sidenav close button with id 'closeSidenavBtn' not found.");
        }

        //  Close the sidenav if the user clicks outside of it
        document.addEventListener('click', function(event) {
            if (sidenav && sidenav.style.width === sidenavWidth) {
                if (!sidenav.contains(event.target) && !menuIcon.contains(event.target)) {
                closeNav();
                }
            }
        });