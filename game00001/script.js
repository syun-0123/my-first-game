const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// --- 1. 画面サイズと解像度の設定 ---
const dpr = window.devicePixelRatio || 1;
const w = window.innerWidth;
const h = window.innerHeight;

canvas.width = w * dpr;
canvas.height = h * dpr;
canvas.style.width = w + 'px';
canvas.style.height = h + 'px';

ctx.scale(dpr, dpr);

// --- 2. 敵キャラクターの設定 ---
const enemy = {
    img: new Image(),
    // 画面中央に配置する計算 (画面幅/2 - 画像幅/2)
    x: w / 2 - 225, 
    y: 100,
    width: 450,
    height: 300,
 // --- HPを追加 ---
    maxHp: 100,
    hp: 100
};

enemy.img.src = 'img/enemy.png';

// 画像が読み込まれたら描画
enemy.img.onload = () => {
    draw();
};

// --- 3. 描画処理 ---
function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(enemy.img, enemy.x, enemy.y, enemy.width, enemy.height);
 // 2. HPゲージの枠（黒）
    const barWidth = 200;
    const barHeight = 20;
    const barX = w / 2 - barWidth / 2;
    const barY = enemy.y - 30; // 敵の少し上に配置

    ctx.fillStyle = "black";
    ctx.fillRect(barX, barY, barWidth, barHeight);

    // 3. 残りHPのバー（赤）
    const hpRate = enemy.hp / enemy.maxHp; // 残りHPの割合
    ctx.fillStyle = "red";
    ctx.fillRect(barX, barY, barWidth * hpRate, barHeight);
}

// --- 4. じゃんけんバトル処理 ---
// (draw関数の外に出す必要があります)
function play(playerChoice) {
    const choices = ['rock', 'scissors', 'paper'];
    const enemyChoice = choices[Math.floor(Math.random() * 3)];
    
    let result = "";
    if (playerChoice === enemyChoice) {
        result = "あいこ！";
    } else if (
        (playerChoice === 'rock' && enemyChoice === 'scissors') ||
        (playerChoice === 'scissors' && enemyChoice === 'paper') ||
        (playerChoice === 'paper' && enemyChoice === 'rock')
    ) {
        result = "かち！";
        // --- HPを減らす処理 ---
        enemy.hp -= 20; 
        if (enemy.hp < 0) enemy.hp = 0; // 0以下にならないように
    } else {
        result = "負け…";
    }

    // 画面を再描画してHPバーを更新
    draw();

    // 敵を倒した時の処理
    if (enemy.hp <= 0) {
        alert("敵を倒した！おめでとう！");
        // 必要ならここでリセット処理など
    } else {
        alert("敵は " + enemyChoice + " を出した！\n" + result);
    }
}