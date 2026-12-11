document.querySelectorAll('.js-floating-dropdown').forEach(menu => {

    const dropdown = menu.closest('.dropdown');
    const toggle = dropdown.querySelector('[data-bs-toggle="dropdown"]');

    dropdown.addEventListener('shown.bs.dropdown', () => {

        // انتقال منو به body
        document.body.appendChild(menu);

        // ساخت Popper
        const instance = Popper.createPopper(toggle, menu, {
            placement: 'bottom-start',

            strategy: 'fixed',

            modifiers: [
                {
                    name: 'offset',
                    options: {
                        offset: [0, 4]
                    }
                },
                {
                    name: 'preventOverflow',
                    options: {
                        boundary: 'viewport'
                    }
                }
            ]
        });

        // ذخیره instance
        menu._floatingPopper = instance;
    });

    dropdown.addEventListener('hidden.bs.dropdown', () => {

        // حذف Popper
        if (menu._floatingPopper) {
            menu._floatingPopper.destroy();
            menu._floatingPopper = null;
        }

        // برگرداندن منو به dropdown
        dropdown.appendChild(menu);
    });

});