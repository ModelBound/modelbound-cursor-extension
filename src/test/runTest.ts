import * as fs from 'fs';
import { createServer } from 'http';
import type { AddressInfo } from 'net';
import * as os from 'os';
import * as path from 'path';
import { downloadAndUnzipVSCode, runTests } from '@vscode/test-electron';

/** VS Code 1.139+ macOS builds ship `Code` only; @vscode/test-electron still points at `Electron`. */
function resolveVscodeExecutable(defaultPath: string): string {
  if (fs.existsSync(defaultPath)) return defaultPath;
  if (process.platform === 'darwin') {
    const code = path.join(path.dirname(defaultPath), 'Code');
    if (fs.existsSync(code)) return code;
  }
  return defaultPath;
}

const NO_PLAN = 'This uses the ModelBound platform, which needs a plan. Local checks work without an account. See https://modelbound.co/platform';

/** Answers like the real platform. The tests choose the account with POST /account. */
async function startPlatform(): Promise<string> {
  let account = 'none';
  const calls: string[] = [];
  const server = createServer(async (req, res) => {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    const send = (value: unknown) => { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify(value)); };
    if (req.url === '/account') { account = raw; calls.length = 0; return send({}); }
    if (req.url === '/calls') return send(calls);
    if (req.url === '/auth') return send({ valid: true });
    const { id, params } = JSON.parse(raw || '{}');
    const tool = params?.name as string;
    calls.push(tool);
    const answer = (data: Record<string, unknown>, isError = false) =>
      send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: isError ? `[MCP_ERROR] ${data.error}: ${data.message}` : JSON.stringify(data) }], structuredContent: data, ...(isError ? { isError } : {}) } });
    if (account === 'none') return answer({ error: 'plan_required', message: NO_PLAN }, true);
    const skill_id = '11111111-1111-4111-8111-111111111111';
    if (tool === 'sync_skill_from_ide') return answer(account === 'conflict' ? { action: 'conflict', skill_id, message: 'Edited in both places.' } : { action: 'updated', skill_id, slug: 'demo' });
    return answer({ skill_id, slug: 'demo', body_md: '# The cloud copy\n' });
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

async function main(): Promise<void> {
  try {
    const platform = await startPlatform();
    const extensionDevelopmentPath = path.resolve(__dirname, '../../');
    const extensionTestsPath = path.resolve(__dirname, './suite/index');
    const testWorkspace = path.resolve(__dirname, '../../test-workspace');
    const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mb-vsc-'));
    fs.mkdirSync(path.join(userDataDir, 'User'), { recursive: true });
    fs.writeFileSync(path.join(userDataDir, 'User', 'settings.json'), JSON.stringify({ 'modelbound.mcpUrl': platform }));
    const launchArgs = [
      testWorkspace,
      '--disable-extensions',
      '--disable-gpu',
      '--no-sandbox',
      `--user-data-dir=${userDataDir}`,
    ];

    const extensionTestsEnv = { MODELBOUND_API_KEY: '', MODELBOUND_AUTH_CHECK_URL: `${platform}/auth`, TEST_PLATFORM_URL: platform };
    const runOptions = { extensionDevelopmentPath, extensionTestsPath, launchArgs, extensionTestsEnv };
    const vscodeExecutablePath = process.env.VSCODE_PATH ?? resolveVscodeExecutable(await downloadAndUnzipVSCode(runOptions));

    await runTests({
      ...runOptions,
      vscodeExecutablePath,
    });
    process.exit(0);
  } catch (err) {
    console.error('Failed to run extension tests', err);
    process.exit(1);
  }
}

main();
