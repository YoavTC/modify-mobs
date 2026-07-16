import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";

// Scale
const minScale = 1;
const maxScale = 200;
const stepScale = 1;

// Boolean fields
const trueAliases = ["true", "True", "1b", "1", "Yes", "yes"];
const falseAliases = ["false", "False", "0b", "0", "No", "no"];
const booleanAliases = trueAliases.concat(falseAliases);

generate("./src/data/modify-mobs/function/process.mcfunction");

async function generate(path: string) {
	let data: string = "# Run `npm run build` to regenerate";

	// Scale
	data += "\n\n" + "# === SCALE ===";
	for (let i = minScale; i <= maxScale; i += stepScale) {
		const s = (i / 10).toFixed(1);
		data += "\n" + buildScale(s);

		if (i % 10 === 0) {
			const whole = (i / 10).toString();
			data += "\n" + buildScale(whole);
		} else if (i < 10) {
			const decimal = s.substring(1);
			data += "\n" + buildScale(decimal);
		}
	}

	// Silent
	data += "\n\n" + "# === SILENT ===";
	booleanAliases.forEach((booleanAlias) => {
		data += "\n" + buildBooleanField("Silent", booleanAlias);
	});

	// AI
	data += "\n\n" + "# === AI ===";
	booleanAliases.forEach((booleanAlias) => {
		data += "\n" + buildBooleanField("NoAI", booleanAlias);
	});

	// Invisible
	data += "\n\n" + "# === INVISIBLE ===";
	booleanAliases.forEach((booleanAlias) => {
		data += "\n" + buildInvisible("Invisible", booleanAlias, true);
	});

	// Visible
	booleanAliases.forEach((booleanAlias) => {
		data += "\n" + buildInvisible("Visible", booleanAlias, false);
	});

	// No Gravity
	data += "\n\n" + "# === GRAVITY ===";
	booleanAliases.forEach((booleanAlias) => {
		data += "\n" + buildNoGravityField("NoGravity", booleanAlias);
	});

	// Gravity
	booleanAliases.forEach((booleanAlias) => {
		data += "\n" + buildNoGravityField("Gravity", booleanAlias, true);
	});

	await writeFile(path, data);
}

function buildScale(scale: string): string {
	return `execute if data entity @s {CustomName:"Scale:${scale}"} run return run data merge entity @s {attributes:[{id:"scale",base:${scale}}],CustomName:{}}`;
}

function buildBooleanField(
	fieldName: string,
	alias: string,
	reverse: boolean = false,
): string {
	const aliasValue = trueAliases.includes(alias);
	return `execute if data entity @s {CustomName:"${fieldName}:${alias}"} run return run data merge entity @s {${fieldName}:${aliasValue},CustomName:{}}`;
}

function buildInvisible(fieldName: string, alias: string, reverse: boolean) {
	let aliasValue = trueAliases.includes(alias) ? 1 : -1;
	if (reverse) aliasValue *= -1;

	return `execute if data entity @s {CustomName:"${fieldName}:${alias}"} run return run data merge entity @s {active_effects:[{id:"minecraft:invisibility",amplifier:0,duration:${aliasValue},show_particles:0b}],CustomName:{}}`;
}

function buildNoGravityField(
	fieldName: string,
	alias: string,
	reverse: boolean = false,
): string {
	let aliasValue = trueAliases.includes(alias);
	if (reverse) aliasValue = !aliasValue;
	return `execute if data entity @s {CustomName:"${fieldName}:${alias}"} run return run data merge entity @s {NoGravity:${aliasValue},CustomName:{}}`;
}
