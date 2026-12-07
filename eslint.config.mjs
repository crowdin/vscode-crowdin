import tseslint from 'typescript-eslint';

export default tseslint.config(
    {
        ignores: ['out/**', 'dist/**', '.vscode-test/**', 'webpack.config.js', 'eslint.config.mjs'],
    },
    {
        files: ['src/**/*.ts'],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                project: 'tsconfig.json',
                sourceType: 'module',
            },
        },
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/naming-convention': 'warn',
            '@typescript-eslint/no-unused-expressions': 'warn',
            curly: 'warn',
            eqeqeq: ['warn', 'always'],
            'no-redeclare': 'warn',
            'no-throw-literal': 'warn',
            'no-unused-expressions': 'off',
        },
    }
);
