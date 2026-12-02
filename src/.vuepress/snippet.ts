import { readFileSync } from "node:fs";
import { snippet } from "@mdit/plugin-snippet";
import type { Plugin } from "vuepress/core";
import { path } from "vuepress/utils";

export const snippetPlugin = (): Plugin => (app) => ({
  name: "local-code-snippet",
  extendsMarkdown(md) {
    md.use(snippet, {
      currentPath: (env) => env.filePath,
      projectRoot: app.dir.source(),
      resolvePath: (file) =>
        file.startsWith("@src/") ? app.dir.source(file.slice(5)) : file,
    });

    // Upstream falls back to the entire file when a region is missing.
    md.core.ruler.after("block", "validate_proto_regions", (state) => {
      const files = new Map<string, string>();
      for (const token of state.tokens) {
        const { src, region } = token.meta ?? {};
        if (!src || !region || path.extname(src) !== ".proto") continue;
        let content = files.get(src);
        if (content === undefined) {
          content = readFileSync(src, "utf8");
          files.set(src, content);
        }
        const start = new RegExp(`^\\s*// ?#?region ${region}\\s*$`, "m").exec(content);
        const end = new RegExp(`^\\s*// ?#?endregion ${region}\\s*$`, "m");
        if (!start || !end.test(content.slice(start.index + start[0].length))) {
          throw new Error(`${state.env.filePath}: missing or unclosed region ${region} in ${src}`);
        }
      }
    });
  },
  extendsPage(page) {
    const files = page.markdownEnv.snippetFiles as string[] | undefined;
    if (files) page.deps.push(...new Set(files));
  },
});
