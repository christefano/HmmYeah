# HmmYeah

*HmmYeah* is a [Kanboard](https://kanboard.org) plugin that lets you enter task time and estimates as hours and minutes. By default, Kanboard uses decimal hours, and *HmmYeah* converts time entries entered as `5m` or `0:05` into `0.08` and `1h 25m` or `1:25` into `1.42` on the fly. Screen readers see the conversion, too: "1:25 is 1.42 hours."


## Quick start

1. Copy the `HmmYeah` folder into Kanboard's `plugins/` directory.
2. Create or edit a task and type a duration such as `1:25` in *Original estimate* or *Time spent*.
3. Click away or save the task. The value turns into decimal hours.

[INSTALL.md](INSTALL.md) covers the requirements, a quick test, removal, and conflicts.


## What it looks like

![Kanboard's Edit task form. Original estimate shows 1.42 and Time spent shows 2.17 after typing 1:25 and 2h 10m.](docs/screenshots/classic-light-task-form.jpg)

Type `1:25` and click away, and it turns into `1.42`.

![The Edit task form in Gitano (dark), with the same converted values.](docs/screenshots/gitano-dark-task-form.jpg)

If [LoveTheme](https://github.com/christefano/LoveTheme) is installed, the fields inherit their colors from the active theme. (This is Gitano in dark mode.)

## Examples

| Time entered | Saved by Kanboard |
|---|---|
| `0:05` | `0.08` |
| `1:25` or `1h 25m` | `1.42` |
| `85m` | `1.42` |
| `:30` | `0.5` |
| `2:30` | `2.5` |

Entries are rounded to two decimals places, but you can still manually enter decimal hours up to as many decimal places as you'd like, and those are respected and saved.

"H:mm and decimal supported" help text is shown under each time field, and an admin can turn the help text off. This might be helpful for quietly announcing to Kanboard users for a while that they can use human-friendly time entries, after which it can be turned off to have a more minimal task edit form.


## Under the hood

The conversion happens both when you click away and on save, and there's nothing extra to check or click. The entered value is converted and saved as decimal.

If the minutes entered aren't valid, HmmYeah shows a message explaining why, and the form won't save.


## Forms and fields that HmmYeah affects

| Form | Fields |
|---|---|
| *New task* | Original estimate and Time spent |
| *Edit task* | Original estimate and Time spent |
| *Add a subtask* and *Edit a subtask* | Original estimate and Time spent |
| *Add tasks in bulk* | Original estimate |
| *Change properties in bulk* | Original estimate and Time spent |
| [CommentTater](https://github.com/christefano/CommentTater)'s *Update task* form | Original estimate and Time spent |

Forms that open in a modal work too.


## Settings

Admins can toggle the *Show helptext on Time spent and Original estimate fields* on and off under Settings -> HmmYeah. If HmmYeah gets additional features, those feature's settings will appear here.

![The HmmYeah settings page in Classic (light), with the helptext checkbox checked.](docs/screenshots/classic-light-settings.jpg)

![The HmmYeah settings page in Gitano (dark).](docs/screenshots/gitano-dark-settings.jpg)

## Plugin support

*HmmYeah* converts any time field that sits inside an element with the `data-hmmyeah-time` attribute. Any other plugin (like [CommentTater](https://github.com/christefano/CommentTater)) that renders its own `time_estimated` or `time_spent` text input can opt in.


## Limitations

- JavaScript is required.
- Kanboard shows the saved value as is, so a card reads `1.42h`.
- The strings are translated through Kanboard's language setting. Only English is supported (contributions welcome!).


## Other plugins

HmmYeah works with several other plugins by the same author:

- [BusyBee](https://github.com/christefano/BusyBee) adds one-click questions about your projects and tasks like "What is late?" and "Who's overloaded?" to the top of Kanboard's dashboard pages. [KanDo](https://github.com/christefano/KanDo) adds BusyBee's actions to its command modal.
- [CommentTater](https://github.com/christefano/CommentTater) lets you update a task's fields while posting a comment and allow comments with task changes but without any text. [HmmYeah])(https://github.com/christefano/HmmYeah) converts its *Update task* form's task time and estimates, too.
- [DraftPunk](https://github.com/christefano/DraftPunk) is a Kanboard CMS that adds a home page and nested pages. Pages can be public or limited to logged-in users, groups, and projects, have their own URLs and revision histories, and can be locked from edits or archived (unpublished).
- [FetchQuest](https://github.com/christefano/FetchQuest) makes Kanboard pages load faster using prefetch. Hover over a link to invisibly fetch the page in the background, and click the link to swap it in without a full reload.
- [HmmYeah])(https://github.com/christefano/HmmYeah) lets you enter task time and estimates as hours and minutes. By default, Kanboard uses decimal hours, and *HmmYeah* converts time entries entered as `1h 25m` or `1:25` into `1.42` on the fly.
- [KanDo](https://github.com/christefano/KanDo) adds a command modal to Kanboard. Press Cmd-K / Ctrl-K to open KanDo, type a few letters to find tasks, projects, and pages. Other plugins (like [SortaFolders](https://github.com/christefano/SortaFolders) and [TimeLord](https://github.com/christefano/TimeLord)) can add their own commands.
- [LoveTheme](https://github.com/christefano/LoveTheme) is an appearance switcher that brings a variety of modern layouts and themes to Kanboard. It also adds support for custom favicons, site logos, and login page styling, and it has a [Customizer](https://github.com/creecros/Customizer) import option, too.
- [NotifyMe](https://github.com/christefano/NotifyMe) emails you about your own actions in a project, adds a vacation mode, notifies users of failed login attempts, and gives admins control of how many notifications are shown in the Notifications menu.
- [NotKanboard](https://github.com/christefano/NotKanboard) helps whitelabel Kanboard with your own product name. It replaces “Kanboard” in page titles, outgoing emails, and a few other places with whatever custom string you set in NotKanboard’s config.php file.
- [SortaFolders](https://github.com/christefano/SortaFolders) lets admins and project managers sort projects into folders, add folder notes and descriptions, set a global folder icon, change the term used for "Folders" to Portfolios, Project groups, Spaces, etc., and grant access to users and groups who are in a project to other projects in the same folder.
- [TagAlong](https://github.com/christefano/TagAlong) extends [Mailmagik](https://github.com/creecros/Mailmagik) and groups every email about one task into one email thread, points Reply-To to the reply-by-email address, allows Kanboard admins to customize the email subject format, and can filter autoreplies (like out-of-office messages), email signatures, and quoted text out of incoming emails.
- [TimeLord](https://github.com/christefano/TimeLord) lets you log time on tasks without leaving the current page. Use its modal dialog to find a task and enter time and estimates. You can also undo an entry and see what you logged lately. [KanDo](https://github.com/christefano/KanDo) adds TimeLord's actions to its command modal.


## Compatibility

- Needs Kanboard 1.2.0 or later (tested on 1.2.55 only).
- No settings, tables, template overrides, or Kanboard core files are edited.
- It uses the `template:layout:css`, `template:layout:js`, and `template:layout:bottom` hooks. The script loads on every page since task forms open as modals from anywhere.
- `node Tests/hmmyeah-test.mjs` runs the parser and form checks.


## License

GNU General Public License v2. See [LICENSE](LICENSE).
