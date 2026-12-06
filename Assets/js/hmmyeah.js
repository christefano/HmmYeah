(() => {
    'use strict';

    const fields = 'input[type="text"][name="time_estimated"], input[type="text"][name="time_spent"]';

    // Core forms that render the two time fields, as controller => actions.
    const allowed = {
        TaskCreationController: ['save'],
        TaskModificationController: ['update'],
        SubtaskController: ['save', 'update'],
        TaskBulkController: ['save'],
        TaskBulkChangePropertyController: ['save'],
    };

    // Pretty-URL forms (no controller in the query string).
    const allowedPaths = [
        /\/task\/[0-9]+\/update\/?$/,
        /\/task\/[0-9]+\/subtask\/save\/?$/,
    ];

    const defaults = {
        hint: 'H:mm and decimal supported',
        showHint: true,
        error: 'Enter hours and two minute digits from 00 to 59, for example 1:25.',
        done: '%s is %s hours.',
    };

    function toDecimalHours(value) {
        const text = String(value).trim().toLowerCase();
        let minutes = null;
        let match;

        if ((match = /^([0-9]*):([0-5][0-9])$/.exec(text))) {
            minutes = Number(match[1] || 0) * 60 + Number(match[2]);
        } else if ((match = /^(?:([0-9]+)\s*h)?\s*(?:([0-9]+)\s*m)?$/.exec(text)) && (match[1] !== undefined || match[2] !== undefined)) {
            // 1h 25m, 2h, 85m. A minutes part after hours must be under 60.
            if (match[1] !== undefined && match[2] !== undefined && Number(match[2]) > 59) {
                return null;
            }
            minutes = Number(match[1] || 0) * 60 + Number(match[2] || 0);
        }

        if (minutes === null || !Number.isSafeInteger(minutes)) {
            return null;
        }

        return (Math.round(minutes / 60 * 100) / 100).toFixed(2).replace(/\.?0+$/, '');
    }

    function isAllowedAction(controller, action, pathname) {
        if (controller !== null && controller !== undefined) {
            return Object.prototype.hasOwnProperty.call(allowed, controller) && allowed[controller].includes(action);
        }
        return allowedPaths.some((pattern) => pattern.test(pathname || ''));
    }

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { toDecimalHours, isAllowedAction };
    }

    if (typeof document === 'undefined') {
        return;
    }

    const mounted = new WeakSet();
    const forms = new WeakSet();
    let strings = null;
    let counter = 0;

    function text(key) {
        if (strings === null) {
            strings = Object.assign({}, defaults);
            try {
                const node = document.getElementById('hmmyeah-strings');
                Object.assign(strings, JSON.parse(node ? node.textContent : '{}'));
            } catch (e) {
                // Keep the English defaults.
            }
        }
        return strings[key];
    }

    function supportsField(field) {
        if (field.closest('[data-hmmyeah-time]')) {
            return true;
        }
        if (!field.form) {
            return false;
        }
        let url;
        try {
            url = new URL(field.form.getAttribute('action') || location.href, location.href);
        } catch (e) {
            return false;
        }
        return isAllowedAction(url.searchParams.get('controller'), url.searchParams.get('action'), url.pathname);
    }

    function announce(live, message) {
        // Clear first so the same message is read again.
        live.textContent = '';
        setTimeout(() => { live.textContent = message; }, 50);
    }

    // Returns true when the field is empty, decimal, or was converted. False means a bad H:mm value.
    function convert(field, live) {
        field.setCustomValidity('');
        const raw = field.value;
        const trimmed = raw.trim();
        if (trimmed === '' || /^[0-9]*[.,]?[0-9]*$/.test(trimmed)) {
            return true;
        }

        const decimal = toDecimalHours(raw);
        if (decimal === null) {
            field.setCustomValidity(text('error'));
            return false;
        }

        field.value = decimal;
        if (live) {
            announce(live, text('done').replace('%s', raw.trim()).replace('%s', decimal));
        }
        return true;
    }

    function mountedFields(form) {
        return Array.from(form.querySelectorAll(fields)).filter((field) => mounted.has(field));
    }

    function watchForm(form) {
        if (forms.has(form)) {
            return;
        }
        forms.add(form);

        // Capture phase, so the value is decimal before Kanboard's own submit handler reads it.
        form.addEventListener('submit', (event) => {
            let bad = null;
            mountedFields(form).forEach((field) => {
                if (!convert(field, field.hmmyeahLive) && bad === null) {
                    bad = field;
                }
            });
            if (bad !== null) {
                event.preventDefault();
                event.stopImmediatePropagation();
                bad.reportValidity();
            }
        }, true);
    }

    function addConverter(field) {
        if (mounted.has(field) || field.disabled || field.readOnly || !supportsField(field)) {
            return;
        }
        mounted.add(field);
        counter += 1;

        // An admin can turn the helptext off on the HmmYeah settings page. The live region stays.
        const hint = text('showHint') === false ? null : document.createElement('p');
        if (hint) {
            hint.className = 'form-help hmmyeah-hint';
            hint.id = 'hmmyeah-hint-' + counter;
            hint.textContent = text('hint');
        }

        const live = document.createElement('span');
        live.className = 'hmmyeah-live';
        live.setAttribute('role', 'status');
        live.setAttribute('aria-live', 'polite');
        field.hmmyeahLive = live;

        // Core puts the "hours" text after the input, or after its validation errors.
        let after = field;
        let next = field.nextSibling;
        if (next?.nodeType === 1 && next.matches('.form-errors')) {
            after = next;
            next = next.nextSibling;
        }
        if (next?.nodeType === 3 && next.textContent.trim()) {
            after = next;
        }
        if (hint) { after.after(hint, live); } else { after.after(live); }

        if (hint) {
            field.setAttribute('aria-describedby', ((field.getAttribute('aria-describedby') || '') + ' ' + hint.id).trim());
        }

        field.addEventListener('input', () => field.setCustomValidity(''));
        field.addEventListener('change', () => {
            if (!convert(field, live)) {
                field.reportValidity();
            }
        });
        if (field.form) {
            watchForm(field.form);
        }
    }

    function scan(root) {
        if (root.nodeType === 1 && root.matches(fields)) {
            addConverter(root);
        }
        root.querySelectorAll?.(fields).forEach(addConverter);
    }

    document.documentElement.dataset.hmmyeah = '1';

    function start() {
        scan(document);
        new MutationObserver((records) => {
            records.forEach((record) => record.addedNodes.forEach(scan));
        }).observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
        start();
    }
})();
