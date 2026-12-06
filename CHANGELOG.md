# Changelog

## 1.0.0

- Converts hours and minutes to decimal hours in *Original estimate* and *Time spent* on task create and edit forms, subtask forms, bulk task forms, and CommentTater's Update task section.
- Converts when you leave the field or save, so there's no checkbox to remember.
- Rounds results to two decimals. Accepts `1:25`, `1h 25m`, `85m`, and `:30`.
- Puts a hint under each field that reads "H:mm and decimal supported".
- Adds a settings page (Settings, then HmmYeah, admins only) with *Show helptext on Time spent and Original estimate fields*. It is checked by default.
- Announces each conversion to screen readers.
- Translates the labels and messages through Kanboard's language setting.
- Converts any field marked `data-hmmyeah-time`.
- Reuses Kanboard's own form inputs and save path.
- Adds `Tests/hmmyeah-test.mjs` and `getPluginHomepage()`.
- Targets the Kanboard 1.2 series. Tested up to Kanboard 1.2.58.
- The README shows screenshots in Classic (light) and Gitano (dark) and lists the other plugins.
- LICENSE holds the full GPL v2 text.
