const fs = require("fs");
const path = require("path");

const jsSourceDir = path.resolve(__dirname, "src/js");

function getEntries() {
	const entries = {};
	const files = fs.readdirSync(jsSourceDir, { withFileTypes: true });

	files.forEach((file) => {
		if (!file.isFile() || path.extname(file.name) !== ".js") {
			return;
		}

		const entryName = path.basename(file.name, ".js");
		entries[entryName] = `./src/js/${file.name}`;
	});

	return entries;
}

module.exports = function getWebpackConfig(options = {}) {
	const mode = options.mode || "production";
	const minimize =
		typeof options.minimize === "boolean"
			? options.minimize
			: mode === "production";

	return {
		mode,
		entry: getEntries(),
		output: {
			filename: "[name].bundle.js",
		},
		module: {
			rules: [
				{
					test: /\.css$/,
					use: ["style-loader", "css-loader"],
				},
			],
		},
		optimization: {
			minimize,
		},
	};
};
