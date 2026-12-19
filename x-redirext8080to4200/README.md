# localhost:8080 からの転送

Node.js の標準モジュールのみを使用するため、依存パッケージのインストールは不要です。

```sh
cd x-redirext8080to4200
npm start
```

ブラウザで http://localhost:8080 にアクセスすると、HTMLから http://192.168.0.4:4200/ へ転送します。
転送先のサーバーは別途起動してください。停止は Ctrl+C です。
