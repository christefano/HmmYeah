# Installation

## Requirements

- Kanboard 1.2.0 or later (tested up to 1.2.58).
- JavaScript is required.
- No tables and no database changes. HmmYeah works with or without other plugins.


## Install

Copy `HmmYeah` into Kanboard's `plugins/` directory.


## Remove

Delete `plugins/HmmYeah`. Saved times are still decimal hours since that's how Kanboard stored them anyway.


## Update

Copy the new `HmmYeah` directory over the old one. Check that `plugins/HmmYeah/Plugin.php` exists.


## Conflicts

- A plugin that replaces Kanboard's task form with its own inputs won't get converted. It can opt in by adding `data-hmmyeah-time` to its time fields or to an element around them.
- A plugin that also changes the `time_estimated` or `time_spent` inputs may clash with the HmmYeah help text. Go to the admin settings in Settings -> HmmYeah and disable HmmYeah's help text.
