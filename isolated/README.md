# EC共通writer接続の隔離アダプター

開始HEAD: `8f82f80ca5b2dfb11b4efa88536c762c713035e2`（Draft #22）。

`operations-adapter.mjs` は既存design IDとpiercing/earring数量の手動更新・複数明細棚卸をSales-Manager #127の共通 `operation-client` / `executeOperation` に接続する。名称/新規作成/削除を数量APIに偽装しない。client注入による隔離compositionだけで、実HTML・既存flushDesigns・60件の保護回帰を変更しない。

正本 `accessoryStock/shared.designs` と既存予約ledger/authority/receiptを利用し、null/欠落と0を区別する。T-shirtsと混在するPOS/取消も同一transactionで処理。UNKNOWNや競合のpending操作は同IDのまま保持し、直書きへfallbackしない。

同じ親にSales-Manager/T-shirts-Stock/Accessoriesを配置してSales内 `isolated/method-b/operations.test.mjs` を実行する。最終新規34 + 既存Emulator97 + 保護回帰60 = 191 PASS、FAIL0/SKIP0。詳細・raw証拠・未検証範囲は [Sales報告](https://github.com/ICELOLLYjp/Sales-Manager/blob/codex/ec-shared-writer-20261027/docs/EC_OPERATIONS_ISOLATED_20261202.md)。旧PHP fixture不足の20件は合格に含めない。

正式authority/独立restore anchor未確定。固定demo Emulator専用。実在庫接続・Rules変更・配備・mergeなし、追加月額固定費0円。
