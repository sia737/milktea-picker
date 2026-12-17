export const STYLES = `
  .btn {
    appearance: none; border: 1px solid var(--line-strong); border-radius: 11px;
    background: var(--bg-raise); color: var(--fg); font: 500 12.5px var(--font);
    padding: 7px 13px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    white-space: nowrap; transition: background 0.16s, border-color 0.16s, color 0.16s;
  }
  .btn:hover { background: var(--bg-hover); border-color: var(--fg-faint); }
  .btn:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.26); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .btn.sm { padding: 5px 10px; font-size: 11.5px; border-radius: 8px; }
  .btn.ghost { border-color: transparent; color: var(--fg-dim); }
  .btn.ghost:hover { background: var(--bg-hover); color: var(--fg); }
  .btn.solid {
    border-color: transparent; color: var(--accent-contrast); font-weight: 600;
    background: var(--accent);
    box-shadow: 0 4px 10px -6px rgba(var(--accent-rgb), 0.75);
    border-radius: 11px;
  }
  .btn.solid:hover { filter: brightness(1.07); }
  .switch {
    appearance: none; width: 34px; height: 20px; flex: none; border-radius: 10px; cursor: pointer;
    background: var(--bg-strong); border: 1px solid var(--line-strong); position: relative;
    transition: background 0.18s, border-color 0.18s; outline: none; margin: 0;
  }
  .switch::after {
    content: ""; position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; border-radius: 50%;
    background: var(--accent-contrast); transition: transform 0.18s ease;
  }
  .switch:checked { background: var(--accent); border-color: transparent; }
  .switch:checked::after { transform: translateX(14px); }

  .app {
    --accent: #D97A2B;
    --accent-rgb: 217, 122, 43;
    --accent-deep: #B85F17;
    --accent-contrast: #fff;
    /* 辅色（跳色）与点缀色：避免整屏只有一种颜色 */
    --accent2: #F6C453;
    --accent2-rgb: 246, 196, 83;
    --accent3: #FBD36A;
    --accent3-rgb: 251, 211, 106;
    /* 薄荷绿：只用于小面积点缀（徽章/图标/细线），绝不进背景 */
    --mint: #4fae92; --mint-rgb: 79, 174, 146;
    --sun: #e8a33c;
    --sun-rgb: 232, 163, 60;
    --moon: #f2cf8a;
    --moon-rgb: 242, 207, 138;
    /* 语义色：低卡(绿) / 高卡(橙) */
    --good-rgb: 79, 174, 146;
    --good-fg: #2f7d68;
    --warn-rgb: 190, 104, 56;
    --warn-fg: #9e5428;
    transition: --accent 0.6s ease;
    --area: rgba(var(--accent-rgb), 0.06);
    --shadow-warm: 0 10px 26px -18px rgba(var(--accent-rgb), 0.62), 0 2px 6px -4px rgba(var(--accent-rgb), 0.30);
    --shadow-warm-lg: 0 20px 46px -24px rgba(var(--accent-rgb), 0.72), 0 3px 10px -6px rgba(var(--accent-rgb), 0.36);
    --r-lg: 18px;
    --r-md: 13px;
    /* 自己定义底色与文字色：平台 --bg-soft 是半透明白，叠在窗口上会发灰 */
    --bg-soft: #FDF6E7;      /* 奶油黄底 */
    --bg-raise: #FFFDF8;     /* 卡片近白 */
    --bg-hover: #FBEED8;
    --bg-strong: #F5E6CC;
    --bg-input: #FFFDF8;
    --line: #EFDFC4;
    --line-strong: #E3CFAE;
    --fg: #6B3A1E;           /* 焦糖深棕（参考图暗部色） */
    --fg-dim: #8A5A33;
    --fg-faint: #94724E;
    position: relative; height: 100%; color: var(--fg); font-family: var(--font);
    background-color: var(--bg-soft);
    overflow: hidden;
  }
  /* 时段主题：清晨偏奶白+浅金，午后焦糖，黄昏偏橘，深夜偏冷紫 */
  /* 清晨 · 薄荷巧克力：#372010 / #96AFCB / #7F513E / #A56539（清新带一点冷调，区别于午后） */
  /* 上午 · 活力撞色：浅奶油底 + 亮橘主色 + 薄荷绿/天蓝撞色 */
  /* ===== 四套时段配色：严格取自用户色卡原色，同卡内冷暖撞色 ===== */
  /* 上午 · 薄荷巧克力：冷蓝灰 #96AFCB × 焦糖棕 #A56539（撞色） */
  /* 上午 · 抹茶铜锣烧：#7A9B57 抹茶绿 / #D9A15B 铜锣烧金 / #5A3421 深棕（不含蓝色） */
  /* 上午 · 美式清透：白底 + 咖啡褐点缀 + 冰块清透浅蓝（蓝只作小面积小料） */
  /* ===== 四时段配色：背景用色卡最浅色，卡片/按钮用白色，其余色做点缀 ===== */
  /* 早上 · 玫瑰可露丽：#FEF7ED 底 / #805D47 主 / #DEA6A5 玫瑰 / #EFDFB8 黄油 */
  .app.morning {
    --accent: #805D47; --accent-rgb: 128, 93, 71; --accent-deep: #6F4F3B;
    --accent-contrast: #FFFFFF;
    --accent2: #DEA6A5; --accent2-rgb: 222, 166, 165;
    --accent3: #EFDFB8; --accent3-rgb: 239, 223, 184;
    --mint: #DEA6A5; --mint-rgb: 222, 166, 165;
    --sun: #EFDFB8; --sun-rgb: 239, 223, 184;
    --moon: #DEA6A5; --moon-rgb: 222, 166, 165;
    --bg-soft: #FEF7ED; --bg-raise: #FFFFFF;
    --bg-hover: #F7EDDD; --bg-strong: #F1E4CF; --bg-input: #FFFFFF;
    --line: #EFE2D0; --line-strong: #E0CEB6;
    --fg: #805D47; --fg-dim: #805D47; --fg-faint: #805D47;
    --good-rgb: 128, 93, 71; --good-fg: #6F4F3B;
  }
  /* 下午 · 坚果巴斯克：#FBD6B0 底 / #6D4E36 主 / #E5AC73 杏 / #A2795B 棕 */
  .app.afternoon {
    --accent: #6D4E36; --accent-rgb: 109, 78, 54; --accent-deep: #5E432D;
    --accent-contrast: #FFFFFF;
    --accent2: #E5AC73; --accent2-rgb: 229, 172, 115;
    --accent3: #A2795B; --accent3-rgb: 162, 121, 91;
    --mint: #E5AC73; --mint-rgb: 229, 172, 115;
    --sun: #E5AC73; --sun-rgb: 229, 172, 115;
    --moon: #A2795B; --moon-rgb: 162, 121, 91;
    --bg-soft: #FBD6B0; --bg-raise: #FFFFFF;
    --bg-hover: #F7CCA2; --bg-strong: #F1C093; --bg-input: #FFFFFF;
    --line: #EFC9A5; --line-strong: #E0B48C;
    --fg: #6D4E36; --fg-dim: #6D4E36; --fg-faint: #6D4E36;
    --good-rgb: 109, 78, 54; --good-fg: #5E432D;
  }
  /* 傍晚 · 蓝莓布朗尼：#F7F1E4 底 / #69493C 主 / #D2C4D6 丁香 / #F5E4B4 淡黄 */
  .app.evening {
    --accent: #69493C; --accent-rgb: 105, 73, 60; --accent-deep: #5A3E32;
    --accent-contrast: #FFFFFF;
    --accent2: #D2C4D6; --accent2-rgb: 210, 196, 214;
    --accent3: #F5E4B4; --accent3-rgb: 245, 228, 180;
    --mint: #D2C4D6; --mint-rgb: 210, 196, 214;
    --sun: #F5E4B4; --sun-rgb: 245, 228, 180;
    --moon: #D2C4D6; --moon-rgb: 210, 196, 214;
    --bg-soft: #F7F1E4; --bg-raise: #FFFFFF;
    --bg-hover: #F0E7D4; --bg-strong: #E9DDC6; --bg-input: #FFFFFF;
    --line: #EDE4D2; --line-strong: #DED2BA;
    --fg: #69493C; --fg-dim: #69493C; --fg-faint: #69493C;
    --good-rgb: 105, 73, 60; --good-fg: #5A3E32;
  }
  /* 深夜 · 薄荷巧克力：#96AFCB 底 / #372010 主 / #7F513E / #A56539 */
  .app.night {
    --accent: #372010; --accent-rgb: 55, 32, 16; --accent-deep: #2A180C;
    --accent-contrast: #FFFFFF;
    --accent2: #7F513E; --accent2-rgb: 127, 81, 62;
    --accent3: #A56539; --accent3-rgb: 165, 101, 57;
    --mint: #7F513E; --mint-rgb: 127, 81, 62;
    --sun: #A56539; --sun-rgb: 165, 101, 57;
    --moon: #7F513E; --moon-rgb: 127, 81, 62;
    --bg-soft: #96AFCB; --bg-raise: #FFFFFF;
    --bg-hover: #8AA5C4; --bg-strong: #7F9BBD; --bg-input: #FFFFFF;
    --line: #A9C0D8; --line-strong: #8FA9C4;
    --fg: #372010; --fg-dim: #372010; --fg-faint: #372010;
    --good-rgb: 55, 32, 16; --good-fg: #2A180C;
  }

  /* 纸感细噪点：内联 SVG，离线可用，不影响点击 */

  /* —— 极简点缀：两个 20px 的小图形，只在角落 —— */
  .tiny-deco { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
  .td-star, .td-heart { position: absolute; width: 20px; height: 20px; opacity: 0.9; }
  .td-star  { left: 232px; top: 14px; }
  .td-heart { left: 210px; top: 40px; }
  .dial-sun, .dial-moon {
    position: absolute; right: 6px; top: 2px; width: 22px; height: 22px;
    color: var(--sun); opacity: 0.95;
  }
  .dial-moon { color: var(--moon); }
  /* —— 顶栏 —— */
  .top {
    padding: 11px 20px; gap: 14px; border-bottom: 1px solid rgba(var(--accent-rgb), 0.10);
    background: var(--bg-glass); backdrop-filter: blur(12px);
    position: relative; z-index: 2;
  }
  .logo { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .logo-cup {
    width: 26px; height: 30px; flex: none; color: var(--accent); display: inline-flex;
    transform-origin: 50% 90%; animation: cupBob 4.2s ease-in-out infinite;
  }
  .logo-cup svg { width: 100%; height: 100%; }
  @keyframes cupBob {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    35% { transform: translateY(-2px) rotate(-4deg); }
    70% { transform: translateY(0) rotate(3deg); }
  }
  .logo b { font-size: 15px; font-weight: 700; letter-spacing: 0.3px; }
  .logo span { font-size: 11.5px; color: var(--fg-faint); }
  .top-act { margin-left: auto; display: flex; align-items: center; gap: 8px; }
  .search {
    width: 172px; height: 28px; padding: 0 10px; font: 400 12px var(--font);
    border: 1px solid var(--line); border-radius: 8px; background: var(--bg-input); color: var(--fg);
    outline: none; transition: border-color 0.15s;
  }
  .search::placeholder { color: var(--fg-faint); }
  .search:focus { border-color: var(--accent); }
  .search-wrap { position: relative; }
  .search-pop {
    position: absolute; top: 32px; right: 0; width: 320px; max-height: 330px; overflow-y: auto; z-index: 20;
    padding: 6px; border-radius: 12px; border: 1px solid var(--line-strong);
    background: var(--bg-glass-drop); backdrop-filter: blur(18px); box-shadow: var(--shadow);
  }
  .sp-head { font-size: 10.5px; color: var(--fg-faint); padding: 4px 8px 6px; }
  .sp-empty { font-size: 11.5px; color: var(--fg-dim); padding: 12px 10px; line-height: 1.55; }
  .sp-item {
    display: flex; align-items: center; gap: 9px; width: 100%; text-align: left; cursor: pointer;
    padding: 6px 8px; border: none; background: none; border-radius: 8px; color: var(--fg);
    font-family: var(--font);
  }
  .sp-item:hover { background: var(--bg-hover); }
  .sp-item img { width: 34px; height: 34px; border-radius: 7px; object-fit: cover; flex: none; background: var(--bg-strong); }
  .sp-info { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .sp-info b { font-size: 12px; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sp-info i { font-style: normal; font-size: 10px; color: var(--fg-faint); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sp-cal { font-size: 10px; color: var(--fg-faint); flex: none; }
  .adopted-btn { cursor: pointer; font-family: var(--font); }
  .adopted-btn b { color: var(--accent); margin-left: 4px; }
  .sheet-wide { max-width: 520px; }
  .adopt-list { display: flex; flex-direction: column; gap: 7px; max-height: 340px; overflow-y: auto; }
  .adopt { display: flex; align-items: center; gap: 10px; padding: 7px; border-radius: 10px; border: 1px solid var(--line); }
  .adopt-thumb {
    position: relative; width: 44px; height: 44px; flex: none; border-radius: 50%;
    background: rgba(var(--accent-rgb), 0.10); display: grid; place-items: center; overflow: hidden;
  }
  .adopt-thumb img { width: 100%; height: 100%; object-fit: contain; padding: 3px; display: block; }
  .adopt-ph { position: absolute; width: 22px; height: 22px; color: var(--fg-faint); display: none; }
  .adopt-thumb.failed img { display: none; }
  .adopt-thumb.failed .adopt-ph { display: block; }
  .adopt-info { flex: 1; min-width: 0; }
  .adopt-name { font-size: 12.5px; font-weight: 650; }
  .adopt-meta { font-size: 10.5px; color: var(--fg-dim); line-height: 1.4; }
  .adopt-empty { font-size: 12px; color: var(--fg-dim); padding: 18px 0; text-align: center; line-height: 1.6; }
  .adopt-foot { font-size: 10.5px; color: var(--fg-faint); line-height: 1.5; }
  .cup-pill {
    font-size: 11.5px; color: var(--fg-dim); padding: 5px 11px; border-radius: 8px;
    background: var(--bg-input); border: 1px solid var(--line); white-space: nowrap;
  }
  .cup-pill b { color: var(--accent); font-weight: 650; }

  /* —— 主体：左条件 + 右内容 —— */
  .main { min-height: 0; }
  .side {
    flex: none; width: 244px; padding: 20px 12px 20px 18px; overflow-y: auto;
    border-right: 1px solid rgba(var(--accent-rgb), 0.1);
  }
  .side-group { margin-bottom: 19px; }
  .side-group:last-child { margin-bottom: 4px; }
  .side-label {
    font-size: 11px; font-weight: 700; color: var(--fg); letter-spacing: 0.4px; opacity: 0.9;
    margin-bottom: 7px; display: flex; align-items: center; gap: 5px;
  }
  .side-label::before {
    content: ""; width: 3px; height: 11px; border-radius: 2px; flex: none;
    background: var(--accent);
  }
  .side-group:nth-of-type(3n+2) .side-label::before {
    background: var(--accent2);
  }
  .side-group:nth-of-type(3n) .side-label::before {
    background: var(--mint);
  }
  .side-opts { display: flex; flex-wrap: wrap; gap: 5px; }
  .opt {
    cursor: pointer; padding: 5px 10px; border-radius: 9px; font: 500 11.5px var(--font); position: relative;
    border: 1px solid transparent; background: var(--bg-input); color: var(--fg-dim);
    white-space: nowrap; transition: all 0.14s;
  }
  .opt:hover { background: var(--bg-hover); color: var(--fg); }
  .opt.on {
    background: var(--bg-raise);
    color: var(--accent); font-weight: 700;
    border-color: var(--accent);
    box-shadow: 0 3px 10px -6px rgba(var(--accent-rgb), 0.9);
    animation: optPop 0.34s cubic-bezier(0.2, 0.9, 0.3, 1);
  }
  @keyframes optPop {
    0% { transform: scale(0.92); }
    55% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
  .opt.sm { padding: 4px 8px; font-size: 11px; }
  .opt .now { font-size: 8.5px; margin-left: 4px; opacity: 0.8; font-weight: 500; }

  .more-toggle {
    width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px;
    padding: 7px 10px; border-radius: 9px; cursor: pointer; font: 650 11.5px var(--font);
    color: var(--fg-dim); background: transparent; border: 1px dashed var(--line-strong);
  }
  .more-toggle:hover { color: var(--accent); border-color: rgba(var(--accent-rgb), 0.5); }
  .mt-hint { font-size: 9.5px; font-weight: 500; color: var(--fg-faint); }
  .adv-toggle {
    width: 100%; position: sticky; top: 0; z-index: 3; display: flex; align-items: center; justify-content: space-between;
    padding: 7px 10px; border-radius: 9px; cursor: pointer; font: 650 11.5px var(--font);
    color: var(--fg-dim); background: rgba(var(--accent-rgb), 0.08); border: 1px solid rgba(var(--accent-rgb), 0.18);
  }
  .adv-toggle:hover { color: var(--accent); border-color: rgba(var(--accent-rgb), 0.4); }
  .adv-toggle.open { color: var(--accent); background: rgba(var(--accent-rgb), 0.13); }
  .adv-caret { font-size: 13px; font-weight: 700; }
  .adv-body { padding: 8px 2px 0; }
  .adv-hint { margin: 0 0 8px; font-size: 10px; color: var(--fg-faint); line-height: 1.5; }
  .adv-block { margin-bottom: 10px; }
  .adv-label {
    display: flex; align-items: center; justify-content: space-between;
    font-size: 10.5px; font-weight: 600; color: var(--fg-faint); margin-bottom: 5px;
  }
  .mini-link { border: none; background: none; padding: 0; font-size: 10px; color: var(--accent); cursor: pointer; font-family: var(--font); }
  .mini-link:hover { text-decoration: underline; }
  .mem-box { padding: 7px 9px; border-radius: 8px; background: var(--bg-input); border: 1px solid var(--line); }
  .mem-line { font-size: 10px; color: var(--fg-dim); line-height: 1.6; display: flex; gap: 6px; }
  .mem-line i { font-style: normal; color: var(--fg-faint); flex: none; }
  .mem-empty { font-size: 10px; color: var(--fg-faint); line-height: 1.5; }
  /* —— 时钟式时段选择器 —— */
  .dial {
    position: relative; width: 100%; aspect-ratio: 1 / 1; max-width: 220px; margin: 2px auto 4px;
    color: var(--accent);
  }
  .dial-ring { position: absolute; inset: 0; width: 100%; height: 100%; }
  .dial-hand {
    position: absolute; left: 50%; top: 50%; width: 5.4%; height: 21%;
    transform-origin: 50% 100%; margin-left: -2.7%; margin-top: -21%;
    color: var(--accent);
    transition: transform 0.55s cubic-bezier(0.34, 1.4, 0.5, 1);
    filter: drop-shadow(0 1px 2px rgba(var(--accent-rgb), 0.35));
  }
  .dial-hand svg { width: 100%; height: 100%; display: block; }
  .dial-hub {
    position: absolute; left: 50%; top: 50%; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px;
    border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 2px var(--bg-soft), 0 0 0 4px rgba(var(--accent-rgb), 0.22);
  }
  .dial-slot {
    position: absolute; transform: translate(-50%, -50%); cursor: pointer;
    display: flex; flex-direction: column; align-items: center; gap: 0;
    padding: 2px 5px; border: none; color: var(--fg-dim);
    font-family: var(--font); border-radius: 999px;
    background: var(--bg-glass-drop); box-shadow: 0 0 0 3px var(--bg-glass-drop);
    transition: color 0.15s, background 0.15s, transform 0.15s;
  }
  .dial-slot:hover { color: var(--accent); background: rgba(var(--accent-rgb), 0.12); }
  .dial-slot.on { color: var(--accent); background: var(--bg-raise); font-weight: 700;
    box-shadow: 0 0 0 2px var(--accent), 0 0 0 3px var(--bg-glass-drop); }
  .dial-slot.on .dial-lb { color: var(--accent); }
  .dial-slot.on .dial-ico { transform: scale(1.14); }
  .dial-slot.on .dial-lb { font-weight: 700; }
  .dial-ico { font-size: 13px; line-height: 1; transition: transform 0.2s; }
  .dial-lb { font-size: 9px; line-height: 1.15; white-space: nowrap; }
  .dial-now { font-size: 9.5px; color: var(--fg-faint); text-align: center; margin-top: 2px; }

  /* —— 右侧内容 —— */
  .content { padding: 12px 18px 14px; gap: 11px; position: relative; z-index: 1; }
  .block-head { display: flex; align-items: baseline; gap: 9px; margin-bottom: 7px; }
  .block-head h2 { margin: 0; font-size: 13.5px; font-weight: 700; letter-spacing: 0.3px; }
  .block-head h2::before {
    content: ""; display: inline-block; width: 4px; height: 12px; border-radius: 2px;
    background: var(--accent3); margin-right: 7px; vertical-align: -1px;
  }
  .head-ico { width: 17px; height: 17px; flex: none; color: var(--accent); display: inline-flex; opacity: 0.9; }
  .head-ico svg { width: 100%; height: 100%; }
  .block-head span { font-size: 11px; color: var(--fg-faint); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .block-head .right { margin-left: auto; display: flex; gap: 6px; align-items: center; flex: none; }

  /* 联名条 */
  .cl-wrap, .br-wrap { position: relative; }



  .cl-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
  @media (max-width: 940px) { .cl-row { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  .cl {
    cursor: pointer; font-family: var(--font); color: var(--fg); text-align: left;
    padding: 9px 11px 9px 13px; border-radius: 12px; border: 1px solid rgba(var(--accent-rgb), 0.16);
    background: var(--bg-raise);
    display: flex; flex-direction: column; gap: 1px; min-width: 0; position: relative; overflow: hidden;
    transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
  }
  /* 左侧彩色竖条：比渐变更鲜明、更"日常" */
  .cl::before {
    content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
    background: var(--cl-key, var(--accent));
    opacity: 0.70;
  }
  /* 薄荷绿竖条再淡一档，避免比暖色更抢眼 */
  .cl:nth-child(3n)::before { opacity: 0.55; }
  .cl:hover { border-color: rgba(var(--accent-rgb), 0.45); box-shadow: var(--shadow-sm); transform: translateY(-1px); }
  .cl-brand { font-size: 10.5px; color: var(--fg-dim); display: flex; align-items: center; gap: 5px; font-weight: 600; letter-spacing: 0.2px; }
  .cl-brand .d { margin-left: auto; font-weight: 500; opacity: 0.7; letter-spacing: 0; }
  .cl-ip { font-size: 13px; font-weight: 700; color: var(--fg); line-height: 1.3;
           overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  /* 联名卡按序号轮换三色，制造跳色 */
  .cl:nth-child(3n+1) { --cl-key: var(--accent); }
  .cl:nth-child(3n+2) { --cl-key: var(--accent2); }
  .cl:nth-child(3n) { --cl-key: var(--mint); }
  .cl:nth-child(3n+1) { border-color: rgba(var(--accent-rgb), 0.30); }
  .cl:nth-child(3n+2) { border-color: rgba(var(--accent2-rgb), 0.32); }
  .cl:nth-child(3n) { border-color: rgba(var(--mint-rgb), 0.30); }
  .cl-note { font-size: 9.5px; color: var(--fg-dim); line-height: 1.35;
             display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .cl-empty {
    display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 12px;
    border: 1px dashed var(--line-strong); font-size: 11.5px; color: var(--fg-dim);
  }
  .cl-empty .btn { margin-left: auto; }
  .skel { display: flex; gap: 9px; }
  .skel i {
    display: block; flex: none; width: 208px; height: 72px; border-radius: 12px;
    background: linear-gradient(100deg, rgba(var(--accent-rgb), 0.07), rgba(var(--accent-rgb), 0.16), rgba(var(--accent-rgb), 0.07));
    background-size: 220% 100%; animation: skel 1.6s ease-in-out infinite;
  }
  @keyframes skel { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } }

  /* 三杯推荐：三列，卡内横排（图左文右），高度可控 */
  /* 推荐卡：纵向列表，每行「图 + 信息」，宽度足够，不挤压 */
  .picks { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
  .picks .card { animation: cardIn 0.42s cubic-bezier(0.2, 0.85, 0.3, 1) both; }
  .picks .card:nth-child(2) { animation-delay: 0.06s; }
  .picks .card:nth-child(3) { animation-delay: 0.12s; }
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(9px) scale(0.985); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  .picks .card.lead { grid-column: 1 / -1; }
  @media (max-width: 900px) { .picks { grid-template-columns: 1fr; } .picks .card.lead { grid-column: auto; } }
  @media (max-width: 860px) { .picks { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .card {
    position: relative; border-radius: var(--r-lg); overflow: hidden;
    background: var(--bg-raise);
    border: 1px solid rgba(var(--accent-rgb), 0.13); display: flex; flex-direction: row; cursor: pointer; width: 100%;
    text-align: left; font-family: var(--font); color: var(--fg); padding: 0;
    box-shadow: var(--shadow-warm);
    transition: box-shadow 0.2s, border-color 0.2s, transform 0.2s;
  }
  .card:hover { transform: translateY(-1px); box-shadow: var(--shadow-warm-lg); border-color: rgba(var(--accent-rgb), 0.25); }
  .card.lead {
    border-color: rgba(var(--accent-rgb), 0.30);
    background: var(--bg-raise);
    box-shadow: 0 18px 44px -26px rgba(var(--accent-rgb), 0.72), 0 2px 8px -6px rgba(var(--accent-rgb), 0.4);
  }
  .card.lead::before {
    content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--accent2);
  }
  .card:hover { border-color: rgba(var(--accent-rgb), 0.45); }
  .card.picked { border-color: var(--accent); box-shadow: 0 0 0 1.5px var(--accent) inset, 0 18px 44px -26px rgba(var(--accent-rgb), 0.8); }
  .card-check {
    position: absolute; top: 1px; right: 1px; z-index: 2; width: 17px; height: 17px; border-radius: 50%;
    background: var(--accent); color: var(--accent-contrast); font-size: 11px; display: grid; place-items: center;
    font-weight: 700; box-shadow: 0 0 0 2px var(--bg-raise);
  }
  /* 圆形图：整杯缩放后完整落在圆内（contain + 内外留白），不裁头尾 */
  .card-img {
    position: relative; width: 72px; height: 72px; flex: none; align-self: center; margin: 0 2px 0 8px;
    border-radius: 50%; overflow: hidden;
    background: rgba(var(--accent2-rgb), 0.42);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 6px 16px -12px rgba(var(--accent-rgb), 0.85), inset 0 0 0 1px rgba(var(--accent-rgb), 0.16);
  }
  .card.lead .card-img { width: 88px; height: 88px; margin-left: 10px; }
  .card-img img {
    width: 100%; height: 100%; object-fit: contain; object-position: center 50%;
    display: block; padding: 4px;
    filter: drop-shadow(0 5px 8px rgba(var(--accent-rgb), 0.26));
  }
  .flag {
    position: absolute; left: 50%; bottom: 2px; transform: translateX(-50%); z-index: 2;
    font-size: 8px; font-weight: 700; padding: 1px 6px; white-space: nowrap;
    border-radius: 999px; background: rgba(var(--accent-rgb), 0.94); color: var(--accent-contrast);
    box-shadow: 0 2px 6px -3px rgba(var(--accent-rgb), 0.9);
  }
  .flag:not(.hot) { background: rgba(24, 14, 6, 0.52); backdrop-filter: blur(6px); }
  .flag.hot { background: var(--accent); }
  .card-body { padding: 11px 14px 11px 12px; display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 0; }
  .card-brand { display: flex; align-items: center; gap: 5px; margin-bottom: 1px; }
  .b-tag {
    font-size: 11px; font-weight: 700; color: var(--accent); letter-spacing: 0.2px;
    padding: 1px 6px; border-radius: 4px; background: rgba(var(--accent-rgb), 0.14);
  }
  .b-tag.big { font-size: 12px; padding: 2px 8px; color: var(--accent-contrast); background: var(--accent); }
  .c-tag { font-size: 10px; color: var(--fg-dim); opacity: 0.92; }
  .card-name { margin: 0; font-size: 13.5px; font-weight: 680; line-height: 1.25; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .card-head { display: flex; align-items: baseline; gap: 7px; min-width: 0; }
  .card-head .price { font-size: 13.5px; font-weight: 700; color: var(--accent-deep); flex: none; }
  .card.lead .card-name { font-size: 17px; }
  .card-price { position: absolute; top: 8px; right: 8px; font-size: 12px; font-weight: 650; color: #fff;
    padding: 2px 8px; border-radius: 6px; background: rgba(24, 14, 6, 0.5); backdrop-filter: blur(8px); }
  .card-feature {
    font-size: 11.5px; line-height: 1.45; color: var(--fg-dim);
    display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden;
  }
  .card-ing { font-size: 9.5px; color: var(--fg-dim); opacity: 0.95; line-height: 1.3;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .card-meta { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
  .tag { font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(var(--accent2-rgb), 0.28); color: var(--fg-dim); white-space: nowrap; }
  .tag { font-weight: 500; }
  .tag.a { background: rgba(var(--accent-rgb), 0.14); color: var(--accent); font-weight: 600; }
  .tag.light { background: rgba(176, 145, 60, 0.22); color: #7A6116; font-weight: 600; }
  .tag.heavy { background: rgba(var(--warn-rgb), 0.24); color: var(--warn-fg); font-weight: 600; }
  .card-deco {
    position: absolute; right: 6px; bottom: 4px; width: 62px; height: 62px; pointer-events: none;
    color: var(--mint); opacity: 0.22;
  }
  .card-deco svg { width: 100%; height: 100%; }
  .card-reason { font-size: 10.5px; line-height: 1.4; color: var(--accent);
    display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
  .card-foot { flex: none; display: flex; align-items: center; padding: 0 10px; }
  .card-foot .btn { padding: 5px 10px; font-size: 11px; white-space: nowrap; }
  .warn { font-size: 10px; color: var(--fg-dim); line-height: 1.45; padding: 5px 7px; border-radius: 6px; background: var(--area); }

  .card-tip {
    font-size: 10px; line-height: 1.45; color: var(--fg-dim); margin-top: 3px;
    padding: 5px 7px; border-radius: 6px; background: rgba(var(--accent-rgb), 0.09);
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
  }
  .picked-bar {
    display: flex; align-items: center; gap: 10px; margin-bottom: 9px; padding: 8px 10px;
    border-radius: 11px; border: 1px solid rgba(var(--accent-rgb), 0.35); background: rgba(var(--accent-rgb), 0.08);
  }
  .picked-bar img { width: 40px; height: 40px; border-radius: 8px; object-fit: cover; flex: none; background: var(--bg-strong); }
  .picked-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .picked-info b { font-size: 12.5px; font-weight: 650; }
  .picked-info span { font-size: 10.5px; color: var(--fg-dim); }
  .picked-tip { color: var(--fg-faint) !important; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  /* 品牌特色条 */
  .brand-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; }
  @media (max-width: 940px) { .brand-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  .bcard {
    width: 100%; text-align: left; cursor: pointer; font-family: var(--font); color: var(--fg);
    padding: 10px 12px; border-radius: 14px; border: 1px solid rgba(var(--accent-rgb), 0.10);
    background: var(--bg-raise);
    box-shadow: 0 8px 22px -20px rgba(var(--accent-rgb), 0.55);
    display: flex; flex-direction: column; gap: 2px;
  }
  .bcard:hover { border-color: rgba(var(--accent-rgb), 0.45); }
  .bcard.top3 {
    position: relative; overflow: hidden;
    /* 白底 + 名次色（金/银/铜）描边 + 左侧粗竖条：明显区别于普通白卡，又不抢主按钮的深色戏份 */
    --rank-c: #C8860B; --rank-c2: #E8B94E; --rank-fg: #3B2A05;
    background: #FFFFFF;
    border: 2px solid var(--rank-c);
    box-shadow: inset 6px 0 0 var(--rank-c), 0 10px 22px -14px rgba(var(--accent-rgb), 0.75);
    padding-left: 17px;
  }

  /* TOP 前三名：金/银/铜徽章（仅徽章用强调色） */
  .bcard.top3[data-rank="1"] { --rank-c: #C8860B; --rank-c2: #F0C34E; --rank-fg: #3B2A05; }
  .bcard.top3[data-rank="2"] { --rank-c: #8693A3; --rank-c2: #C9D2DC; --rank-fg: #2A3540; }
  .bcard.top3[data-rank="3"] { --rank-c: #B0764A; --rank-c2: #DFAE84; --rank-fg: #3A2110; }
  .bcard.top3 .b-rank { background: linear-gradient(135deg, var(--rank-c), var(--rank-c2)); color: var(--rank-fg); box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.95), 0 2px 6px -2px rgba(0, 0, 0, 0.28); }
  .bcard.top3 .b-name { font-weight: 750; }
  .b-name { font-size: 12.5px; font-weight: 650; display: flex; align-items: center; gap: 5px; }
  .b-rank {
    font-size: 11px; font-weight: 800; color: var(--accent-contrast); background: var(--accent);
    padding: 2px 7px; border-radius: 999px; margin-left: 4px; letter-spacing: 0.3px;
    box-shadow: 0 2px 8px -2px rgba(var(--accent-rgb), 0.95);
  }
  .b-spec { font-size: 10.5px; color: var(--accent); }
  .b-desc { font-size: 10.5px; color: var(--fg-dim); line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .b-meta { font-size: 10px; color: var(--fg-dim); opacity: 0.95; margin-top: 2px; }

  /* TOP 卡保持白底深字（与普通卡同一套文字色，避免深底反白造成“选中态”误解） */
  /* 品牌名让位给徽章：名字可收缩，徽章固定不压缩、靠右排 */
  .bcard.top3 .b-name { min-width: 0; }
  .bcard.top3 .b-rank { flex: none; margin-left: auto; order: 2; }


  /* 确认弹一下：圆环扩散 + 文字浮起 */
  .confirm-burst {
    position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
    z-index: 30; pointer-events: none; display: flex; flex-direction: column; align-items: center; gap: 8px;
  }
  .cb-ring {
    width: 68px; height: 68px; border-radius: 50%;
    border: 2px solid var(--accent); background: rgba(var(--accent-rgb), 0.16);
    animation: cbRing 0.9s cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
  }
  @keyframes cbRing {
    0% { transform: scale(0.4); opacity: 0.9; }
    70% { transform: scale(1.35); opacity: 0.35; }
    100% { transform: scale(1.6); opacity: 0; }
  }
  .cb-txt {
    font-size: 13px; font-weight: 700; color: var(--accent);
    padding: 4px 12px; border-radius: 999px; background: var(--bg-glass-drop);
    border: 1px solid rgba(var(--accent-rgb), 0.3);
    animation: cbTxt 0.9s ease forwards;
  }
  @keyframes cbTxt {
    0% { transform: translateY(6px); opacity: 0; }
    30% { opacity: 1; transform: translateY(0); }
    100% { transform: translateY(-10px); opacity: 0; }
  }

  /* 数据源设置弹层 */
  .src-sheet { max-width: 460px; }
  .src-hint { font-size: 11.5px; color: var(--fg-dim); line-height: 1.55; margin: 0 0 10px; }
  .src-label { display: block; font-size: 11px; font-weight: 600; color: var(--fg-dim); margin-bottom: 5px; }
  .src-input {
    width: 100%; height: 34px; padding: 0 11px; font: 400 12px var(--font);
    border: 1px solid var(--line-strong); border-radius: 9px;
    background: var(--bg-input); color: var(--fg); outline: none; margin-bottom: 12px;
  }
  .src-input:focus { border-color: var(--accent); }
  .src-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
  .src-select {
    height: 30px; padding: 0 8px; font: 400 12px var(--font); border-radius: 8px;
    border: 1px solid var(--line-strong); background: var(--bg-input); color: var(--fg); outline: none;
  }
  .src-status {
    font-size: 11.5px; line-height: 1.5; padding: 7px 10px; border-radius: 8px;
    margin-bottom: 10px; word-break: break-all;
  }
  .src-status.ok { background: rgba(var(--good-rgb), 0.16); color: var(--good-fg); }
  .src-status.bad { background: rgba(var(--warn-rgb), 0.16); color: var(--warn-fg); }
  .src-status.info { background: var(--area); color: var(--fg-dim); }
  .src-actions { display: flex; gap: 8px; }
  .src-actions .btn { flex: 1; }
  .src-foot {
    display: flex; align-items: center; gap: 6px; margin-top: 12px; padding-top: 10px;
    border-top: 1px dashed var(--line-strong); font-size: 10.5px; color: var(--fg-faint);
  }
  .src-foot code {
    font-size: 10.5px; color: var(--fg-dim); background: var(--area);
    padding: 1px 5px; border-radius: 4px; max-width: 260px;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }

  /* —— 底栏 —— */
  .dock {
    padding: 10px 20px 12px; gap: 8px; border-top: 1px solid rgba(var(--accent-rgb), 0.10);
    background: var(--bg-glass); backdrop-filter: blur(12px);
    position: relative; z-index: 2;
  }
  .dock .spacer { flex: 1; }
  .dock-hint { font-size: 11px; color: var(--fg-dim); opacity: 0.9; }
  .cta { min-width: 168px; }
  .cta.done { background: rgba(var(--accent-rgb), 0.16); color: var(--accent); box-shadow: none; }
  .dice-btn {
    color: var(--fg-dim); font-weight: 600; padding: 7px 12px; border-radius: 10px;
    border: 1px solid var(--line-strong);
    background: transparent;
    gap: 6px;
  }
  .dice-btn .dice-ico { width: 15px; height: 15px; }

  .dice-btn:hover { background: var(--bg-hover); color: var(--accent); border-color: rgba(var(--accent-rgb), 0.45); }
  .dice-ico { width: 14px; height: 14px; display: inline-flex; }
  .dice-ico svg { width: 100%; height: 100%; }

  /* —— 浮层 —— */
  .dice-overlay { backdrop-filter: blur(3px); }
  /* —— 盲盒：盒子摇晃 —— */
  .box-scene {
    position: relative; height: 168px; display: flex; align-items: center; justify-content: center;
    color: var(--accent);
  }
  .box-glow {
    position: absolute; width: 150px; height: 150px; border-radius: 50%;
    background: radial-gradient(circle, rgba(var(--accent-rgb), 0.30), transparent 68%);
    animation: boxGlow 1.1s ease-in-out infinite;
  }
  @keyframes boxGlow {
    0%, 100% { transform: scale(0.9); opacity: 0.5; }
    50% { transform: scale(1.12); opacity: 0.9; }
  }
  .box-wrap {
    width: 132px; height: 132px; position: relative; transform-origin: 50% 88%;
    animation: boxShake 420ms cubic-bezier(0.36, 0.07, 0.19, 0.97) infinite;
  }
  .box-scene.idle .box-wrap { animation: boxBreathe 3.2s ease-in-out infinite; }
  .box-svg { width: 100%; height: 100%; display: block; filter: drop-shadow(0 8px 14px rgba(var(--accent-rgb), 0.30)); }
  .box-lid { transition: transform 0.5s cubic-bezier(0.34, 1.4, 0.5, 1); }

  /* 摇晃：左右快速摆 + 轻微上下跳 */
  @keyframes boxShake {
    0%   { transform: rotate(0deg) translateY(0) scale(1); }
    15%  { transform: rotate(-7deg) translateY(-3px) scale(1.02); }
    30%  { transform: rotate(6deg) translateY(0) scale(1); }
    45%  { transform: rotate(-5deg) translateY(-4px) scale(1.03); }
    60%  { transform: rotate(5deg) translateY(0) scale(1); }
    75%  { transform: rotate(-3deg) translateY(-2px) scale(1.01); }
    100% { transform: rotate(0deg) translateY(0) scale(1); }
  }
  @keyframes boxBreathe {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-5px) rotate(-2deg); }
  }

  /* 摇晃时冒出的问号 */
  .box-q {
    position: absolute; font-size: 15px; font-weight: 800; color: var(--accent);
    opacity: 0; animation: boxQ 1.1s ease-out infinite;
  }
  .box-q:nth-child(2) { left: 34%; top: 18%; }
  .box-q:nth-child(3) { right: 32%; top: 12%; }
  .box-q:nth-child(4) { left: 48%; top: 6%; }
  @keyframes boxQ {
    0% { transform: translateY(8px) scale(0.6); opacity: 0; }
    35% { opacity: 0.85; }
    100% { transform: translateY(-24px) scale(1.15); opacity: 0; }
  }

  /* 揭晓：卡片从盒子里弹出 */
  .reveal-stage { animation: revealPop 0.55s cubic-bezier(0.2, 1.3, 0.4, 1) both; }
  @keyframes revealPop {
    0% { transform: scale(0.72) translateY(14px); opacity: 0; }
    60% { transform: scale(1.03) translateY(-2px); opacity: 1; }
    100% { transform: scale(1) translateY(0); opacity: 1; }
  }

  .dice-sheet { max-width: 430px; }
  .dice-stage { display: flex; flex-direction: column; gap: 12px; }

  /* 跑马灯：三行杯子滚动 */
  .dice-reel {
    display: flex; gap: 8px; overflow: hidden; padding: 4px 0;
    mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  }
  .reel-item {
    flex: none; width: 78px; border-radius: 10px; overflow: hidden; background: var(--bg-strong);
    display: flex; flex-direction: column; animation: reelIn 0.5s cubic-bezier(0.2, 0.8, 0.3, 1) both;
  }
  .reel-item img { width: 100%; height: 84px; object-fit: cover; display: block; }
  .reel-item span { font-size: 9.5px; text-align: center; padding: 3px 2px; color: var(--fg-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  @keyframes reelIn {
    from { transform: translateX(46px) scale(0.9); opacity: 0; }
    to { transform: translateX(0) scale(1); opacity: 1; }
  }
  .dice-progress { height: 4px; border-radius: 999px; background: var(--bg-strong); overflow: hidden; }
  .dice-progress i { display: block; height: 100%; border-radius: 999px; background: var(--accent); transition: width 0.28s ease; }

  .reveal-card { display: flex; gap: 12px; padding: 10px; border-radius: 14px; background: rgba(var(--accent-rgb), 0.08); border: 1px solid rgba(var(--accent-rgb), 0.3); }
  .reveal-img { width: 92px; height: 92px; flex: none; border-radius: 11px; overflow: hidden; background: var(--bg-strong); }
  .reveal-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .reveal-body { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .reveal-brand { font-size: 11px; font-weight: 700; color: var(--accent); }
  .reveal-name { font-size: 17px; font-weight: 750; line-height: 1.25; }
  .reveal-feature { font-size: 11px; color: var(--fg-dim); line-height: 1.45; }
  .reveal-meta { font-size: 10.5px; color: var(--fg-faint); margin-top: 2px; }

  /* —— 奶茶人格测试 —— */
  .quiz-btn {
    color: var(--fg-dim); font-weight: 600; padding: 7px 12px; border-radius: 10px;
    border: 1px solid var(--line-strong); background: transparent; gap: 6px;
  }
  .quiz-btn:hover { background: var(--bg-hover); color: var(--accent); border-color: rgba(var(--accent-rgb), 0.45); }
  .quiz-btn .q-ico { font-size: 14px; line-height: 1; }
  .quiz-sheet { max-width: 430px; }
  .quiz-progress { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--fg-faint); }
  .quiz-progress b { margin-left: auto; font-weight: 600; color: var(--fg-dim); }
  .quiz-bar { height: 4px; border-radius: 999px; background: var(--bg-strong); overflow: hidden; }
  .quiz-bar i { display: block; height: 100%; border-radius: 999px; background: var(--accent); transition: width 0.25s ease; }
  .quiz-q { font-size: 15.5px; font-weight: 680; line-height: 1.45; }
  .quiz-opts { display: flex; flex-direction: column; gap: 7px; }
  .quiz-opt {
    text-align: left; cursor: pointer; font: 500 12.5px/1.45 var(--font);
    padding: 10px 12px; border-radius: 11px; border: 1px solid var(--line-strong);
    background: var(--bg-raise); color: var(--fg);
    transition: border-color 0.15s, background 0.15s, transform 0.12s;
  }
  .quiz-opt:hover { background: var(--bg-hover); border-color: var(--accent); }
  .quiz-opt.on { border-color: var(--accent); background: rgba(var(--accent-rgb), 0.10); font-weight: 650; }
  .quiz-actions { display: flex; gap: 8px; align-items: center; }
  .quiz-actions .btn { flex: 1; }
  .quiz-res-head { display: flex; align-items: center; gap: 12px; }
  .quiz-res-emoji {
    width: 58px; height: 58px; flex: none; border-radius: 50%; display: grid; place-items: center;
    font-size: 30px; background: rgba(var(--accent-rgb), 0.14); border: 1px solid rgba(var(--accent-rgb), 0.3);
  }
  .quiz-res-name { font-size: 19px; font-weight: 750; line-height: 1.25; color: var(--fg); }
  .quiz-res-kicker { font-size: 11px; color: var(--fg-faint); margin-bottom: 2px; }
  .quiz-res-desc { font-size: 12.5px; line-height: 1.6; color: var(--fg-dim); }
  .quiz-res-keys { display: flex; flex-wrap: wrap; gap: 5px; }
  .quiz-res-keys span {
    font-size: 10.5px; padding: 2px 8px; border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.12); color: var(--fg-dim);
  }
  .quiz-res-row { display: flex; gap: 8px; font-size: 12px; line-height: 1.5; }
  .quiz-res-row i { font-style: normal; color: var(--fg-faint); flex: none; }
  .quiz-res-row b { font-weight: 600; color: var(--fg); }
  .quiz-picks { display: flex; flex-wrap: wrap; gap: 6px; }
  .quiz-picks span {
    font-size: 11px; padding: 3px 9px; border-radius: 8px;
    border: 1px solid var(--line); background: var(--bg-raise); color: var(--fg-dim);
  }
  .quiz-choices { display: flex; flex-direction: column; gap: 7px; }
  .quiz-choice {
    text-align: left; cursor: pointer; font: 500 12.5px/1.45 var(--font);
    padding: 11px 12px; border-radius: 12px; border: 1px solid var(--accent);
    background: var(--bg-raise); color: var(--fg);
    transition: background 0.15s, transform 0.12s;
  }
  .quiz-choice:hover { background: rgba(var(--accent-rgb), 0.10); }
  .quiz-choice b { display: block; font-weight: 700; margin-bottom: 2px; }
  .quiz-choice span { font-size: 11px; color: var(--fg-faint); }
  .dice-actions { display: flex; gap: 8px; }
  .dice-actions .btn { flex: 1; }
  .dice-idle {
    width: 64px; height: 64px; margin: 6px auto 0; border-radius: 50%; display: grid; place-items: center;
    font-size: 26px; color: var(--fg-faint); border: 2px dashed var(--line-strong);
    animation: idlePulse 2.4s ease-in-out infinite;
  }
  @keyframes idlePulse { 0%, 100% { transform: scale(1); opacity: 0.8; } 50% { transform: scale(1.06); opacity: 1; } }

  .overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
    background: var(--mask); padding: 20px; z-index: 40; }
  .sheet {
    width: 100%; max-width: 400px; max-height: 100%; display: flex; flex-direction: column; gap: 13px;
    padding: 18px; border-radius: 16px; border: 1px solid var(--line-strong);
    background: var(--bg-glass-drop); backdrop-filter: blur(22px); box-shadow: var(--shadow);
  }
  .sheet-head { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 650; white-space: nowrap; }
  .sheet-head .btn { margin-left: auto; }
  .dice-row { display: flex; align-items: center; gap: 13px; }
  .dice-img { width: 72px; height: 72px; flex: none; border-radius: 13px; overflow: hidden; background: var(--bg-strong); }
  .dice-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .dice-img.idle { display: grid; place-items: center; font-size: 26px; color: var(--fg-faint); border: 1px dashed var(--line-strong); background: transparent; }
  .dice-txt { min-width: 0; }
  .dice-txt b { display: block; font-size: 15px; font-weight: 650; }
  .dice-txt span { font-size: 11.5px; color: var(--fg-faint); }
  .dice-note { font-size: 11.5px; color: var(--fg-dim); line-height: 1.6; }
  .share-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; display: flex; justify-content: center; }
  .share-canvas { width: auto; max-width: 100%; border-radius: 10px; border: 1px solid var(--line); }
  .share-foot { display: flex; align-items: center; gap: 7px; }
  .share-foot .hint { font-size: 10.5px; color: var(--fg-faint); }
  .share-foot .btn { margin-left: auto; }

  /* —— 小窗 / 窄屏自适应：应用窗口缩小时保持整齐 —— */
  @media (max-width: 900px) {
    .top { flex-wrap: wrap; gap: 6px 8px; padding: 9px 14px; position: sticky; top: 0; z-index: 5; }
    .top .logo { flex: 1 1 100%; min-width: 0; }
    .top .logo b { font-size: 15px; white-space: nowrap; }
    .top .logo span { font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .top .top-act { flex: 1 1 100%; margin-left: 0; min-width: 0; display: flex; align-items: center; gap: 6px; }
    .top .search-wrap { flex: 1 1 auto; min-width: 0; }
    .top .search { width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box; }
    .top .cup-pill { flex: none; font-size: 11px; padding: 0 7px; height: 26px; white-space: nowrap; }
    .top .cup-pill:not(.adopted-btn) { display: none; }
    .app { overflow-y: auto; overflow-x: hidden; }
    .main { flex-direction: column; overflow-y: visible; overflow-x: hidden; height: auto; flex: none; min-height: 0; }
    .side {
      width: auto; max-width: 100%; flex: none; height: auto; border-right: none;
      border-bottom: 1px solid var(--line); overflow: visible; padding: 14px 14px 12px;
    }
    .content { flex: none; height: auto; overflow: visible; padding: 12px 14px 74px; }
    .dock {
      flex-wrap: wrap; gap: 6px 8px; padding: 8px 12px calc(8px + env(safe-area-inset-bottom));
      position: sticky; bottom: 0; z-index: 4;
    }
    .dock .dock-hint { display: none; }
    .dock .cta { flex: 1 1 auto; min-width: 0; }
    .dock .spacer { display: none; }
    .dial { max-width: clamp(120px, 30%, 158px); margin: 0 auto 2px; }
    .side-group { margin-bottom: 13px; }
    .dial-now { margin-top: 0; }
    .cl-row { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); }
    .brand-strip { grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); }
    .picks { grid-template-columns: 1fr; }
    .picks .card.lead { grid-column: auto; }
    .card .card-feature, .card .card-ing { white-space: normal; }
    .card { max-width: 100%; }
  }

  .fade-enter-active, .fade-leave-active { transition: opacity 0.16s; }
  .fade-enter-from, .fade-leave-to { opacity: 0; }
`;

export const TEMPLATE = `
  <div class="app va-vstack" :class="moodClass" ref="appEl">
    <div class="tiny-deco" aria-hidden="true">
      <svg class="td-star" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.6c.5 4.2 2.2 5.9 6.4 6.4-4.2.5-5.9 2.2-6.4 6.4-.5-4.2-2.2-5.9-6.4-6.4 4.2-.5 5.9-2.2 6.4-6.4z"
              fill="#FFC22E"/>
      </svg>
      <svg class="td-heart" viewBox="0 0 24 24" fill="none">
        <path d="M12 20.5S3.2 14.6 3.2 9.3A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 8.8 2.1c0 5.3-8.8 11.2-8.8 11.2z"
              fill="#FF7FA6"/>
      </svg>
    </div>

    <header class="top va-bar">
      <div class="logo">
        <span class="logo-cup" aria-hidden="true">
          <svg viewBox="0 0 44 52" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 15h26l-3.5 30a3 3 0 0 1-3 2.7H15.5a3 3 0 0 1-3-2.7z"/>
            <path d="M6 15h32"/><path d="M19 15 23 5l6 3.4"/>
            <circle cx="18.5" cy="34" r="1.7" fill="currentColor" stroke="none"/>
            <circle cx="26.5" cy="34" r="1.7" fill="currentColor" stroke="none"/>
            <path d="M19.6 39.4c1.4 1.5 3.4 1.5 4.8 0"/>
            <circle cx="16" cy="44" r="2" fill="currentColor" stroke="none" opacity=".55"/>
            <circle cx="22" cy="46.5" r="1.7" fill="currentColor" stroke="none" opacity=".45"/>
            <circle cx="28" cy="44" r="2" fill="currentColor" stroke="none" opacity=".55"/>
          </svg>
        </span>
        <b>{{ tt.title }}</b><span>{{ greetTitle }}</span>
      </div>
      <div class="top-act">
        <div class="search-wrap">
          <input class="search" v-model="state.query" :placeholder="tt.searchPh"
                 @focus="state.searchFocus = true" @blur="onSearchBlur">
          <div class="search-pop" v-if="state.searchFocus && state.query.trim()">
            <div class="sp-empty" v-if="!searchHits.length">{{ tt.searchEmpty.replace('{q}', state.query.trim()) }}</div>
            <template v-else>
              <div class="sp-head">{{ tt.searchSub.replace('{n}', String(searchHits.length)) }}</div>
              <button class="sp-item" v-for="p in searchHits" :key="p.id" @mousedown.prevent="pickSearch(p)">
                <img :src="photoUrl(p)" :alt="p.name">
                <span class="sp-info">
                  <b>{{ p.name }}</b>
                  <i>{{ brandOf(p.brand).name }} · {{ catName(p) }} · ¥{{ p.price }}</i>
                </span>
                <span class="sp-cal">{{ p.cal }} {{ tt.kcal }}</span>
              </button>
            </template>
          </div>
        </div>
        <button class="cup-pill adopted-btn" @click="openAdopted">
          {{ tt.adoptedBtn }}<b v-if="state.adopted.length">{{ state.adopted.length }}</b>
        </button>
        <span class="cup-pill">{{ tt.weekCups.replace('{n}', String(weekCount)) }}</span>
      </div>
    </header>

    <div class="main va-hstack va-fill">
      <aside class="side va-vstack">
        <div class="side-group">
          <div class="side-label">{{ tt.q1 }}</div>
          <div class="dial" :title="tt.dialHint">
            <svg class="dial-sun" v-if="isDay" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="8.5" fill="currentColor"/>
              <g stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <path d="M24 7v5"/><path d="M24 36v5"/><path d="M7 24h5"/><path d="M36 24h5"/>
                <path d="M12.2 12.2l3.4 3.4"/><path d="M32.4 32.4l3.4 3.4"/>
                <path d="M32.4 12.2l-3.4 3.4"/><path d="M12.2 32.4l3.4 3.4"/>
              </g>
            </svg>
            <svg class="dial-moon" v-else viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M30 8a15 15 0 1 0 0 28 17 17 0 0 1 0-28z" fill="currentColor"/>
              <circle cx="36" cy="14" r="1.6" fill="currentColor"/>
              <circle cx="40" cy="22" r="1.1" fill="currentColor"/>
            </svg>
            <svg class="dial-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="1.9" opacity="0.55"/>
              <g stroke="currentColor" stroke-linecap="round" opacity="0.42">
                <line v-for="n in 12" :key="n" v-bind="dialTick(n)" />
              </g>
            </svg>
            <span class="dial-hand" :style="{ transform: 'rotate(' + dialAngle + 'deg)' }" aria-hidden="true">
              <svg viewBox="0 0 10 34" fill="none">
                <path d="M5 0.5C6.5 7 7.1 15 7.1 24.5c0 4.4-0.9 8-2.1 8s-2.1-3.6-2.1-8C2.9 15 3.5 7 5 0.5z"
                      stroke="currentColor" stroke-width="1.15" fill="rgba(var(--accent-rgb), 0.18)"/>
              </svg>
            </span>
            <span class="dial-hub" aria-hidden="true"></span>
            <button class="dial-slot" v-for="(o, idx) in tt.optTime" :key="o.v"
                    :class="{ on: profile.time === o.v }"
                    :style="dialSlotStyle(idx)"
                    @click="pick('time', o.v)">
              <span class="dial-ico">{{ o.icon }}</span>
              <span class="dial-lb">{{ o.label }}</span>
            </button>
          </div>
          <div class="dial-now" v-if="autoSlot">{{ tt.nowTag }} · {{ autoSlotLabel }}</div>
        </div>
        <div class="side-group" v-if="!state.moreOpen">
          <button class="more-toggle" @click="state.moreOpen = true">
            <span>{{ tt.moreTitle }}</span>
            <span class="mt-hint">{{ moreSummary }}</span>
          </button>
        </div>
        <template v-if="state.moreOpen">
        <div class="side-group">
          <div class="side-label">{{ tt.q2 }}</div>
          <div class="side-opts">
            <button class="opt" v-for="o in tt.optFood" :key="o.v" :class="{ on: profile.food === o.v }" @click="pick('food', o.v)">{{ o.label }}</button>
          </div>
        </div>
        <div class="side-group">
          <div class="side-label">{{ tt.q3 }}</div>
          <div class="side-opts">
            <button class="opt" v-for="o in tt.optWeather" :key="o.v" :class="{ on: profile.weather === o.v }" @click="pick('weather', o.v)">{{ o.label }}</button>
          </div>
        </div>
        <div class="side-group">
          <div class="side-label">{{ tt.q4 }}</div>
          <div class="side-opts">
            <button class="opt" v-for="o in tt.optBody" :key="o.v" :class="{ on: profile.body === o.v }" @click="pick('body', o.v)">{{ o.label }}</button>
          </div>
        </div>
          <div class="side-group" v-if="state.moreOpen" style="margin-bottom: 15px">
            <button class="mini-link" @click="state.moreOpen = false">{{ tt.moreHide }}</button>
          </div>
        </template>
        <div class="side-group">
          <div class="side-label">{{ tt.q5 }}</div>
          <div class="side-opts">
            <button class="opt sm" v-for="o in tt.optBudget" :key="o.v" :class="{ on: profile.budgetId === o.v }" @click="pick('budgetId', o.v)">{{ o.label }}</button>
          </div>
        </div>
        <div class="side-group" style="margin-bottom: 14px">
          <button class="adv-toggle" :class="{ open: state.advOpen }" @click="state.advOpen = !state.advOpen">
            <span>{{ tt.advTitle }}</span>
            <span class="adv-caret">{{ state.advOpen ? "−" : "+" }}</span>
          </button>
          <div class="adv-body" v-if="state.advOpen">
            <p class="adv-hint">{{ tt.advHint }}</p>

            <div class="adv-block">
              <div class="adv-label">{{ tt.advTaste }}</div>
              <div class="side-opts">
                <button class="opt sm" v-for="o in tt.optTaste" :key="o.v"
                        :class="{ on: profile.tastes.indexOf(o.v) >= 0 }" @click="toggleTaste(o.v)">{{ o.label }}</button>
              </div>
            </div>

            <div class="adv-block">
              <div class="adv-label">{{ tt.advPurpose }}</div>
              <div class="side-opts">
                <button class="opt sm" v-for="o in tt.optPurpose" :key="o.v"
                        :class="{ on: profile.purpose === o.v }" @click="pickPurpose(o.v)">{{ o.label }}</button>
              </div>
            </div>

            <div class="adv-block">
              <div class="adv-label">{{ tt.advNovelty }}</div>
              <div class="side-opts">
                <button class="opt sm" v-for="o in tt.optNovelty" :key="o.v"
                        :class="{ on: profile.novelty === o.v }" @click="pick('novelty', o.v)">{{ o.label }}</button>
              </div>
            </div>

            <div class="adv-block">
              <div class="adv-label">
                {{ tt.advMemory }}
                <button class="mini-link" v-if="memory" @click="clearMemory">{{ tt.memClear }}</button>
              </div>
              <div class="mem-box" v-if="memory">
                <div class="mem-line"><i>{{ tt.memLearned }}</i>
                  <span v-if="memory.brands.length">{{ memory.brands.map(brandName).join("、") }}</span>
                  <span v-else>{{ tt.memNone }}</span>
                </div>
                <div class="mem-line" v-if="memory.cats.length"><i>{{ tt.memCat }}</i><span>{{ memory.cats.map(catLabel).join("、") }}</span></div>
                <div class="mem-line" v-if="memory.tastes.length"><i>{{ tt.memTaste }}</i><span>{{ memory.tastes.map(tasteLabel).join("、") }}</span></div>
                <div class="mem-line"><i>{{ tt.memPrice }}</i><span>{{ tt.memAvg.replace("{p}", memory.avgPrice) }}</span></div>
              </div>
              <div class="mem-box" v-else>
                <div class="mem-empty">{{ tt.memEmpty }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="side-group">
          <div class="side-label">{{ tt.shopsLabel }}</div>
          <div class="side-opts">
            <button class="opt sm" :class="{ on: noBrandPicked }" @click="clearBrands">{{ tt.noBrand }}</button>
            <button class="opt sm" v-for="b in brands" :key="b.id" :class="{ on: brandOn(b.id) }" @click="toggleBrand(b.id)">{{ b.name }}</button>
          </div>
        </div>

      </aside>

      <section class="content va-vstack va-fill va-scroll" ref="bodyEl">

        <div>
          <div class="block-head">
            <h2>{{ tt.collabTitle }}</h2>
            <span>{{ collabSub }}</span>
            <div class="right">
              <button class="btn sm ghost" @click="openSource">{{ tt.sourceBtn }}</button>
              <button class="btn sm ghost" :disabled="state.collabBusy" @click="refreshCollabs(true)">{{ state.collabBusy ? tt.refreshing : tt.refresh }}</button>
            </div>
          </div>
          <div class="skel" v-if="state.collabBusy && !hasCollabs"><i></i><i></i><i></i></div>
          <div class="cl-wrap" v-else-if="hasCollabs">
          <div class="cl-row">
            <button class="cl" v-for="c in collabs" :key="c.id" @click="pickCollab(c)">
              <span class="cl-brand">{{ brandName(c.brand) }}</span>
              <span class="cl-ip">{{ c.ip }}</span>
            </button>
          </div>
          </div>
          <div class="cl-empty" v-else>
            <span>{{ collabEmpty }}</span>
            <button class="btn sm" :disabled="state.collabBusy" @click="refreshCollabs(true)">{{ tt.retry }}</button>
          </div>
        </div>

        <div>
          <div class="block-head">
            <span class="head-ico" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 20h20l-2.6 14a2.4 2.4 0 0 1-2.4 2H14a2.4 2.4 0 0 1-2.4-2z"/>
                <path d="M7 20h24"/><path d="M15 13c1.6-2 0-3.4 1.6-5"/><path d="M22 12c1.6-2 0-3.4 1.6-5"/>
              </svg>
            </span>
            <h2>{{ tt.resTitle }}</h2>
            <span>{{ summaryText }}</span>
            <div class="right">
              <button class="btn sm ghost" @click="shuffle">{{ tt.shuffle }}</button>
              <button class="btn sm ghost" @click="openShare">{{ tt.share }}</button>
            </div>
          </div>
          <div class="picked-bar" v-if="showPickedBar">
            <img :src="photoUrl(pickedItem.p)" :alt="pickedItem.p.name">
            <div class="picked-info">
              <b>{{ pickedItem.p.name }}</b>
              <span>{{ brandOf(pickedItem.p.brand).name }} · ¥{{ pickedItem.p.price }} · {{ pickedItem.temp }} · {{ pickedItem.sugar }}</span>
              <span class="picked-tip">{{ pickedItem.p.tip }}</span>
            </div>
            <button class="btn sm" :disabled="state.confirmed" @click="confirmPick">{{ state.confirmed ? tt.recorded : tt.confirm }}</button>
          </div>

          <div class="picks">
            <article class="card" :class="{ lead: i === 0, picked: state.pickedId === s.p.id }" v-for="(s, i) in picks" :key="s.p.id + '-' + state.picksVersion" :style="{ animationDelay: (i * 0.05) + 's' }" @click="selectCard(s.p.id)">
              <div class="card-img">
                <img :src="photoUrl(s.p)" :alt="s.p.name">
                <span class="flag" :class="{ hot: i === 0 }">{{ i === 0 ? tt.bestPick : brandOf(s.p.brand).short }}</span>
                <span class="card-check" v-if="state.pickedId === s.p.id">✓</span>
              </div>
              <div class="card-body">
                <div class="card-brand"><span class="b-tag" :class="{ big: i === 0 }">{{ brandOf(s.p.brand).name }}</span><span class="c-tag">{{ catName(s.p) }}</span></div>
                <div class="card-head"><h3 class="card-name">{{ s.p.name }}</h3><span class="price">¥{{ s.p.price }}</span></div>
                <div class="card-feature">{{ s.p.feature }}</div>
                <div class="card-meta">
                  <span class="tag a">{{ s.temp }}</span>
                  <span class="tag a">{{ s.sugar }}</span>
                  <span class="tag" :class="calClass(s.p.cal)">{{ s.p.cal }} {{ tt.kcal }}</span>
                  <span class="tag">{{ tt.cafShort }} {{ s.p.caf }}mg</span>
                </div>
                <div class="card-reason" v-if="reasonOf(s)">
                  <span>{{ reasonOf(s) }}</span>
                </div>

                <div class="warn" v-if="i === 0 && s.warnings.length">{{ s.warnings[0].t }}</div>

              </div>
              <div class="card-foot">
                <button class="btn sm" :class="{ solid: state.pickedId === s.p.id }" @click.stop="selectCard(s.p.id)">{{ state.pickedId === s.p.id ? tt.selected : tt.pickThis }}</button>
              </div>
            </article>
          </div>
        </div>

        <div>
          <div class="block-head">
            <h2>{{ tt.brandTitle }}</h2>
            <span>{{ tt.brandSub }}</span>

          </div>
          <div class="br-wrap">
          <div class="brand-strip">
            <button class="bcard" :class="{ top3: b.rank <= 3 }" :data-rank="b.rank <= 3 ? b.rank : null" v-for="b in rankedBrands" :key="b.id" @click="focusBrand(b.id)">
              <span class="b-name">{{ b.name }}<span class="b-rank" v-if="b.rank <= 3">TOP{{ b.rank }}</span></span>
              <span class="b-spec">{{ b.specialty }}</span>
              <span class="b-desc">{{ b.desc }}</span>
              <span class="b-meta">{{ priceRange(b) }} · 招牌 {{ topItem(b).name }}</span>
            </button>
          </div>
          </div>
        </div>

        <div class="health" style="display:flex;align-items:center;gap:10px;padding:10px 13px;border-radius:11px;background:var(--area);font-size:11.5px;color:var(--fg-dim);line-height:1.55">
          <span style="flex:1;min-width:0">{{ healthNote }}</span>
          <span style="display:flex;gap:4px;flex:none">
            <i style="width:7px;height:7px;border-radius:50%;background:var(--bg-strong);display:block" v-for="n in 7" :key="n" :style="n <= weekCount ? { background: 'var(--mint)' } : {}"></i>
          </span>
        </div>
      </section>
    </div>

    <transition name="pop">
      <div class="confirm-burst" v-if="state.burst">
        <span class="cb-ring"></span>
        <span class="cb-txt">{{ tt.recorded }}</span>
      </div>
    </transition>

    <footer class="dock va-bar">
      <button class="btn quiz-btn" @click="openQuiz" :title="tt.quizTitle">
        <span class="q-ico" aria-hidden="true">🧬</span>{{ tt.quizBtn }}
      </button>
      <button class="btn dice-btn" @click="openDice" :title="tt.blindTitle">
        <span class="dice-ico" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="5"/>
            <circle cx="8.4" cy="8.4" r="1.35" fill="currentColor" stroke="none"/>
            <circle cx="15.6" cy="15.6" r="1.35" fill="currentColor" stroke="none"/>
            <circle cx="12" cy="12" r="1.35" fill="currentColor" stroke="none"/>
          </svg>
        </span>{{ tt.blind }}
      </button>
      <span class="dock-hint">{{ tt.diceHint }}</span>
      <div class="spacer"></div>
      <button class="btn solid cta" :class="{ done: state.confirmed }" :disabled="state.confirmed || !pickedItem" @click="confirmPick">
        {{ state.confirmed ? tt.recordedOk : ctaLabel }}
      </button>
    </footer>

    <transition name="fade">
      <div class="overlay" v-if="state.adoptedOpen" @click.self="closeAdopted">
        <div class="sheet sheet-wide">
          <div class="sheet-head">{{ tt.adoptedTitle }}
            <button class="btn sm ghost" v-if="state.adopted.length" style="margin-left:auto" @click="clearAdopted">{{ tt.clearAll }}</button>
            <button class="btn sm ghost" :style="state.adopted.length ? null : 'margin-left:auto'" @click="closeAdopted">{{ tt.close }}</button>
          </div>
          <div v-if="!state.adopted.length" class="adopt-empty">{{ tt.adoptedEmpty }}</div>
          <div class="adopt-list" v-else>
            <div class="adopt" v-for="a in state.adopted" :key="a.id">
              <span class="adopt-thumb">
                <img :src="adoptPhoto(a)" :alt="a.name" @error="onImgError">
                <svg class="adopt-ph" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
                  <path d="M10 26h20l-2.6 9a2 2 0 0 1-2 1.6H14.6a2 2 0 0 1-2-1.6z"/>
                  <path d="M8 26h24"/><path d="M15 20c1.4-1.8 0-3 1.4-4.6"/><path d="M22 19c1.4-1.8 0-3 1.4-4.6"/>
                </svg>
              </span>
              <div class="adopt-info">
                <div class="adopt-name">{{ a.name }}</div>
                <div class="adopt-meta">{{ a.brand }} · ¥{{ a.price }} · {{ a.temp }} · {{ a.sugar }}</div>
                <div class="adopt-meta">{{ a.cal }} {{ tt.kcal }} · {{ tt.cafShort }} {{ a.caf }}mg</div>
              </div>
              <button class="btn sm ghost" @click="reorderAdopted(a)">{{ tt.again }}</button>
              <button class="btn sm ghost" @click="removeAdopted(a.id)">{{ tt.remove }}</button>
            </div>
          </div>
          <div class="adopt-foot">{{ tt.adoptedFoot }}</div>
        </div>
      </div>
    </transition>


    <!-- 奶茶人格测试 -->
    <transition name="fade">
      <div class="overlay" v-if="quiz.open" @click.self="closeQuiz">
        <div class="sheet quiz-sheet">
          <div class="sheet-head">
            {{ tt.quizTitle }}
            <button class="btn sm ghost" @click="closeQuiz">{{ tt.close }}</button>
          </div>

          <!-- 首页：入口 -->
          <template v-if="quiz.step === 'intro'">
            <div class="quiz-res-head">
              <div class="quiz-res-emoji">{{ quizLast ? quizLast.emoji : "🧋" }}</div>
              <div>
                <div class="quiz-res-name">{{ quizLast ? quizLast.name : tt.quizEntry }}</div>
                <div class="quiz-res-kicker">{{ quizLast ? tt.quizLast.replace("{name}", "") : tt.quizEntrySub }}</div>
              </div>
            </div>
            <div class="quiz-opts" v-if="quizLast">
              <div class="quiz-res-row"><i>{{ tt.quizYourOrder }}</i><b>{{ quizLast.order }}</b></div>
              <div class="quiz-res-row"><i>{{ tt.quizMottoLabel }}</i><span>{{ quizLast.motto }}</span></div>
            </div>
            <div class="quiz-actions">
              <button class="btn ghost" v-if="quizLast" @click="quiz.step = 'result'">{{ tt.quizOpenResult }}</button>
              <button class="btn solid" @click="startQuiz">{{ quizLast ? tt.quizAgain : tt.quizStart }}</button>
            </div>
            <p class="quiz-res-desc" v-if="!quizLast">{{ tt.quizEntrySub }}</p>
          </template>

          <!-- 答题 -->
          <template v-else-if="quiz.step === 'ask'">
            <div class="quiz-progress">
              <span>{{ tt.quizProgress.replace("{n}", String(quiz.idx + 1)).replace("{total}", String(quizTotal)) }}</span>
              <b>{{ quizPct }}%</b>
            </div>
            <div class="quiz-bar"><i :style="{ width: quizPct + '%' }"></i></div>
            <div class="quiz-q">{{ quizQ.q }}</div>
            <div class="quiz-opts">
              <button class="quiz-opt" v-for="(o, i) in quizQ.opts" :key="i"
                      :class="{ on: quiz.answers[quiz.idx] === i }"
                      @click="answerQuiz(i)">{{ o.t }}</button>
            </div>
            <div class="quiz-actions">
              <button class="btn ghost" :disabled="quiz.idx === 0" @click="quizBack">{{ tt.quizBack }}</button>
              <button class="btn ghost" @click="startQuiz">{{ tt.quizRestart }}</button>
            </div>
          </template>

          <!-- 结果 -->
          <template v-else>
            <div class="quiz-res-head">
              <div class="quiz-res-emoji">{{ quizResult.emoji }}</div>
              <div>
                <div class="quiz-res-kicker">{{ tt.quizResultTitle }}</div>
                <div class="quiz-res-name">{{ quizResult.name }}</div>
              </div>
            </div>
            <div class="quiz-res-keys">
              <span v-for="k in quizResultKeyList" :key="k">{{ k }}</span>
            </div>
            <div class="quiz-res-desc">{{ quizResult.desc }}</div>
            <div class="quiz-res-row"><i>{{ tt.quizMottoLabel }}</i><span>{{ quizResult.motto }}</span></div>
            <div class="quiz-res-row"><i>{{ tt.quizYourOrder }}</i><b>{{ quizResult.order }}</b></div>
            <div class="quiz-res-row"><i>{{ tt.quizYourPicks }}</i>
              <div class="quiz-picks">
                <span v-for="p in quizResultPicks" :key="p">{{ p }}</span>
              </div>
            </div>
            <div class="quiz-choices">
              <button class="quiz-choice" @click="quizUseNow">
                <b>{{ tt.quizUseOnce }}</b>
                <span>{{ tt.quizUseNowHint }}</span>
              </button>
              <button class="quiz-choice" @click="quizRemember">
                <b>{{ tt.quizRemember }}</b>
                <span>{{ tt.quizRememberHint }}</span>
              </button>
            </div>
            <div class="quiz-actions">
              <button class="btn ghost" v-if="quizRemembered" @click="quizForget">{{ tt.quizForget }}</button>
              <button class="btn ghost" @click="startQuiz">{{ tt.quizAgain }}</button>
            </div>
            <p class="quiz-res-desc" v-if="quizRemembered">{{ tt.quizRemembered.replace("{name}", quizResult.name) }}</p>
          </template>
        </div>
      </div>
    </transition>

    <transition name="fade">
      <div class="overlay dice-overlay" v-if="dice.open" @click.self="closeDice">
        <div class="sheet dice-sheet" :class="{ reveal: dice.phase === 'reveal' }">
          <div class="sheet-head">{{ tt.blindTitle }}<button class="btn sm ghost" @click="closeDice">{{ tt.close }}</button></div>

          <!-- 摇盒中：盒子晃动 + 光效 + 浮起的影子 -->
          <div class="dice-stage shake-stage" v-if="dice.phase === 'rolling'">
            <div class="box-scene">
              <span class="box-glow"></span>
              <div class="box-wrap" :style="{ animationDuration: dice.shakeDur + 'ms' }">
                <svg class="box-svg" viewBox="0 0 120 120" fill="none">
                  <!-- 盒子主体 -->
                  <path d="M20 46h80v54a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6z" fill="currentColor" opacity="0.16"/>
                  <path d="M20 46h80v54a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6z"
                        stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
                  <!-- 竖向丝带 -->
                  <path d="M52 46v60M68 46v60" stroke="currentColor" stroke-width="6" opacity="0.55"/>
                  <!-- 盖子 -->
                  <g :style="{ transform: dice.lidOpen ? 'translateY(-16px) rotate(-9deg)' : 'none', transformOrigin: '60px 40px' }"
                     class="box-lid">
                    <path d="M14 34h92v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z"
                          fill="currentColor" opacity="0.22"/>
                    <path d="M14 34h92v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z"
                          stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
                    <path d="M52 34v18M68 34v18" stroke="currentColor" stroke-width="6" opacity="0.55"/>
                    <!-- 蝴蝶结 -->
                    <path d="M60 34c-6-8-16-10-16-3s10 8 16 3z" fill="currentColor" opacity="0.5"/>
                    <path d="M60 34c6-8 16-10 16-3s-10 8-16 3z" fill="currentColor" opacity="0.5"/>
                  </g>
                </svg>
              </div>
              <!-- 摇晃时冒出的小问号 -->
              <span class="box-q" v-for="n in 3" :key="n" :style="{ animationDelay: (n * 0.22) + 's' }">?</span>
            </div>
            <div class="dice-progress"><i :style="{ width: dice.progress + '%' }"></i></div>
            <div class="dice-msg">{{ tt.shaking }}</div>
          </div>

          <!-- 揭晓 -->
          <div class="dice-stage reveal-stage" v-else-if="dice.phase === 'reveal' && dice.pick">
            <div class="reveal-card">
              <div class="reveal-img"><img :src="photoUrl(dice.pick)" :alt="dice.pick.name"></div>
              <div class="reveal-body">
                <div class="reveal-brand">{{ brandOf(dice.pick.brand).name }}</div>
                <div class="reveal-name">{{ dice.pick.name }}</div>
                <div class="reveal-feature">{{ dice.pick.feature }}</div>
                <div class="reveal-meta">¥{{ dice.pick.price }} · {{ dice.pick.cal }} {{ tt.kcal }} · {{ tt.cafShort }} {{ dice.pick.caf }}mg</div>
              </div>
            </div>
            <div class="dice-actions">
              <button class="btn" @click="rollDice">{{ tt.diceAgain }}</button>
              <button class="btn solid" @click="acceptDice">{{ tt.chooseThis }}</button>
            </div>
          </div>

          <!-- 待开始 -->
          <div class="dice-stage" v-else>
            <div class="box-scene idle">
              <div class="box-wrap">
                <svg class="box-svg" viewBox="0 0 120 120" fill="none">
                  <path d="M20 46h80v54a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6z" fill="currentColor" opacity="0.16"/>
                  <path d="M20 46h80v54a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
                  <path d="M52 46v60M68 46v60" stroke="currentColor" stroke-width="6" opacity="0.55"/>
                  <path d="M14 34h92v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="currentColor" opacity="0.22"/>
                  <path d="M14 34h92v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
                  <path d="M52 34v18M68 34v18" stroke="currentColor" stroke-width="6" opacity="0.55"/>
                  <path d="M60 34c-6-8-16-10-16-3s10 8 16 3z" fill="currentColor" opacity="0.5"/>
                  <path d="M60 34c6-8 16-10 16-3s-10 8-16 3z" fill="currentColor" opacity="0.5"/>
                </svg>
              </div>
            </div>
            <div class="dice-msg">{{ tt.diceHint }}</div>
            <button class="btn solid" @click="rollDice">{{ tt.diceStart }}</button>
          </div>
        </div>
      </div>
    </transition>

    <transition name="fade">
      <div class="overlay" v-if="source.open" @click.self="closeSource">
        <div class="sheet src-sheet">
          <div class="sheet-head">{{ tt.sourceTitle }}<button class="btn sm ghost" @click="closeSource">{{ tt.close }}</button></div>

          <p class="src-hint">{{ tt.sourceHint }}</p>

          <label class="src-label">{{ tt.sourceUrlLabel }}</label>
          <input class="src-input" v-model="source.url" :placeholder="tt.sourceUrlPh" spellcheck="false">

          <div class="src-row">
            <label class="src-label" style="margin:0">{{ tt.sourceIntervalLabel }}</label>
            <select class="src-select" v-model.number="source.hours">
              <option :value="0">{{ tt.sourceOff }}</option>
              <option :value="1">1 h</option>
              <option :value="3">3 h</option>
              <option :value="6">6 h</option>
              <option :value="12">12 h</option>
              <option :value="24">24 h</option>
            </select>
          </div>

          <div class="src-status" :class="source.statusKind" v-if="source.status">{{ source.status }}</div>

          <div class="src-actions">
            <button class="btn" :disabled="source.testing" @click="testSource">{{ source.testing ? tt.sourceTesting : tt.sourceTest }}</button>
            <button class="btn solid" @click="saveSource">{{ tt.sourceSave }}</button>
          </div>

          <div class="src-foot">
            <span>{{ tt.sourceNow }}</span>
            <code>{{ source.current || tt.sourceNone }}</code>
          </div>
        </div>
      </div>
    </transition>

    <transition name="fade">
      <div class="overlay" v-if="share.open" @click.self="closeShare">
        <div class="sheet">
          <div class="sheet-head">{{ tt.shareTitle }}<button class="btn sm ghost" @click="closeShare">{{ tt.close }}</button></div>
          <div class="share-scroll"><canvas ref="shareCanvas" class="share-canvas"></canvas></div>
          <div class="share-foot">
            <span class="hint">{{ tt.shareHint }}</span>
            <button class="btn" @click="redrawShare">{{ tt.redraw }}</button>
            <button class="btn solid" :disabled="share.saving" @click="saveShare">{{ share.saving ? tt.saving : tt.saveImg }}</button>
          </div>
        </div>
      </div>
    </transition>
  </div>`;
