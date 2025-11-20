# Vite × Vanilla TS Starter Template

### 環境

- node: v20.19.4
- npm: 10.8.2
- vite: ^7.2.2

- css: scss

### コマンド

- npm run dev
- npm run build
- npm run preview

### 下層ページの処理

vite.config.js にルーティングの設定が書かれている。<br/>
テンプレート作成時、プロジェクトのルートディレクトリに下層ページフォルダが蓄積し、視認性が悪くなっていたので、routes フォルダに index.html(下層も含む) を配置して、vite が認識出来るようにしました。

### @エイリアス

src は @src/, public は @public/ で該当フォルダにアクセス出来る。

### ベースディレクトリの設定

vite.config.ts の BASEPATH に、好きなディレクトリ名を書くと、そのディレクトリをベースディレクトリに出来ます。
