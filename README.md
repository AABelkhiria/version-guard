# version-guard

A GitHub Action to ensure that the project version has been incremented in Pull Requests.

## Features

- **Multi-format Support**: Works with `package.json`, `pyproject.toml`, `Cargo.toml`, and plain text `VERSION` files.
- **Auto-detection**: Automatically finds your version file if it's in a standard location.
- **Semver Validation**: Uses the `semver` library to ensure the new version is strictly greater than the old version.
- **Fail Early**: Prevents merging PRs that forget to bump the version.

## Usage

Add this to your `.github/workflows/check-version.yml`:

```yaml
name: Check Version Increment

on:
  pull_request:
    branches:
      - main

jobs:
  check-version:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0 # Important for fetching base branch content

      - name: Version Guard
        uses: AABelkhiria/version-guard@v1
        with:
          # github_token: ${{ secrets.GITHUB_TOKEN }} # Optional, defaults to ${{ github.token }}
          # version_file: 'custom/path/to/version.json' # Optional
```

## Inputs

| Input          | Description                                                                                                          | Default               |
| -------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `version_file` | Path to the version file. Auto-detects `package.json`, `pyproject.toml`, `Cargo.toml`, or `VERSION` if not provided. | (auto)                |
| `github_token` | GitHub token for API access.                                                                                         | `${{ github.token }}` |

## Supported Formats

- **JSON**: `package.json` (extracts `.version`)
- **TOML**: `pyproject.toml` (extracts `[project].version`) or `Cargo.toml` (extracts `[package].version`)
- **Text**: `VERSION` or any other file (extracts the first line)

## Development

This project uses [Husky](https://typicode.github.io/husky/) to manage git hooks. A pre-commit hook is configured to:

1.  **Format code**: Runs Prettier to ensure consistent code style.
2.  **Build**: Automatically compiles and minifies the source into the `dist/` folder.
3.  **Stage**: Ensures the latest build is always included in your commit.

To set up the development environment, simply run:

```bash
npm install
```

## Contributing

Contributions are welcome! Please see the [CONTRIBUTING](CONTRIBUTING.md) file for guidelines.

## Support

If you encounter any issues or have questions, please [open an issue](https://github.com/AABelkhiria/version-guard/issues) on GitHub.

## Privacy Statement

`version-guard` processes your project's version files locally within the GitHub Actions runner. It does not collect, store, or transmit any user data, personal information, or code to external servers.

## License

MIT License - see [LICENSE](LICENSE) file
