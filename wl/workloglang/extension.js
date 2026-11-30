// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const { match } = require('assert');
const vscode = require('vscode');
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const childProcess = require('child_process');

// this method is called when your extension is activated
// your extension is activated the very first time the command is executed

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "workloglang" is now active!');
	
	/*
="new vscode.CompletionItem({ ""label"": '" & A2 & "', ""description"": '" & B2 & "' }, vscode.CompletionItemKind.Text),"
	*/

	var completionItemProvider = vscode.languages.registerCompletionItemProvider('worklog', {
		provideCompletionItems(document, position, token, context) {
			return [
				new vscode.CompletionItem({ "label": 'YAM-1', "description": '5000-Yamaha Marine CSI Ongoing - Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'WIN-7', "description": 'Aimbase Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TXT-120', "description": 'Textron Inventory Ongoing' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TXT-8', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TOY-32', "description": 'Discussions / Meetings / Misc - Aimbase' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-22', "description": 'Scrum' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-21', "description": 'Help Desk Support' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-20', "description": 'Enterprise Client Stand-up' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-34', "description": 'Responding to Email' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-18', "description": 'Sales/Prospect Exp.' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-17', "description": 'Team Management / Supervising' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-16', "description": '1:1' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-15', "description": 'Developer Machine Setup / Configuration' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-14', "description": 'Continuing education' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-10', "description": 'Recruiting' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-9', "description": 'Product Design and R+D' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-30', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-31', "description": 'Daily Stand-Up / Scrum' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-32', "description": 'Time Entry' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-33', "description": 'Agile Planning + Grooming' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-4', "description": 'Employee Training' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-29', "description": 'Internal Service' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-2', "description": 'Holiday' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-1', "description": 'PTO' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIAR-7', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'THOR-77', "description": 'Discussions / Meetings / Misc - Aimbase' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'SMCR-3', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'SC-4', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'PUR-6', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'PBH-11', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'NUC-1', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'NMMA-404', "description": 'Meetings / Discussions / Misc - DBLS' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'NMMA-139', "description": 'Meetings / Discussions / Misc - Aimbase Malibu' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'NMMA-26', "description": 'Meetings / Discussions / Misc - Aimbase Sea Ray' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'MMX-2', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'MERC-1', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'MBG-1', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'MAN-1', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'KRV-28', "description": 'Discussions / Meetings / Misc - Aimbase' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'INV-1', "description": 'Invincible Boats - Meetings/Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'HMY-2', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'HMY-1', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'GW-408', "description": 'Meetings / Discussions - Aimbase' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'GM-2', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'GDRV-2', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'GB-4', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'EVER-11', "description": 'Meetings / Discussions - Aimbase' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'EDGE-2', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'DUTCH-1', "description": 'Meetings / Discussions / Misc' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'COR-1', "description": 'Meetings / Discussions' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'CC-323', "description": 'Meetings / Discussions / Misc' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'AVALA-1', "description": 'AVALA Release Management' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'AIM-2068', "description": 'Documentation' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'AIM-96', "description": 'Code Reviews' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'AIM-95', "description": 'Meetings / Discussions / Misc' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'AIM-55', "description": 'General Aimbase QA Work' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'AIM-6', "description": 'Setup Jira' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-3', "description": 'TIME-3 (Internal Service)->TIME-29' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-8', "description": 'TIME-8 (Meetings / Discussions)->TIME-30' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-7', "description": 'TIME-7 (Daily Stand-Up/Scrum)->TIME-31' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-6', "description": 'TIME-6 (Time Entry)->TIME-32' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-5', "description": 'TIME-5 (Agile Planning + Grooming)->TIME-33' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-19', "description": 'TIME-19 (Responding to Email)->TIME-34' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'TIME-27', "description": 'SOC Compliance' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'NB-1', "description": 'Discussions / Meetings / Misc - Aimbase - Nimbus' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'MAXX-74', "description": 'Discussions / Meetings / Misc - Aimbase - MAXX-D' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'BSPA-1', "description": 'Discussions / Meetings / Misc - Aimbase - Bullfrog Spas' }, vscode.CompletionItemKind.Text),
				new vscode.CompletionItem({ "label": 'NMMA-1811', "description": 'Discussions / Meetings / Misc - Aimbase - Balise Pontoon' }, vscode.CompletionItemKind.Text)
			];
		}
	}, '[');
	
	var hoverProvider = vscode.languages.registerHoverProvider('worklog', {
		provideHover(document, position, token) {
			var matches = issueKeyRegex().exec(document.lineAt(position).text);
			if (!matches) return null;
			var key = matches[1].toUpperCase();
			var title = issueTitles.get(key);
			return {
				contents: [ (title ? `**${key}**: ${title}\n\n` : '') + jiraBaseUrl() + '/browse/' + key ]
			};
		}
	});

	initIssueTitles(context);
	

	var codeLensProvider = vscode.languages.registerCodeLensProvider('worklog', {
		provideCodeLenses(document) {
			var top = new vscode.Range(0, 0, 0, 0);
			return [
				new vscode.CodeLens(top, { title: '$(eye) Preview', tooltip: 'Calculate hours without posting to Tempo', command: 'workloglang.preview', arguments: [document.uri] }),
				new vscode.CodeLens(top, { title: '$(cloud-upload) Commit', tooltip: 'Post work logs to Tempo', command: 'workloglang.commit', arguments: [document.uri] })
			];
		}
	});

	var previewCommand = vscode.commands.registerCommand('workloglang.preview', uri => runWl(uri, false));
	var commitCommand = vscode.commands.registerCommand('workloglang.commit', uri => runWl(uri, true));

	context.subscriptions.push(completionItemProvider);
	context.subscriptions.push(hoverProvider);
	context.subscriptions.push(codeLensProvider, previewCommand, commitCommand);
}

/**
 * Runs wl.exe against a worklog file in a terminal.
 * @param {vscode.Uri | undefined} uri
 * @param {boolean} commit Post to Tempo when true; otherwise calculate only.
 */
async function runWl(uri, commit) {
	var document = uri
		? await vscode.workspace.openTextDocument(uri)
		: vscode.window.activeTextEditor && vscode.window.activeTextEditor.document;
	if (!document || document.languageId !== 'worklog') {
		vscode.window.showErrorMessage('Open a .wl file to preview or commit.');
		return;
	}

	var wlPath = vscode.workspace.getConfiguration('workloglang').get('wlPath');
	if (!wlPath || !fs.existsSync(wlPath)) {
		var choice = await vscode.window.showErrorMessage(
			wlPath ? `wl.exe not found at "${wlPath}".` : 'The path to wl.exe is not configured.',
			'Open Settings');
		if (choice) {
			vscode.commands.executeCommand('workbench.action.openSettings', 'workloglang.wlPath');
		}
		return;
	}

	var requiredEnv = commit
		? ['JiraUsername', 'JiraAccessToken', 'TempoToken', 'JiraAccountId']
		: ['JiraUsername', 'JiraAccessToken'];
	var missingEnv = requiredEnv.filter(name => !(process.env[name] || '').trim());
	if (missingEnv.length) {
		var help = await vscode.window.showErrorMessage(
			`Missing environment variable${missingEnv.length > 1 ? 's' : ''}: ${missingEnv.join(', ')}. ` +
			'Set them, then fully restart VS Code so it picks them up.',
			'Show Details');
		if (help) {
			var channel = getOutputChannel();
			channel.show(true);
			channel.appendLine('Missing environment variables required by wl.exe:');
			missingEnv.forEach(name => channel.appendLine(`  ${name}: ${envHelp[name]}`));
			channel.appendLine('');
		}
		return;
	}

	if (commit) {
		var confirm = await vscode.window.showWarningMessage(
			`Post work logs in ${path.basename(document.fileName)} to Tempo?`, { modal: true }, 'Commit');
		if (confirm !== 'Commit') return;
	}

	if (document.isDirty && !(await document.save())) {
		vscode.window.showErrorMessage('Could not save the worklog file.');
		return;
	}

	var args = [`-l=${document.fileName}`, '-i'];
	if (!commit) args.push('-c');

	var output = getOutputChannel();
	output.show(true);
	output.appendLine(`=== ${commit ? 'Commit' : 'Preview'}: ${document.fileName} (${new Date().toLocaleString()}) ===`);

	var child = childProcess.spawn(wlPath, args, { cwd: path.dirname(wlPath), windowsHide: true });
	child.stdout.setEncoding('utf8');
	child.stderr.setEncoding('utf8');
	child.stdout.on('data', data => output.append(data));
	child.stderr.on('data', data => output.append(data));
	child.on('error', err => {
		output.appendLine(`Failed to start wl.exe: ${err.message}`);
		vscode.window.showErrorMessage(`Failed to start wl.exe: ${err.message}`);
	});
	child.on('close', code => {
		output.appendLine(`=== Finished with exit code ${code} ===`);
		output.appendLine('');
		if (code !== 0) {
			vscode.window.showErrorMessage(`wl ${commit ? 'commit' : 'preview'} failed. See the Worklog output for details.`, 'Show Output')
				.then(choice => { if (choice) output.show(); });
		}
	});
}

// Issue titles are shown as display-only text after each line (never saved to the file),
// because wl.exe -i already adds the issue summary to the Tempo description.
const titleCacheKey = 'workloglang.issueTitles';
/** @type {Map<string, string>} */
var issueTitles = new Map();
/** @type {Set<string>} keys fetched (or attempted) this session */
var fetchedKeys = new Set();
/** @type {vscode.TextEditorDecorationType} */
var titleDecoration;
/** @type {vscode.ExtensionContext} */
var extensionContext;
var refreshTimer;

function issueKeyRegex() {
	return /\[([A-Za-z][A-Za-z0-9]+-\d+)\]/;
}

function jiraBaseUrl() {
	return (vscode.workspace.getConfiguration('workloglang').get('jiraBaseUrl') || 'https://rollick.atlassian.net').replace(/\/+$/, '');
}

function showTitles() {
	return vscode.workspace.getConfiguration('workloglang').get('showIssueTitles') !== false;
}

/** @param {vscode.ExtensionContext} context */
function initIssueTitles(context) {
	extensionContext = context;
	var saved = context.globalState.get(titleCacheKey) || {};
	Object.keys(saved).forEach(key => issueTitles.set(key, saved[key]));

	titleDecoration = vscode.window.createTextEditorDecorationType({
		after: { color: new vscode.ThemeColor('editorCodeLens.foreground'), fontStyle: 'italic', margin: '0 0 0 2em' }
	});

	var scheduleAll = () => scheduleRefresh();
	context.subscriptions.push(
		titleDecoration,
		vscode.window.onDidChangeVisibleTextEditors(scheduleAll),
		vscode.workspace.onDidChangeTextDocument(e => {
			if (e.document.languageId === 'worklog') scheduleRefresh();
		}),
		vscode.workspace.onDidChangeConfiguration(e => {
			if (e.affectsConfiguration('workloglang')) scheduleAll();
		}),
		vscode.commands.registerCommand('workloglang.refreshIssueTitles', () => {
			fetchedKeys.clear();
			refreshAll();
		})
	);
	refreshAll();
}

function scheduleRefresh() {
	clearTimeout(refreshTimer);
	refreshTimer = setTimeout(refreshAll, 300);
}

function worklogEditors() {
	return vscode.window.visibleTextEditors.filter(editor => editor.document.languageId === 'worklog');
}

function refreshAll() {
	var editors = worklogEditors();
	editors.forEach(decorate);
	if (!showTitles()) return;

	var missing = new Set();
	editors.forEach(editor => {
		for (var i = 0; i < editor.document.lineCount; i++) {
			var m = issueKeyRegex().exec(editor.document.lineAt(i).text);
			if (m && !fetchedKeys.has(m[1].toUpperCase())) missing.add(m[1].toUpperCase());
		}
	});
	if (missing.size) fetchTitles([...missing]);
}

/** @param {vscode.TextEditor} editor */
function decorate(editor) {
	if (!showTitles()) {
		editor.setDecorations(titleDecoration, []);
		return;
	}
	var decorations = [];
	for (var i = 0; i < editor.document.lineCount; i++) {
		var line = editor.document.lineAt(i);
		var m = issueKeyRegex().exec(line.text);
		var title = m && issueTitles.get(m[1].toUpperCase());
		if (title) {
			decorations.push({ range: new vscode.Range(i, line.text.length, i, line.text.length), renderOptions: { after: { contentText: title } } });
		}
	}
	editor.setDecorations(titleDecoration, decorations);
}

/** @param {string[]} keys */
async function fetchTitles(keys) {
	var user = (process.env.JiraUsername || '').trim();
	var token = (process.env.JiraAccessToken || '').trim();
	if (!user || !token) return;
	keys.forEach(key => fetchedKeys.add(key));

	var auth = 'Basic ' + Buffer.from(`${user}:${token}`).toString('base64');
	var changed = false;
	await Promise.all(keys.map(async key => {
		try {
			var issue = await getJson(`${jiraBaseUrl()}/rest/api/3/issue/${encodeURIComponent(key)}?fields=summary`, auth);
			var summary = issue && issue.fields && issue.fields.summary && issue.fields.summary.trim();
			if (summary && issueTitles.get(key) !== summary) {
				issueTitles.set(key, summary);
				changed = true;
			}
		} catch (err) {
			getOutputChannel().appendLine(`Could not load the title for ${key}: ${err.message}`);
		}
	}));

	if (changed) {
		extensionContext.globalState.update(titleCacheKey, Object.fromEntries(issueTitles));
		worklogEditors().forEach(decorate);
	}
}

/**
 * @param {string} url
 * @param {string} auth
 * @returns {Promise<any>}
 */
function getJson(url, auth) {
	return new Promise((resolve, reject) => {
		var req = https.get(url, { headers: { Authorization: auth, Accept: 'application/json' }, timeout: 15000 }, res => {
			var body = '';
			res.setEncoding('utf8');
			res.on('data', chunk => body += chunk);
			res.on('end', () => {
				if (res.statusCode === 404) return resolve(null);
				if (res.statusCode < 200 || res.statusCode >= 300) return reject(new Error(`HTTP ${res.statusCode}`));
				try { resolve(JSON.parse(body)); } catch (err) { reject(err); }
			});
		});
		req.on('timeout', () => req.destroy(new Error('timed out')));
		req.on('error', reject);
	});
}

var envHelp = {
	JiraUsername: 'your Atlassian account email.',
	JiraAccessToken: 'create one at https://id.atlassian.com/manage-profile/security/api-tokens',
	TempoToken: 'create one at https://rollick.atlassian.net/plugins/servlet/ac/io.tempo.jira/tempo-app#!/configuration/api-integration',
	JiraAccountId: 'the id at the end of your Atlassian profile page URL.'
};

/** @type {vscode.OutputChannel | undefined} */
var outputChannel;

function getOutputChannel() {
	if (!outputChannel) {
		outputChannel = vscode.window.createOutputChannel('Worklog');
	}
	return outputChannel;
}


// this method is called when your extension is deactivated
function deactivate() {
	if (outputChannel) outputChannel.dispose();
}

module.exports = {
	activate,
	deactivate
}
