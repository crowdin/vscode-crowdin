import { LanguagesModel, ProjectsGroupsModel } from '@crowdin/crowdin-api-client';
import * as assert from 'assert';
import * as path from 'path';
import { PathUtil } from '../../util/pathUtil';

suite('PathUtil', function () {
    test('Replace double asterisk 1', async () => {
        const source = '/**/values/strings.xml';
        const translation = '/**/values-%two_letters_code%/%original_file_name%';
        const fsPath = path.join('D:', 'workspace', 'app', 'src', 'staging', 'res', 'values', 'strings.xml');
        const basePath = path.join('D:', 'workspace');
        const newTranslation = PathUtil.replaceDoubleAsterisk(translation, fsPath, source, basePath);
        assert.strictEqual(newTranslation, '/app/src/staging/res/values-%two_letters_code%/%original_file_name%');
    });

    test('Replace double asterisk 2', async () => {
        const source = '/en_GB/**/*.po';
        const translation = '/%two_letters_code%/**/%original_file_name%';
        const fsPath = path.join('d:', 'temp', 'testing', 'project', 'en_GB', 'folder1', 'folder2', 'test.po');
        const basePath = path.join('d:', 'temp', 'testing', 'project');
        const newTranslation = PathUtil.replaceDoubleAsterisk(translation, fsPath, source, basePath);
        assert.strictEqual(newTranslation, '/%two_letters_code%/folder1/folder2/%original_file_name%');
    });

    test('Replace file dependent placeholders 1', async () => {
        const source = '/en_GB/**/*.po';
        const translation = '/%two_letters_code%/**/%original_file_name%';
        const fsPath = path.join('d:', 'temp', 'testing', 'project', 'en_GB', 'folder1', 'folder2', 'test.po');
        const basePath = path.join('d:', 'temp', 'testing', 'project');
        const newTranslation = PathUtil.replaceFileDependentPlaceholders(translation, fsPath, source, basePath);
        assert.strictEqual(newTranslation, '/%two_letters_code%/folder1/folder2/test.po');
    });

    test('Replace file dependent placeholders 2', async () => {
        const source = '/src/**/*.po';
        const translation = '/%original_path%/%file_name%.%two_letters_code%.%file_extension%';
        const fsPath = path.join('d:', 'temp', 'testing', 'project', 'src', 'folder1', 'folder2', 'test.txt');
        const basePath = path.join('d:', 'temp', 'testing', 'project');
        const newTranslation = PathUtil.replaceFileDependentPlaceholders(translation, fsPath, source, basePath);
        assert.strictEqual(newTranslation, '/src/folder1/folder2/test.%two_letters_code%.txt');
    });

    test('Replace language dependent placeholders', async () => {
        const translation = '/%original_path%/%file_name%.%two_letters_code%.%file_extension%';
        const language: LanguagesModel.Language = {
            id: 'es',
            name: 'Spanish',
            editorCode: 'es',
            twoLettersCode: 'es',
            threeLettersCode: 'spa',
            locale: 'es-ES',
            bcp47Code: 'es-ES',
            androidCode: 'es-rES',
            osxCode: 'es.lproj',
            osxLocale: 'es',
            pluralCategoryNames: [],
            pluralRules: '(n != 1)',
            pluralExamples: [],
            textDirection: 'ltr',
            dialectOf: '',
        };
        const newTranslation = PathUtil.replaceLanguageDependentPlaceholders(
            translation,
            language,
            {} as ProjectsGroupsModel.LanguageMappingEntity
        );
        assert.strictEqual(newTranslation, '/%original_path%/%file_name%.es.%file_extension%');
    });

    test('Replace repeated file dependent placeholders', async () => {
        const source = '/src/**/*.json';
        const translation = '/%file_name%/%file_name%.%file_extension%.%file_extension%';
        const fsPath = path.join('d:', 'temp', 'testing', 'project', 'src', 'app$$1.json');
        const basePath = path.join('d:', 'temp', 'testing', 'project');
        const newTranslation = PathUtil.replaceFileDependentPlaceholders(translation, fsPath, source, basePath);
        assert.strictEqual(newTranslation, '/app$$1/app$$1.json.json');
    });

    test('Replace repeated language dependent placeholders', async () => {
        const language: LanguagesModel.Language = {
            id: 'sr-Cyrl',
            name: 'Serbian (Cyrillic)',
            editorCode: 'sr',
            twoLettersCode: 'sr',
            threeLettersCode: 'srp',
            locale: 'sr-Cyrl-RS',
            bcp47Code: 'sr-Cyrl-RS',
            androidCode: 'b+sr+Cyrl+RS',
            osxCode: 'sr-Cyrl.lproj',
            osxLocale: 'sr_Cyrl',
            pluralCategoryNames: [],
            pluralRules: '(n != 1)',
            pluralExamples: [],
            textDirection: 'ltr',
            dialectOf: '',
        };
        const translation =
            '/locales/%two_letters_code%/app.%two_letters_code%.%locale%.%locale%.%locale_with_underscore%.json';
        const newTranslation = PathUtil.replaceLanguageDependentPlaceholders(
            translation,
            language,
            {} as ProjectsGroupsModel.LanguageMappingEntity
        );
        assert.strictEqual(newTranslation, '/locales/sr/app.sr.sr-Cyrl-RS.sr-Cyrl-RS.sr_Cyrl_RS.json');
        assert.strictEqual(
            PathUtil.replaceLanguageDependentPlaceholders(
                '',
                language,
                {} as ProjectsGroupsModel.LanguageMappingEntity
            ),
            ''
        );
    });

    test('Normalize branch name', () => {
        assert.strictEqual(PathUtil.normalizeBranchName('main|1>2'), 'main.1.2');
        assert.strictEqual(PathUtil.normalizeBranchName('dev/1'), 'dev.1');
        assert.strictEqual(PathUtil.normalizeBranchName('dev\\1'), 'dev.1');
        assert.strictEqual(PathUtil.normalizeBranchName('feat:123?'), 'feat.123.');
        assert.strictEqual(PathUtil.normalizeBranchName('base*'), 'base.');
        assert.strictEqual(PathUtil.normalizeBranchName('test?"'), 'test..');
        assert.strictEqual(PathUtil.normalizeBranchName('test<'), 'test.');
    });
});
