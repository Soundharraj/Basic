module.exports = {
    default: {
        require: ["tests/stepdef/*.step.js",
            "tests/Support/exe.js",
            "tests/Support/hooks.js"
        ],
        paths: ["tests/features/*.feature"],
        publishQuiet: true,
        format: [
            "progress",
            "json:reports/cucumber_report.json"
        ]
    }
};