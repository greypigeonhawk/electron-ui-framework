## septerate large modules into small file pieces to make it easy to maintain

## speak concisely to save token

## make file structure well and septerate the modules 

## renew md files each time after edition,if no suitable file,create md file in docs folder

## all strings in the app should use i18n for chinese and english

## all operations should have feedback in terminal

## the app is win/linux app,we should consider two os conditon

## use antd lib to reduce complex 

## all ui item are put into different cards or collposes,so we manage them easily，then make them as compact as possible，in normal,we want ui as concise as possible,then show a more detail interface when ui clicking it

## we share the same ui lib,so all things in the whole app shares an universal css lib,rather than one css for one item

# Before considering a task complete, verify:

 The project compiles.
 The application remains runnable.
 Only relevant files were modified.
 Large modules were split into small files.
 UI and business logic are separated.
 Renderer does not directly access Node.js APIs.
 IPC APIs are typed.
 Windows and Linux behavior were considered.
 All user-facing strings use i18n.
 Chinese and English translations were added.
 UI uses shared components and shared styles.
 The interface remains compact.
 Operations provide terminal feedback.
 Operations provide visible UI feedback.
 Errors are handled and displayed.
 Sensitive data is not logged.
 Documentation was updated.
 Relevant checks were run.
