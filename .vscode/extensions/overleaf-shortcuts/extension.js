// The keyboard shortcuts are declared in package.json. This file only takes
// care of the layout: source on the left, PDF on the right.
const vscode = require('vscode');

async function exists(uri) {
    try {
        await vscode.workspace.fs.stat(uri);
        return true;
    } catch {
        return false;
    }
}

async function openLayout(context) {
    const folder = vscode.workspace.workspaceFolders?.[0];
    if (!folder) {
        return;
    }
    const source = vscode.Uri.joinPath(folder.uri, 'dissertation.tex');
    const pdf = vscode.Uri.joinPath(folder.uri, 'dissertation.pdf');

    const document = await vscode.workspace.openTextDocument(source);
    await vscode.window.showTextDocument(document, { viewColumn: vscode.ViewColumn.One, preview: false });

    if (await exists(pdf)) {
        await vscode.commands.executeCommand('latex-workshop.view');
        return;
    }

    // First time: there is no PDF yet. Show it as soon as it has been compiled.
    vscode.window.showInformationMessage('No PDF yet: press Ctrl+Enter (Cmd+Enter on macOS) to compile.');
    const watcher = vscode.workspace.createFileSystemWatcher(
        new vscode.RelativePattern(folder, 'dissertation.pdf'));
    let shown = false;
    const show = () => {
        if (shown) {
            return;
        }
        shown = true;
        watcher.dispose();
        // Give XeLaTeX a moment to finish writing the file.
        setTimeout(async () => {
            await vscode.window.showTextDocument(document, { viewColumn: vscode.ViewColumn.One, preview: false });
            await vscode.commands.executeCommand('latex-workshop.view');
        }, 2000);
    };
    watcher.onDidCreate(show);
    watcher.onDidChange(show);
    context.subscriptions.push(watcher);
}

function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('dissertation.openLayout', () => openLayout(context)));

    // Open the layout automatically only when no file is open, so that
    // a layout you arranged yourself is never changed.
    const hasOpenFiles = vscode.window.tabGroups.all
        .some(group => group.tabs.some(tab => tab.input instanceof vscode.TabInputText));
    if (!hasOpenFiles) {
        openLayout(context).catch(error => console.error(error));
    }
}

function deactivate() {}

module.exports = { activate, deactivate };
