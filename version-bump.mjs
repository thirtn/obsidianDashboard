 import { readFileSync, writeFileSync } from "fs";

 const pkg = JSON.parse(readFileSync("package.json", "utf-8"));
 const manifest = JSON.parse(readFileSync("manifest.json", "utf-8"));

 manifest.version = pkg.version;
 writeFileSync("manifest.json", JSON.stringify(manifest, null, 2) + "\n");

 let versions = {};
 try {
   versions = JSON.parse(readFileSync("versions.json", "utf-8"));
 } catch {
   // versions.json may not exist yet
 }
 versions[pkg.version] = manifest.minAppVersion;
 writeFileSync("versions.json", JSON.stringify(versions, null, 2) + "\n");

 console.log(`Bumped version to ${pkg.version}`);
