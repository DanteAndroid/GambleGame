import { useState, type ComponentType } from 'react';
import {
  FlaskConical,
  Grid2x2,
  HelpCircle,
  Lock,
  RotateCcw,
  Shield,
  Sparkles,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 1. 病毒游戏 (devils-virus-game)                                             */
/* -------------------------------------------------------------------------- */
function DevilsVirusDiagram() {
  const [role, setRole] = useState<'citizen' | 'terrorist' | 'fanatic'>('citizen');
  const [cureStep, setCureStep] = useState(1);

  const desc = {
    citizen: '市民与研究员共享实验样本，必须在倒计时耗尽前凑齐 3 份解药公式，或揪出两名恐怖分子。',
    terrorist: '两名恐怖分子在接触中悄悄传毒，既要加快感染进度，又不能因行迹可疑被警官验出。',
    fanatic: '狂热者站在反派一侧搅乱视野，甘愿自我暴露制造恐慌，替恐怖分子掩护传毒窗口。',
  }[role];

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <FlaskConical className="w-3.5 h-3.5 text-[var(--diagram-accent)]" />
          阵营视角与解药倒计时
        </span>
        <button
          type="button"
          onClick={() => setCureStep((s) => (s >= 3 ? 1 : s + 1))}
          className="px-2.5 py-1 rounded bg-[var(--diagram-brass)]/20 text-[var(--text-primary)] text-[11px] font-medium cursor-pointer"
        >
          解药进度：{cureStep} / 3（点击推进）
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {(
          [
            ['citizen', '市民 / 研究员'],
            ['terrorist', '恐怖分子 ×2'],
            ['fanatic', '狂热者 ×1'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setRole(k)}
            className={`py-2 px-2 rounded-lg border text-[12px] cursor-pointer transition-colors ${
              role === k
                ? 'border-[var(--diagram-accent)] bg-[var(--diagram-accent)]/15 text-[var(--text-primary)] font-semibold'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
        {desc}
        {cureStep === 3 ? ' 当前解药已研发完毕，市民阵营抢先稳住全盘。' : ''}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. 规则竞赛 (devils-rules-race)                                             */
/* -------------------------------------------------------------------------- */
function DevilsRulesRaceDiagram() {
  const [condition, setCondition] = useState<'even' | 'ally' | 'same'>('ally');
  const [effect, setEffect] = useState<'move3' | 'prison' | 'ticket'>('move3');
  const [pos, setPos] = useState(2);

  const roll = () => {
    const step = effect === 'move3' ? 3 : effect === 'ticket' ? 2 : 1;
    setPos((p) => (p + step >= 12 ? 12 : p + step));
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <span className="font-medium text-[var(--text-primary)]">自定义个人规则拼接器</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={roll}
            className="px-2.5 py-1 rounded bg-[var(--diagram-accent)] text-white text-[11px] font-medium cursor-pointer"
          >
            触发规则掷骰（{pos}/12 格）
          </button>
          <button
            type="button"
            onClick={() => setPos(2)}
            className="text-[11px] text-[var(--text-secondary)] cursor-pointer"
          >
            重置
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12px]">
        <div className="space-y-1.5">
          <div className="text-[11px] text-[var(--text-muted)]">触发条件模块</div>
          {(
            [
              ['ally', '每当盟友触发前进时'],
              ['even', '每当掷出偶数点数时'],
              ['same', '当对手落到同一格时'],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setCondition(k)}
              className={`w-full text-left px-2.5 py-1.5 rounded border cursor-pointer ${
                condition === k
                  ? 'border-[var(--diagram-brass)] bg-[var(--diagram-brass)]/15 text-[var(--text-primary)] font-medium'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="space-y-1.5">
          <div className="text-[11px] text-[var(--text-muted)]">生效结果模块</div>
          {(
            [
              ['move3', '己方额外前进 3 格'],
              ['prison', '将领先对手送入牢房'],
              ['ticket', '获得 1 张逃脱券并走 2 格'],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setEffect(k)}
              className={`w-full text-left px-2.5 py-1.5 rounded border cursor-pointer ${
                effect === k
                  ? 'border-[var(--diagram-accent)] bg-[var(--diagram-accent)]/15 text-[var(--text-primary)] font-medium'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-2.5 rounded-full bg-[var(--bg-surface)] overflow-hidden">
        <div
          className="h-full bg-[var(--diagram-brass)] transition-all duration-300"
          style={{ width: `${(pos / 12) * 100}%` }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. 秘密数字 (devils-secret-number)                                          */
/* -------------------------------------------------------------------------- */
function DevilsSecretNumberDiagram() {
  const [guess, setGuess] = useState<number | null>(null);
  const myTrue = 6; // A=4, B=9; A+Me=10, B+Me=15 -> Me=6

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-[var(--diagram-brass)]" />
          计算室反推演练（找出你的隐藏数字）
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[12px]">
        <div className="p-3 rounded-lg bg-[var(--bg-surface)]">
          <div className="text-[var(--text-muted)]">第 1 次进计算室</div>
          <div className="font-semibold text-[var(--text-primary)] mt-1">
            搭档甲（你看见他是 4）+ 你 = 总和 10
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[var(--bg-surface)]">
          <div className="text-[var(--text-muted)]">第 2 次交叉验算</div>
          <div className="font-semibold text-[var(--text-primary)] mt-1">
            搭档乙（你看见他是 9）+ 你 = 总和 15
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {[3, 4, 5, 6, 7, 8].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setGuess(n)}
            className={`px-3 py-1.5 rounded-md border text-[12px] font-semibold tabular-nums cursor-pointer ${
              guess === n
                ? n === myTrue
                  ? 'border-emerald-500 bg-emerald-500/15 text-[var(--text-primary)]'
                  : 'border-[var(--diagram-accent)] bg-[var(--diagram-accent)]/15 text-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            猜 {n}
          </button>
        ))}
      </div>

      <p className="text-[12px] text-[var(--text-secondary)]">
        {guess === null
          ? '根据两次计算室返回的总和，锁定你的隐藏数字。'
          : guess === myTrue
            ? '正确！你的秘密数字是 6。但实战里只要有人把假数喂进方程，你的整个推演就会瞬间偏航。'
            : '算错了！如果这是正式提交，不仅错失积分，还可能被提前算出你底数的对手一击狙杀。'}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. 动物园 (devils-zoo)                                                      */
/* -------------------------------------------------------------------------- */
function DevilsZooDiagram() {
  const [parks, setParks] = useState<[number, number, number]>([2, 3, 1]);
  const [coins, setCoins] = useState(3);
  const [msg, setMsg] = useState('每座园区满 4 格立刻封园结算。选择投入一牌，或花 1 枚币锁定抢占。');

  const place = (idx: 0 | 1 | 2) => {
    if (parks[idx] >= 4) return;
    const next: [number, number, number] = [...parks];
    next[idx] += 1;
    setParks(next);
    setMsg(
      next[idx] === 4
        ? `你抢先填满第 ${idx + 1} 座动物园的最后一格，成功收割该园封园分！`
        : `向第 ${idx + 1} 座园区放入 1 张动物牌（当前 ${next[idx]}/4 格），注意下家可能顺手截胡。`
    );
  };

  const reset = () => {
    setParks([2, 3, 1]);
    setCoins(3);
    setMsg('每座园区满 4 格立刻封园结算。选择投入一牌，或花 1 枚币锁定抢占。');
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-semibold text-[var(--diagram-brass)] tabular-nums">行动币剩余：{coins}</span>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 text-[11px] text-[var(--text-secondary)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          重置园区
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {([0, 1, 2] as const).map((i) => (
          <div key={i} className="p-3 rounded-lg bg-[var(--bg-surface)] space-y-2 text-center">
            <div className="text-[12px] font-medium text-[var(--text-primary)]">园区 {i + 1}</div>
            <div className="flex justify-center gap-1">
              {[0, 1, 2, 3].map((slot) => (
                <span
                  key={slot}
                  className={`w-3.5 h-3.5 rounded-sm ${
                    slot < parks[i] ? 'bg-[var(--diagram-accent)]' : 'bg-[var(--border-subtle)]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              disabled={parks[i] >= 4}
              onClick={() => place(i)}
              className="w-full py-1 rounded border border-[var(--border-subtle)] text-[11px] text-[var(--text-primary)] hover:border-[var(--diagram-brass)] disabled:opacity-40 cursor-pointer"
            >
              {parks[i] >= 4 ? '已封园' : '放一张牌'}
            </button>
          </div>
        ))}
      </div>

      <p className="text-[12px] text-[var(--text-secondary)]">{msg}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. 铺草坪 (devils-laying-grass)                                             */
/* -------------------------------------------------------------------------- */
function DevilsLayingGrassDiagram() {
  const [tiles, setTiles] = useState<Set<number>>(() => new Set([12]));
  const blocked = new Set([6, 18]);

  const toggle = (idx: number) => {
    if (blocked.has(idx) || idx === 12) return;
    setTiles((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        // Must touch an existing owned tile orthogonally
        const r = Math.floor(idx / 5);
        const c = idx % 5;
        const adj = [
          r > 0 ? idx - 5 : -1,
          r < 4 ? idx + 5 : -1,
          c > 0 ? idx - 1 : -1,
          c < 4 ? idx + 1 : -1,
        ];
        if (adj.some((a) => prev.has(a))) {
          next.add(idx);
        }
      }
      return next;
    });
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <Grid2x2 className="w-3.5 h-3.5 text-[var(--diagram-brass)]" />
          草坪扩张沙盘（当前覆盖 {tiles.size} 格）
        </span>
        <button
          type="button"
          onClick={() => setTiles(new Set([12]))}
          className="text-[11px] text-[var(--text-secondary)] cursor-pointer"
        >
          清空重铺
        </button>
      </div>

      <div className="grid grid-cols-5 gap-1.5 max-w-[240px] mx-auto">
        {Array.from({ length: 25 }).map((_, i) => {
          const isOwned = tiles.has(i);
          const isBlocked = blocked.has(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggle(i)}
              className={`h-9 rounded text-[11px] font-semibold border transition-colors cursor-pointer ${
                isBlocked
                  ? 'bg-[#2a2a2e] text-[var(--text-muted)] border-transparent cursor-not-allowed'
                  : isOwned
                    ? 'bg-emerald-700/80 text-white border-emerald-500'
                    : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:border-[var(--diagram-brass)]'
              }`}
            >
              {isBlocked ? '障' : i === 12 ? '起' : isOwned ? '草' : ''}
            </button>
          );
        })}
      </div>

      <p className="text-[12px] text-[var(--text-secondary)] text-center">
        点击与已有草坪相邻的空地向外扩张；实战中先抢细长条封锁对手中轴通道往往比贪大块更致命。
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. 算式大小 (devils-equation-hilo)                                          */
/* -------------------------------------------------------------------------- */
function DevilsEquationHiLoDiagram() {
  const [op1, setOp1] = useState<'+' | '-' | '×' | '÷'>('×');
  const [op2, setOp2] = useState<'+' | '-' | '×' | '÷'>('-');
  // Fixed sample hand: 4, 6, 3
  const calc = () => {
    const a = 4;
    const b = 6;
    const c = 3;
    const evalPair = (x: number, op: '+' | '-' | '×' | '÷', y: number) =>
      op === '+' ? x + y : op === '-' ? x - y : op === '×' ? x * y : x / y;
    if ((op2 === '×' || op2 === '÷') && (op1 === '+' || op1 === '-')) {
      return evalPair(a, op1, evalPair(b, op2, c));
    }
    return evalPair(evalPair(a, op1, b), op2, c);
  };

  const val = Number(calc().toFixed(2));
  const dist1 = Math.abs(val - 1).toFixed(2);
  const dist20 = Math.abs(val - 20).toFixed(2);

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="text-[12px] text-[var(--text-secondary)]">
        用同一手数字牌 <strong className="text-[var(--text-primary)]">4、6、3</strong> 切换运算符，在「冲 1（Low）」与「冲 20（High）」之间随时变线：
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 text-[16px] font-bold">
        <span className="px-3 py-1.5 rounded bg-[var(--bg-surface)] text-[var(--text-primary)]">4</span>
        <select
          value={op1}
          onChange={(e) => setOp1(e.target.value as '+' | '-' | '×' | '÷')}
          className="px-2 py-1.5 rounded bg-[var(--bg-surface)] border border-[var(--diagram-brass)] text-[var(--text-primary)] text-[14px]"
          aria-label="第一个运算符"
        >
          {(['+', '-', '×', '÷'] as const).map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <span className="px-3 py-1.5 rounded bg-[var(--bg-surface)] text-[var(--text-primary)]">6</span>
        <select
          value={op2}
          onChange={(e) => setOp2(e.target.value as '+' | '-' | '×' | '÷')}
          className="px-2 py-1.5 rounded bg-[var(--bg-surface)] border border-[var(--diagram-brass)] text-[var(--text-primary)] text-[14px]"
          aria-label="第二个运算符"
        >
          {(['+', '-', '×', '÷'] as const).map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <span className="px-3 py-1.5 rounded bg-[var(--bg-surface)] text-[var(--text-primary)]">3</span>
        <span className="text-[var(--text-muted)]">=</span>
        <span className="px-3 py-1.5 rounded bg-[var(--diagram-accent)] text-white tabular-nums">{val}</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 text-[12px] text-center">
        <div className="p-2.5 rounded-lg bg-[var(--bg-surface)]">
          <div className="text-[var(--text-muted)]">距 Low 目标（1）</div>
          <div className="font-bold text-[var(--text-primary)] mt-0.5 tabular-nums">差 {dist1}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-[var(--bg-surface)]">
          <div className="text-[var(--text-muted)]">距 High 目标（20）</div>
          <div className="font-bold text-[var(--text-primary)] mt-0.5 tabular-nums">差 {dist20}</div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. 九子棋 (devils-nine-mens-morris)                                         */
/* -------------------------------------------------------------------------- */
function DevilsNineMensMorrisDiagram() {
  const [millMode, setMillMode] = useState<'single' | 'double'>('single');

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <span className="font-medium text-[var(--text-primary)]">三层回字盘 · 成三吃子阵型</span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMillMode('single')}
            className={`px-2.5 py-1 rounded border text-[11px] cursor-pointer ${
              millMode === 'single'
                ? 'border-[var(--diagram-brass)] bg-[var(--diagram-brass)]/15 text-[var(--text-primary)] font-semibold'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            单线成三
          </button>
          <button
            type="button"
            onClick={() => setMillMode('double')}
            className={`px-2.5 py-1 rounded border text-[11px] cursor-pointer ${
              millMode === 'double'
                ? 'border-[var(--diagram-accent)] bg-[var(--diagram-accent)]/15 text-[var(--text-primary)] font-semibold'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            双风车绝杀
          </button>
        </div>
      </div>

      <svg viewBox="0 0 220 220" className="w-48 h-48 mx-auto block" role="img" aria-label="九子棋三层棋盘示意图">
        <rect x="20" y="20" width="180" height="180" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        <rect x="55" y="55" width="110" height="110" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        <rect x="90" y="90" width="40" height="40" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="110" y1="20" x2="110" y2="90" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="110" y1="130" x2="110" y2="200" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="20" y1="110" x2="90" y2="110" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="130" y1="110" x2="200" y2="110" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />

        {/* Highlight mill */}
        <line x1="20" y1="20" x2="200" y2="20" stroke="var(--diagram-accent)" strokeWidth="3.5" />
        {[
          [20, 20],
          [110, 20],
          [200, 20],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="7" fill="var(--diagram-accent)" />
        ))}

        {millMode === 'double' && (
          <>
            <line x1="55" y1="55" x2="165" y2="55" stroke="var(--diagram-brass)" strokeWidth="3" strokeDasharray="4 3" />
            <circle cx="55" cy="55" r="6.5" fill="var(--diagram-brass)" />
            <circle cx="165" cy="55" r="6.5" fill="var(--diagram-brass)" />
            <circle cx="110" cy="55" r="6" fill="none" stroke="var(--diagram-brass)" strokeWidth="2" />
          </>
        )}
      </svg>

      <p className="text-[12px] text-[var(--text-secondary)] text-center">
        {millMode === 'single'
          ? '外环顶边三子连线即成“三”，立刻拔走对手盘面上一枚非成三棋子。'
          : '双风车成型后，只需中上关键子一上一下往复挪动，每回合都能强行吃子，彻底锁死对手。'}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. 腐败警察 (devils-crooked-cops)                                           */
/* -------------------------------------------------------------------------- */
function DevilsCrookedCopsDiagram() {
  const [stance, setStance] = useState<'clean' | 'crooked' | 'thief'>('crooked');

  const details = {
    clean: '清廉警察（8 人）：人数占优，但公开商讨路线会被内鬼全盘监听，必须靠交叉巡逻查漏。',
    crooked: '腐败警察（2 人）：披着警徽与盗贼同赢，表面热心指挥合围，暗中故意留出半步缺口放人逃脱。',
    thief: '盗贼（4 人）：根据警队包围圈的细微空档识别哪两位是己方黑警，借暗号完成撤离与窃取。',
  }[stance];

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-[var(--diagram-brass)]" />
          14 人三方无间格局（S2 死亡空间首日）
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {(
          [
            ['clean', '清廉警察 ×8'],
            ['crooked', '腐败警察 ×2'],
            ['thief', '盗贼 ×4'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setStance(k)}
            className={`py-2 px-2 rounded-lg border text-[12px] cursor-pointer transition-colors ${
              stance === k
                ? 'border-[var(--diagram-accent)] bg-[var(--diagram-accent)]/15 text-[var(--text-primary)] font-semibold'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
        {details}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. 未知棋局 Unknown (devils-unknown)                                        */
/* -------------------------------------------------------------------------- */
const EXPERIMENTS = [
  { id: 'e1', move: '实验 1：把己方白块推上二层台阶', feedback: '系统反馈：+2 分（推测：海拔升高可能加分）' },
  { id: 'e2', move: '实验 2：与对手黑块紧邻站在同一层', feedback: '系统反馈：−1 分（推测：异色相邻触发压制扣分）' },
  { id: 'e3', move: '实验 3：独自绕开对手并把双块连成对角', feedback: '系统反馈：+4 分且触发额外移动（隐藏组合律浮现！）' },
];

function DevilsUnknownDiagram() {
  const [tested, setTested] = useState<string[]>(['e1']);

  const runExp = (id: string) => {
    setTested((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-[var(--diagram-accent)]" />
          规则黑箱控制变量试探（已解 {tested.length} / 3 条反馈）
        </span>
        <button
          type="button"
          onClick={() => setTested(['e1'])}
          className="text-[11px] text-[var(--text-secondary)] cursor-pointer"
        >
          重置实验
        </button>
      </div>

      <div className="space-y-2">
        {EXPERIMENTS.map((exp) => {
          const done = tested.includes(exp.id);
          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => runExp(exp.id)}
              className={`w-full text-left p-3 rounded-lg border text-[12px] transition-colors cursor-pointer ${
                done
                  ? 'border-[var(--diagram-brass)] bg-[var(--diagram-brass)]/10'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--diagram-accent)]'
              }`}
            >
              <div className="font-medium text-[var(--text-primary)]">{exp.move}</div>
              <div className="text-[11px] text-[var(--text-secondary)] mt-1">
                {done ? exp.feedback : '点击执行这步试探棋，观察黑箱系统反馈'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. 平衡播棋 (devils-balance-mancala)                                       */
/* -------------------------------------------------------------------------- */
function DevilsBalanceMancalaDiagram() {
  const [colorA, setColorA] = useState(9);
  const [colorB, setColorB] = useState(4);
  const effectiveScore = Math.min(colorA, colorB);

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[var(--diagram-brass)]" />
          短板木桶计分模拟器
        </span>
        <span className="font-bold text-[var(--diagram-accent)] tabular-nums">
          最终有效得分：{effectiveScore} 分
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-[var(--bg-surface)] space-y-2">
          <div className="flex justify-between text-[12px]">
            <span className="text-[var(--text-secondary)]">目标色 A（琥珀）</span>
            <span className="font-bold text-[var(--text-primary)] tabular-nums">{colorA}</span>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setColorA((v) => Math.max(0, v - 1))}
              className="flex-1 py-1 rounded border border-[var(--border-subtle)] text-[12px] cursor-pointer"
            >
              −1
            </button>
            <button
              type="button"
              onClick={() => setColorA((v) => Math.min(15, v + 1))}
              className="flex-1 py-1 rounded border border-[var(--border-subtle)] text-[12px] cursor-pointer"
            >
              +1
            </button>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[var(--bg-surface)] space-y-2">
          <div className="flex justify-between text-[12px]">
            <span className="text-[var(--text-secondary)]">目标色 B（黑曜）</span>
            <span className="font-bold text-[var(--text-primary)] tabular-nums">{colorB}</span>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setColorB((v) => Math.max(0, v - 1))}
              className="flex-1 py-1 rounded border border-[var(--border-subtle)] text-[12px] cursor-pointer"
            >
              −1
            </button>
            <button
              type="button"
              onClick={() => setColorB((v) => Math.min(15, v + 1))}
              className="flex-1 py-1 rounded border border-[var(--border-subtle)] text-[12px] cursor-pointer"
            >
              +1
            </button>
          </div>
        </div>
      </div>

      <p className="text-[12px] text-[var(--text-secondary)]">
        无论 A 色堆到多高，只要 B 色被对手播棋掏空到 {colorB} 分，你的终局得分就只按短板 {effectiveScore} 分算。
      </p>
    </div>
  );
}

export const DEVILS_PLAN_DIAGRAMS: Record<string, ComponentType> = {
  'devils-virus-game': DevilsVirusDiagram,
  'devils-rules-race': DevilsRulesRaceDiagram,
  'devils-secret-number': DevilsSecretNumberDiagram,
  'devils-zoo': DevilsZooDiagram,
  'devils-laying-grass': DevilsLayingGrassDiagram,
  'devils-equation-hilo': DevilsEquationHiLoDiagram,
  'devils-nine-mens-morris': DevilsNineMensMorrisDiagram,
  'devils-crooked-cops': DevilsCrookedCopsDiagram,
  'devils-unknown': DevilsUnknownDiagram,
  'devils-balance-mancala': DevilsBalanceMancalaDiagram,
};
