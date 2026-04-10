import { parallel, series, task } from "just-scripts";
import {
	CopyTaskParameters,
	cleanTask,
	cleanCollateralTask,
	copyTask,
	mcaddonTask,
	setupEnvironment,
	ZipTaskParameters,
	STANDARD_CLEAN_PATHS,
	DEFAULT_CLEAN_DIRECTORIES,
	getOrThrowFromProcess,
	watchTask,
} from "@minecraft/core-build-tasks";
import path from "path";

setupEnvironment(path.resolve(__dirname, ".env"));
const projectName = getOrThrowFromProcess("PROJECT_NAME");

const copyTaskOptions: CopyTaskParameters = {
	copyToBehaviorPacks: [`./behavior_packs/${projectName}`],
	copyToScripts: [],
	copyToResourcePacks: [],
};

const mcaddonTaskOptions: ZipTaskParameters = {
	...copyTaskOptions,
	outputFile: `./dist/packages/${projectName}.mcaddon`,
};

task("clean-local", cleanTask(DEFAULT_CLEAN_DIRECTORIES));
task("clean-collateral", cleanCollateralTask(STANDARD_CLEAN_PATHS));
task("clean", parallel("clean-local", "clean-collateral"));
task("copyArtifacts", copyTask(copyTaskOptions));
task("package", series("clean-collateral", "copyArtifacts"));
task(
	"local-deploy",
	watchTask(
		["behavior_packs/**/*.{json,png}"],
		series("clean-local", "package")
	)
);
task("createMcaddonFile", mcaddonTask(mcaddonTaskOptions));
task("mcaddon", series("clean-local", "createMcaddonFile"));