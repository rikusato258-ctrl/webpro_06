
```mermaid
stateDiagram-v2
    [*] --> ロール別の一覧表示
    ロール別の一覧表示 --> タンク: 一覧からTANKを選択
    ロール別の一覧表示 --> DPS: 一覧からDPSを選択
    ロール別の一覧表示 --> サポート: 一覧からSUPPORTを選択

    state タンク {
        [*] --> TANK一覧
        TANK一覧 --> TANKキャラの詳細表示
        TANKキャラの詳細表示 --> TANKキャラの詳細編集
        TANK削除ボタン --> TANKキャラの詳細表示
        TANKキャラの詳細編集 --> TANK登録
        TANK一覧 --> TANK追加画面: キャラクターの追加
        TANK追加画面 --> TANK登録: 追加の登録
        TANK登録 --> TANKキャラの詳細表示
    }

    state DPS {
        [*] --> DPS一覧
        DPS一覧 --> DPSキャラの詳細表示
        DPSキャラの詳細表示 --> DPSキャラの詳細編集
        DPS削除ボタン --> DPSキャラの詳細表示
        DPSキャラの詳細編集 --> DPS登録
        DPS一覧 --> DPS追加画面: キャラクターの追加
        DPS追加画面 --> DPS登録: 追加の登録
        DPS登録 --> DPSキャラの詳細表示
    }

    state サポート {
        [*] --> SUPPORT一覧
        SUPPORT一覧 --> SUPPORTキャラの詳細表示
        SUPPORTキャラの詳細表示 --> SUPPORTキャラの詳細編集
        SUPPORT削除ボタン --> SUPPORTキャラの詳細表示
        SUPPORTキャラの詳細編集 --> SUPPORT登録
        SUPPORT一覧 --> SUPPORT追加画面: キャラクターの追加
        SUPPORT追加画面 --> SUPPORT登録: 追加の登録
        SUPPORT登録 --> SUPPORTキャラの詳細表示
    }
```