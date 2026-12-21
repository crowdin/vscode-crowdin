# Change Log

All notable changes to the Crowdin Visual Studio Code Plugin extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.3.1]

- Publish to the Marketplace via trusted publishing

## [2.3.0]

- Security: validate the `base_url` host, restore TLS certificate verification and disable the extension in untrusted workspaces
- Minimum supported VS Code version is now 1.90
- Fix bundle url
- Dependencies update

## [2.2.3]

- Fix bundles url
- Dependencies update

## [2.2.2]

- Fix file select
- Dependencies update

## [2.2.1]

- Fix signin message
- Dependencies update

## [2.2.0]

- Added support of Strings extraction from code to Crowdin
- Dependencies update

## [2.1.0]

- Settings reorder
- Add translations mismatch error message
- Dependencies update

## [2.0.0]

### What's changed

* Support for string-based projects (bundle management)
  * Main panel has been split into 2 separate panels:
    - Upload panel - same as before, but only for uploading sources
    - Download panel
      - For file-based projects same as before but with only download sources & translations
      - For string-based projects we show list of bundles with download action
* Fixes for multi-workspace setup
  * Now if there is more than 1 workspace, we show workspace selection before selecting a project
  * Project is saved for workspace instead of global setting

## [1.6.3]

- fix: suppress error notifications & reload issue
- deps: update dependencies

## [1.6.2]

### Fixed

- Fix welcome message

## [1.6.1]

### Fixed

- Allow branches with unsupported characters in the name

## [1.6.0]

### Added

- Crowdin OAuth
- New commands & refactoring

## [1.5.1]

### Updated

- Update Crowdin logo
- Dependencies update

## [1.5.0]

### Added

- Ability to use the current Git branch for uploading/downloading files

### Updated

- Codebase upgrade
- Dependencies update

## [1.4.1]

### Updated

- Reload strings on refresh
- Improve Readme
- Dependencies update

### Fixed

- Fix update sources

## [1.4.0]

### Added

- Strings Autocompletion

### Updated

- Dependencies updates

## [1.3.0]

### Added

- Dest property support

### Updated

- Dependencies update

### Fixed

- Client update
- Fixed issue with expired certificate

## [1.2.1]

### Added

- File import scheme support

### Updated

- README: Missing articles & grammar mistakes
- Update dependencies

## [1.2.0]

### Added

- Option to download source files & folders
- Excluded target languages property
- Adding Labels to Source Strings

## [1.1.1]

### Updated

- Dependencies update

### Fixed

- Fixed upload of non-text files

## [1.1.0]

### Added

- Ability to track progress of translated and approved strings for each project and target language.

## [1.0.7]

### Added
- 'update_option' parameter support

## [1.0.6]

### Added
- Environment variables support in config

## [1.0.5]

### Fixed
- Fixed files structure on the server while uploading to branch

## [1.0.4]

### Changed
- improved error messages
- dependencies update

## [1.0.3]

### Changed
- feat/download improvements

## [1.0.2]

### Added
- support of ** in translation pattern

## [1.0.1]

### Changed

- made base path required and improved error messages

## [1.0.0]

### Changed

- API v2 usage
- UI/UX and stability improvements

## [0.0.3]

### Changed

- Readme updates

## [0.0.2]

### Changed

- Readme updates
- Keywords update

## [0.0.1]

### Added

- First release!
