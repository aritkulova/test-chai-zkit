import { createHardhatRuntimeEnvironment } from "hardhat/hre";
import path from "path";
import { fileURLToPath } from "url";
import hre from "hardhat";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function useFixtureProject(fixtureProjectName: string, networkName = "hardhat") {
  beforeEach("Loading hardhat environment", async function () {
    this._cwd = process.cwd();

    const projectPath = path.join(__dirname, "fixture-projects", fixtureProjectName);
    const configPath = path.join(projectPath, "hardhat.config.ts");

    process.chdir(projectPath);
    process.env.HARDHAT_NETWORK = networkName;

    await hre.tasks.getTask("compile").run({ quiet: true });

    await hre.tasks.getTask(["zkit", "compile"]).run({ quiet: true });
    await hre.tasks.getTask(["zkit", "verifiers"]).run({ quiet: true });

    this.hre = await createHardhatRuntimeEnvironment(
      (await import(configPath)).default,
      { config: configPath },
      projectPath,
    );
  });

  afterEach("Resetting hardhat", function () {
    hre.tasks.getTask("clean").run({});
  });
}
