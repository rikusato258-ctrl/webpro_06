# webpro_06

Webプログラミング最終課題のリポジトリである．Express と EJS で，３つの一覧システム（OW キャラクター解説，千葉県観光スポット一覧，山梨県キャンプ場一覧）を作った．

## 課題のファイル一覧

授業の例題のファイル（`app.js` から `app8.js`，`keiyo` で始まるファイルなど）は，課題とは別のものである．課題のファイルは，次の表のとおりである．

### 仕様書

| 種類 | 対象 | ファイル |
|---|---|---|
| 開発者向け | OW キャラクター解説システム | [report_md_info/overwatch.md](report_md_info/overwatch.md) |
| 開発者向け | 千葉県観光スポット一覧システム | [report_md_info/chiba.md](report_md_info/chiba.md) |
| 開発者向け | 山梨県キャンプ場一覧システム | [report_md_info/campsite.md](report_md_info/campsite.md) |
| 管理者向け | ３つのシステム全体 | [report_md_info/administrator.md](report_md_info/administrator.md) |
| 利用者向け | 山梨県キャンプ場一覧システム | [report_md_info/camp_user.md](report_md_info/camp_user.md) |

仕様書で使っている画像は，`public/report_image` にある．

### プログラム

| 種類 | ファイル |
|---|---|
| サーバー（３つのシステムを動かす） | `w_report.js` |
| データ | `ow_data.js`，`spot_data.js`，`camp_data.js` |
| 画面（EJS） | `views/ow.ejs`，`views/ow_detail.ejs`，`views/ow_edit.ejs`，`views/spot.ejs`，`views/spot_detail.ejs`，`views/spot_edit.ejs`，`views/camp.ejs`，`views/camp_detail.ejs`，`views/camp_edit.ejs` |
| 画面（HTML） | `public/ow_new.html`，`public/spot_new.html`，`public/camp_new.html` |
| CSS | `public/ow.css`，`public/spot.css`，`public/camp.css` |
| 画像 | `public/image` |

## 動かし方

詳しくは，[管理者向け仕様書](report_md_info/administrator.md)を参照すること．

```text
npm install
node w_report.js
```

起動したあと，ブラウザで，次のアドレスを開く．

| システム | アドレス |
|---|---|
| OW キャラクター解説システム | `http://localhost:8080/ow` |
| 千葉県観光スポット一覧システム | `http://localhost:8080/spot` |
| 山梨県キャンプ場一覧システム | `http://localhost:8080/camp` |
