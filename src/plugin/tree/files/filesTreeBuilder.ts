import { glob } from 'glob';
import * as path from 'path';
import * as vscode from 'vscode';
import { CrowdinClient } from '../../../client/crowdinClient';
import { ConfigModel } from '../../../config/configModel';
import { FileModel } from '../../../config/fileModel';
import { Constants } from '../../../constants';
import { SourceFiles } from '../../../model/sourceFiles';
import { ContextValue } from '../contextValue';
import { FilesTreeItem } from './filesTreeItem';

/**
 * Finds files matching a source pattern. Patterns starting with `/` are resolved against `root`.
 * Results are sorted and backslashes in patterns are path separators on Windows, as in glob v7.
 */
async function findSourceFiles(pattern: string, root: string): Promise<string[]> {
    const files = await glob(pattern, { root, windowsPathsNoEscape: process.platform === 'win32' });
    return files.sort();
}

export class FilesTreeBuilder {
    static async buildSubTree(
        config: ConfigModel,
        workspace: vscode.WorkspaceFolder,
        client: CrowdinClient
    ): Promise<FilesTreeItem[]> {
        let matrix = await this.buildFilesMatrix(config, workspace);
        let subtree: FilesTreeItem[] = [];
        let childs: Map<string, FilesTreeItem[]> = new Map();
        for (let i = matrix.length - 1; i >= 0; i--) {
            const map = matrix[i];
            let temp = new Map(childs);
            childs.clear();
            map.forEach(([parent, fullPath, isLeaf, file], label) => {
                let item;
                const labelToDisplay = label.split(path.sep)[label.split(path.sep).length - 1];
                if (isLeaf) {
                    item = FilesTreeBuilder.buildLeaf(workspace, labelToDisplay, fullPath, config, file, client);
                } else {
                    item = FilesTreeBuilder.buildFolder(
                        workspace,
                        labelToDisplay,
                        (temp.get(label) || []).sort(FilesTreeBuilder.compare),
                        config,
                        fullPath,
                        client
                    );
                }
                if (!!parent) {
                    let childElements = childs.get(parent) || [];
                    childElements.push(item);
                    childs.set(parent, childElements);
                } else {
                    subtree.push(item);
                }
            });
        }
        return subtree.sort(FilesTreeBuilder.compare);
    }

    static async buildFilesMatrix(
        config: ConfigModel,
        workspace: vscode.WorkspaceFolder
    ): Promise<Array<Map<string, [string | undefined, string, boolean, FileModel]>>> {
        let matrix: Array<Map<string, [string | undefined, string, boolean, FileModel]>> = [];
        const root = !!config.basePath ? path.join(workspace.uri.fsPath, config.basePath) : workspace.uri.fsPath;
        const promises = config.files.map(async (f) => {
            let foundFiles = await findSourceFiles(f.source, root);
            foundFiles
                .map((e) => path.relative(workspace.uri.fsPath, e))
                .forEach((filePath) => {
                    const fileParts = filePath.split(path.sep);
                    let parentPart: string | undefined;
                    for (let i = 0; i < fileParts.length; i++) {
                        const part = fileParts[i];
                        const isLeaf = i === fileParts.length - 1;
                        if (matrix.length - 1 < i) {
                            matrix[i] = new Map();
                        }
                        const fullPath = path.join(workspace.uri.fsPath, ...fileParts.slice(0, i + 1));
                        matrix[i].set(path.join(...fileParts.slice(0, i + 1)), [parentPart, fullPath, isLeaf, f]);
                        if (!!parentPart) {
                            parentPart = parentPart + path.sep + part;
                        } else {
                            parentPart = part;
                        }
                    }
                });
            return foundFiles;
        });
        await Promise.all(promises);
        return matrix;
    }

    static async buildRootFolder(
        workspace: vscode.WorkspaceFolder,
        config: ConfigModel,
        childs: Promise<FilesTreeItem[]>,
        client: CrowdinClient
    ): Promise<FilesTreeItem> {
        const root = !!config.basePath ? path.join(workspace.uri.fsPath, config.basePath) : workspace.uri.fsPath;
        const promises = config.files.map(async (f) => {
            let foundFiles = await findSourceFiles(f.source, root);
            const sourceFiles: SourceFiles = {
                files: foundFiles,
                sourcePattern: f.source,
                translationPattern: f.translation,
                destPattern: f.dest,
            };
            return sourceFiles;
        });
        const sourceFilesArr = await Promise.all(promises);
        return new FilesTreeItem({
            client,
            label: workspace.name,
            collapsibleState: vscode.TreeItemCollapsibleState.Collapsed,
            childs,
            config,
            rootPath: workspace.uri.fsPath,
            contextValue: ContextValue.ROOT,
            fullPath: workspace.uri.fsPath,
            sourceFilesArr,
        });
    }

    static buildLeaf(
        workspace: vscode.WorkspaceFolder,
        label: string,
        filePath: string,
        config: ConfigModel,
        file: FileModel,
        client: CrowdinClient
    ): FilesTreeItem {
        const command: vscode.Command = {
            command: Constants.OPEN_FILE_COMMAND,
            title: '',
            arguments: [filePath],
        };
        return new FilesTreeItem({
            client,
            label,
            collapsibleState: vscode.TreeItemCollapsibleState.None,
            config,
            rootPath: workspace.uri.fsPath,
            contextValue: ContextValue.FILE,
            fullPath: filePath,
            command,
            file,
        });
    }

    static buildFolder(
        workspace: vscode.WorkspaceFolder,
        label: string,
        childs: FilesTreeItem[],
        config: ConfigModel,
        path: string,
        client: CrowdinClient
    ) {
        return new FilesTreeItem({
            client,
            label,
            collapsibleState: vscode.TreeItemCollapsibleState.Collapsed,
            childs: Promise.resolve(childs),
            config,
            rootPath: workspace.uri.fsPath,
            contextValue: ContextValue.FOLDER,
            fullPath: path,
        });
    }

    static compare(e1: FilesTreeItem, e2: FilesTreeItem): number {
        if (e1.collapsibleState === e2.collapsibleState) {
            if (e1.label < e2.label) {
                return -1;
            }
            if (e1.label > e2.label) {
                return 1;
            }
            return 0;
        }
        return e1.collapsibleState === vscode.TreeItemCollapsibleState.Collapsed ? -1 : 1;
    }
}
