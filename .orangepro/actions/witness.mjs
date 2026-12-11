const { getDependencyVersionEdits } = await import(process.cwd() + "/packages/apply-release-plan/src/version-package.ts");
const edits = getDependencyVersionEdits({ name: "pkg-b", version: "1.0.0", dependencies: { "pkg-a": "^1.0.0" } }, [{ name: "pkg-a", type: "minor", oldVersion: "1.0.0", newVersion: "1.1.0", changesets: [], dir: "/x" }], { cwd: process.cwd(), updateInternalDependencies: "patch", onlyUpdatePeerDependentsWhenOutOfRange: false });
console.log(JSON.stringify({ edits }));
