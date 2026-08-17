(function() {
    "use strict";

    function injectSelectAllCheckbox() {
        let modal = document.getElementById('add_preset_modal');
        if (!modal) {
            return;
        }
        let header = modal.querySelector('.modal-header');
        if (!header || document.getElementById('preset_select_all_button')) {
            return;
        }
        header.style.display = 'flex';
        header.style.alignItems = 'center';
        header.style.justifyContent = 'space-between';
        let controls = document.createElement('div');
        controls.style.display = 'flex';
        controls.style.alignItems = 'center';
        controls.style.gap = '0.8em';
        controls.style.marginLeft = '1em';

        let selectAllButton = document.createElement('button');
        selectAllButton.type = 'button';
        selectAllButton.id = 'preset_select_all_button';
        selectAllButton.className = 'basic-button';
        selectAllButton.innerText = 'Select All';
        selectAllButton.title = 'Select every parameter in this preset; click again to deselect all';

        let enabledButton = document.createElement('button');
        enabledButton.type = 'button';
        enabledButton.id = 'preset_select_enabled_button';
        enabledButton.className = 'basic-button';
        enabledButton.innerText = 'Select Currently Enabled';
        enabledButton.title = 'Select only the parameters that are actually enabled/active right now on the main generate tab';

        controls.appendChild(selectAllButton);
        controls.appendChild(enabledButton);
        header.appendChild(controls);

        selectAllButton.addEventListener('click', () => {
            let toggles = getAllPresetToggles();
            let allChecked = toggles.length > 0 && [...toggles].every(t => t.checked);
            setAllPresetParams(!allChecked);
            updateSelectAllButtonLabel();
        });
        enabledButton.addEventListener('click', () => {
            selectCurrentlyEnabledParams();
            updateSelectAllButtonLabel();
        });
        modal.addEventListener('change', (e) => {
            if (e.target.matches('input[id^="preset_input_"][id$="_toggle"]')) {
                updateSelectAllButtonLabel();
            }
        });
        $(modal).on('show.bs.modal', () => {
            updateSelectAllButtonLabel();
        });
    }

    function updateSelectAllButtonLabel() {
        let button = document.getElementById('preset_select_all_button');
        if (!button) {
            return;
        }
        let toggles = getAllPresetToggles();
        let allChecked = toggles.length > 0 && [...toggles].every(t => t.checked);
        button.innerText = allChecked ? 'Unselect All' : 'Select All';
    }

    function getAllPresetToggles() {
        return document.querySelectorAll('#new_preset_modal_inputs input[id^="preset_input_"][id$="_toggle"], #new_preset_modal_advanced_inputs input[id^="preset_input_"][id$="_toggle"], #new_preset_modal_hidden_inputs input[id^="preset_input_"][id$="_toggle"]');
    }

    function setAllPresetParams(checked) {
        for (let toggle of getAllPresetToggles()) {
            if (toggle.checked !== checked) {
                toggle.checked = checked;
                let baseId = toggle.id.substring(0, toggle.id.length - '_toggle'.length);
                doToggleEnable(baseId);
            }
        }
    }

    /** Mirrors whatever's actually active on the main generate tab right now (same logic Generate itself uses via isParamEnabled), and checks/unchecks the matching preset boxes to match. */
    function selectCurrentlyEnabledParams() {
        for (let type of gen_param_types) {
            let toggle = document.getElementById(`preset_input_${type.id}_toggle`);
            if (!toggle) {
                continue;
            }
            let liveElem = document.getElementById(`input_${type.id}`);
            let enabled = liveElem ? isParamEnabled(type) : false;
            if (toggle.checked !== enabled) {
                toggle.checked = enabled;
                doToggleEnable(`preset_input_${type.id}`);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectSelectAllCheckbox);
    }
    else {
        injectSelectAllCheckbox();
    }
})();
