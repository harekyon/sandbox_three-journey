import { resolve } from "path";
import { defineConfig } from "vite";
import copy from "rollup-plugin-copy";

const routesRoot = resolve(__dirname, "routes");
const publicDir = resolve(__dirname, "public");
const srcDir = resolve(__dirname, "src");
const projectRoot = __dirname;

const BASEPATH = "/aaa/";

// HTMLファイル内のエイリアスを解決するプラグイン
function htmlAliasPlugin() {
  return {
    name: "html-alias",
    transformIndexHtml(html) {
      // @src/をbaseパス付きのパスに変換（BASEPATHは既に末尾にスラッシュがあるので、src/を直接結合）
      html = html.replace(/@src\//g, BASEPATH + "src/");
      // @public/をbaseパス付きのパスに変換（publicフォルダはbaseパス配下として扱われる）
      html = html.replace(/@public\//g, BASEPATH);
      // @/を../に変換（プロジェクトルートへの相対パス）
      html = html.replace(/@\//g, "../");
      return html;
    },
  };
}

export default defineConfig({
  root: routesRoot,
  publicDir,
  plugins: [htmlAliasPlugin()],
  resolve: {
    alias: {
      "@/": projectRoot + "/",
      "@src/": srcDir + "/",
      "@public/": publicDir + "/",
      "/src": srcDir,
      // baseパスが設定されている場合のエイリアス
      [BASEPATH + "src"]: srcDir,
    },
  },
  esbuild: {
    // drop: ["console", "debugger"],
    drop: process.env.NODE_ENV === "production" ? ["console", "debugger"] : [],
  },
  server: {
    host: false,
    hmr: true, // HMRを無効にする
  },
  base: BASEPATH,
  build: {
    outDir: resolve(__dirname, "dist"),
    assetsDir: "assets", // アセットの出力ディレクトリをカスタマイズ
    rollupOptions: {
      plugins: [
        copy({
          targets: [
            { src: "notice_assets", dest: "dist" }, // notice_assets → dist/popup にコピー
          ],
          hook: "writeBundle",
        }),
      ],
      input: {
        main: resolve(routesRoot, "index.html"),
        sub_page: resolve(routesRoot, "sub-page/index.html"),
        sub_sub_page: resolve(routesRoot, "sub-page/sub-sub-page/index.html"),
      },
      // ハッシュ値を生成しない
      output: {
        entryFileNames: `assets/[name].js`,
        chunkFileNames: `assets/[name].js`,
        assetFileNames: `assets/[name].[ext]`,
      },
    },
  },
});
