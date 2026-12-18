flowchart TB
    A([開始]) --> B[ロール別の一覧表示]

    B --> T1
    B --> D1
    B --> S1

    subgraph TANK
        direction TB
        T1[TANK一覧] --> T2[TANKキャラの詳細表示]
        T2 --> T3[TANKキャラの詳細編集]
        T3 --> T4[登録]
        T4 --> T2

        T1 -->|キャラクターの追加| T5[TANK追加画面]
        T5 --> T6[登録]
        T6 --> T2

        T7[削除ボタン] --> T2
    end

    subgraph DPS
        direction TB
        D1[DPS一覧] --> D2[DPSキャラの詳細表示]
        D2 --> D3[DPSキャラの詳細編集]
        D3 --> D4[登録]
        D4 --> D2

        D1 -->|キャラクターの追加| D5[DPS追加画面]
        D5 --> D6[登録]
        D6 --> D2

        D7[DPS削除ボタン] --> D2
    end

    subgraph SUPPORT
        direction TB
        S1[SUPPORT一覧] --> S2[SUPPORTキャラの詳細表示]
        S2 --> S3[SUPPORTキャラの詳細編集]
        S3 --> S4[登録]
        S4 --> S2

        S1 -->|キャラクターの追加| S5[SUPPORT追加画面]
        S5 --> S6[登録]
        S6 --> S2

        S7[削除ボタン] --> S2
    end