### 1.1 typescriptの環境構築(feature/1_1_Setting_Things_up)
(1) typescriptをインストール
```
npm i -D typescript
```

(2) typescriptの初期化処理
```
npx tsc --init
```

(3) 設定ファイルを修正
```
"jsx": "react",  
```

```
"strict": false /* Enable all strict type-checking options. */,
```


(4) index.htmlとapp.tsxを追加

(5) 一旦実行
以下のコマンドを実行
```
npm run dev
npx serve .
```

### 1.2 Our First JSX

