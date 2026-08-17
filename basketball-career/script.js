let player = {
    name: "",
    number: 23,
    position: "PG",
    team: "台灣高中甲級球隊",
    league: "台灣高中籃球聯賽 (HBL)",
    stats: { three: 0, layup: 0, passing: 0, rebound: 0, speed: 0 },
    points: 5,
    week: 1,
    fame: 10,
    energy: 100,
    trust: 50, // 教練信任度 (0-100)
    injury: 0,
    badges: [],
    archetype: null,
    rings: 0,
    fmvp: 0,
    socialMsg: "籃球社群正在關注你的第一場比賽表現..."
};

const positionBaseStats = {
    PG: { three: 75, layup: 65, passing: 80, rebound: 40, speed: 85 },
    SG: { three: 80, layup: 75, passing: 60, rebound: 45, speed: 80 },
    SF: { three: 70, layup: 75, passing: 65, rebound: 65, speed: 75 },
    PF: { three: 50, layup: 70, passing: 50, rebound: 85, speed: 65 },
    C:  { three: 40, layup: 75, passing: 45, rebound: 90, speed: 55 }
};

const basketballLeagues = {
    TAIWAN: { name: "台灣職業聯賽 (TPBL / PLG)", teams: ["新北國王", "台北富邦勇士", "桃園璞園領航猿", "福爾摩沙夢想家", "高雄17直播鋼鐵人", "新竹御頂攻城獅", "新北中信特攻", "台新戰神"] },
    CHINA: { name: "中國男子籃球職業聯賽 (CBA)", teams: ["遼寧飛豹", "廣東宏遠", "浙江稠州金租", "新疆伊力特", "深圳馬可波羅", "北京首鋼", "上海大鯊魚", "浙江廣廈"] },
    USA: { name: "美國國家籃球協會 (NBA)", teams: ["明尼蘇達灰狼", "洛杉磯湖人", "金州勇士", "波士頓塞爾提克", "密爾瓦基公鹿", "費城76人", "鳳凰城太陽", "丹佛金塊", "邁阿密熱火", "聖安東尼奧馬刺"] }
};

// 包含三個選項：一個正確、兩個錯誤（選錯會扣能力值！）
const riskyEvents = [
    {
        title: "⚡ 關鍵戰術執行分歧",
        text: "讀秒階段落後 1 分，教練喊了暫停佈署戰術，但防守陣型出現了空隙。你決定怎麼做？",
        choices: [
            { text: "嚴格執行教練戰術，傳給底角空檔隊友（正確）", correct: true, effect: () => { player.trust += 10; player.stats.passing += 3; player.socialMsg = "球迷：『團隊意識滿分！這才是合格的控球！』"; } },
            { text: "不理教練，直接自己強行單打超大號三分（錯誤）", correct: false, effect: () => { player.trust -= 15; player.stats.three -= 3; player.socialMsg = "球迷：『太獨了吧！教練臉都綠了，教練信任大跌！』"; } },
            { text: "過度猶豫傳球失誤，被對手完成快攻絕殺（錯誤）", correct: false, effect: () => { player.trust -= 20; player.stats.speed -= 3; player.socialMsg = "酸民：『關鍵時刻手軟，完全扛不起壓力。』"; } }
        ]
    },
    {
        title: "🏋️ 高強度自主加練方針",
        text: "訓練結束後，體能教練建議你今晚加強某個項目，你決定練哪一項才能達到最大效果？",
        choices: [
            { text: "針對你的主打位置進行核心與投籃定點強化（正確）", correct: true, effect: () => { player.stats.three += 3; player.stats.layup += 2; player.socialMsg = "球迷：『這訓練強度太自律了，未來可期！』"; } },
            { text: "盲目跟風重量訓練，結果導致肌肉過度疲勞拉傷（錯誤）", correct: false, effect: () => { player.energy -= 20; player.stats.speed -= 3; player.socialMsg = "酸民：『訓練過度了吧，狀態反而下滑了。』"; } },
            { text: "放棄加練跑去跟網紅直播連線搏版面（錯誤）", correct: false, effect: () => { player.trust -= 10; player.stats.passing -= 3; player.socialMsg = "酸民：『不務正業！球技沒見長進，整天想網紅的事。』"; } }
        ]
    }
];

document.getElementById("start-game-btn").addEventListener("click", () => {
    const nameInput = document.getElementById("player-name").value.trim();
    const numberInput = document.getElementById("player-number").value;
    const positionSelect = document.getElementById("player-position").value;

    if (!nameInput) { alert("請輸入球員姓名！"); return; }

    player.name = nameInput;
    player.number = numberInput;
    player.position = positionSelect;
    player.stats = { ...positionBaseStats[positionSelect] };

    document.getElementById("creation-screen").style.display = "none";
    document.getElementById("game-screen").style.display = "block";

    updateUI();
    document.getElementById("story-box").innerHTML = `<strong>📖 傳奇展開：</strong> 身為 ${player.position}，背負 #${player.number} 號球衣，在 HBL 點燃戰火！<br><span style="color: #34d399;">獲得 5 點自由訓練點數！</span>`;
});

function updateUI() {
    document.getElementById("display-info").innerText = `${player.name} #${player.number} (${player.position})`;
    document.getElementById("current-team").innerText = `${player.team} (${player.league})`;
    document.getElementById("week-num").innerText = player.week;
    document.getElementById("energy-val").innerText = player.energy;
    document.getElementById("trust-val").innerText = player.trust;
    document.getElementById("social-feed").innerText = `💬 籃球社群：${player.socialMsg}`;

    document.getElementById("stat-three").innerText = player.stats.three;
    document.getElementById("stat-layup").innerText = player.stats.layup;
    document.getElementById("stat-passing").innerText = player.stats.passing;
    document.getElementById("stat-rebound").innerText = player.stats.rebound;
    document.getElementById("stat-speed").innerText = player.stats.speed;
    document.getElementById("training-points").innerText = player.points;
    document.getElementById("trophy-box").innerHTML = `💍 冠軍戒指：${player.rings} | 🏆 FMVP：${player.fmvp}`;

    checkBadgesAndArchetype();
}

function checkBadgesAndArchetype() {
    player.badges = [];
    if (player.stats.three >= 85) player.badges.push("🎯 外線神射手");
    if (player.stats.layup >= 85) player.badges.push("⚡ 腳踝終結者");
    if (player.stats.passing >= 85) player.badges.push("🧠 戰術大師");
    if (player.stats.rebound >= 85) player.badges.push("🛡️ 禁區大鎖");
    if (player.stats.speed >= 85) player.badges.push("💨 閃電俠");

    const badgeContainer = document.getElementById("badge-container");
    badgeContainer.innerHTML = player.badges.length > 0 ? player.badges.map(b => `<span class="badge-tag">${b}</span>`).join("") : `<span class="no-badge">任一能力達 85 解鎖徽章</span>`;

    // 檢查天賦風格解鎖
    if (!player.archetype) {
        for (let key in player.stats) {
            if (player.stats[key] >= 90) {
                triggerArchetypeModal(key);
                break;
            }
        }
    }
}

function upgradeStat(statKey) {
    if (player.injury > 0) { alert("傷病中無法訓練！"); return; }
    if (player.points > 0) {
        player.points--;
        player.stats[statKey] += 2;
        updateUI();
    } else {
        alert("訓練點數不足！");
    }
}

function restPlayer() {
    player.energy = Math.min(100, player.energy + 30);
    if (player.injury > 0) player.injury--;
    document.getElementById("story-box").innerHTML = `🛌 安排了完整物理治療與休養，體力大幅回升！`;
    updateUI();
}

function commercialActivity() {
    if (player.energy < 20) { alert("體力不足！"); return; }
    player.energy -= 20;
    player.fame += 4;
    player.socialMsg = "球迷：『這球星商業價值真高，到哪都是焦點！』";
    document.getElementById("story-box").innerHTML = `💰 參加品牌代言活動，名氣大增！`;
    updateUI();
}

document.getElementById("next-week-btn").addEventListener("click", () => {
    if (player.injury > 0) {
        player.injury--;
        document.getElementById("story-box").innerHTML = `🏥 積極復健中（傷病剩餘 ${player.injury} 週）`;
        updateUI();
        return;
    }
    if (player.energy < 15) { alert("⚠️ 體力過低，請先安排休養！"); return; }

    player.week++;
    player.points += 4;
    player.energy -= 15;

    const storyBox = document.getElementById("story-box");

    // 階段性重大轉折與合約年
    if (player.week === 6) {
        triggerContractOffer("TAIWAN", "🎓 **【合約年】台灣職籃震撼彈！** 頂薪報價來襲：");
    } else if (player.week === 12) {
        triggerContractOffer("CHINA", "✈️ **【合約年】中國 CBA 豪門招攬：**");
    } else if (player.week === 18) {
        triggerContractOffer("USA", "🔥 **【合約年】美夢成真！登陸 NBA：**");
    } else {
        // 隨機觸發三選一高風險抉擇事件
        const randomEvent = riskyEvents[Math.floor(Math.random() * riskyEvents.length)];
        let html = `📅 生涯第 ${player.week} 週：<br><br><strong>${randomEvent.title}</strong><br>${randomEvent.text}<br><br><span style="color: #60a5fa;">👉 三選一抉擇（選錯將扣除對應能力值）：</span><div style="margin-top: 8px; display: flex; flex-direction: column; gap: 6px;">`;
        
        randomEvent.choices.forEach((choice, index) => {
            html += `<button class="btn-choice" onclick="makeRiskyChoice(${index}, ${riskyEvents.indexOf(randomEvent)})">${choice.text}</button>`;
        });
        html += `</div>`;
        storyBox.innerHTML = html;
    }
    updateUI();
});

function makeRiskyChoice(choiceIndex, eventIndex) {
    const event = riskyEvents[eventIndex];
    const choice = event.choices[choiceIndex];
    choice.effect();

    const resultHTML = choice.correct 
        ? `✅ **判斷正確！** 完美處理，教練信任度上升，能力獲得提升！` 
        : `❌ **判斷錯誤！** 發生失誤，教練信任下降，且部分能力值遭到倒扣！`;

    document.getElementById("story-box").innerHTML = `${resultHTML}<br><br><em>你選擇了：${choice.text}</em>`;
    updateUI();
}

function triggerContractOffer(leagueKey, titleText) {
    const targetLeague = basketballLeagues[leagueKey];
    let shuffled = [...targetLeague.teams].sort(() => 0.5 - Math.random());
    let offers = shuffled.slice(0, 3);

    document.getElementById("contract-desc").innerHTML = titleText;
    const offerList = document.getElementById("offer-list");
    offerList.innerHTML = "";

    offers.forEach(teamName => {
        const btn = document.createElement("button");
        btn.className = "offer-btn";
        btn.innerText = `加盟 【${targetLeague.name}】 ${teamName}`;
        btn.onclick = () => {
            player.league = targetLeague.name;
            player.team = teamName;
            player.rings += 1; // 奪冠加成
            player.fmvp += 1;
            document.getElementById("contract-modal").style.display = "none";
            document.getElementById("story-box").innerHTML = `🎉 **總冠軍與FMVP到手！** 你帶領 **${teamName}** 奪下總冠軍，戒指 +1！`;
            updateUI();
        };
        offerList.appendChild(btn);
    });
    document.getElementById("contract-modal").style.display = "flex";
}

function triggerArchetypeModal(statKey) {
    player.archetype = "解鎖";
    const modal = document.getElementById("archetype-modal");
    const list = document.getElementById("archetype-list");
    list.innerHTML = "";

    const styles = [
        { name: "🔥 柯瑞式無球跑動神射手（三分爆發）", effect: () => { player.stats.three += 5; } },
        { name: "⚡ 詹姆斯式全能坦克切入（速度與對抗提升）", effect: () => { player.stats.speed += 5; player.stats.layup += 3; } }
    ];

    styles.forEach(style => {
        const btn = document.createElement("button");
        btn.className = "offer-btn";
        btn.innerText = style.name;
        btn.onclick = () => {
            style.effect();
            modal.style.display = "none";
            document.getElementById("story-box").innerHTML = `⭐ 成功解鎖專屬天賦風格：**${style.name}**！`;
            updateUI();
        };
        list.appendChild(btn);
    });
    modal.style.display = "flex";
}