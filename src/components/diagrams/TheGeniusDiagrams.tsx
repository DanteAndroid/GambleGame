import { useState, type ComponentType } from 'react';
import {
  Crown,
  Dices,
  Eye,
  EyeOff,
  Flag,
  Footprints,
  Gem,
  RotateCcw,
  Scale,
  ShieldAlert,
  Sparkles,
  Swords,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 1. 1、2、3 游戏 (genius-123-game)                                           */
/* -------------------------------------------------------------------------- */
function Genius123Diagram() {
  const [myCards, setMyCards] = useState<Record<1 | 2 | 3, number>>({ 1: 3, 2: 3, 3: 3 });
  const [oppPlan, setOppPlan] = useState<'honest' | 'betray'>('honest');
  const [round, setRound] = useState(1);
  const [myScore, setMyScore] = useState(0);
  const [oppScore, setOppScore] = useState(0);
  const [log, setLog] = useState<string>('选择手牌出战：可尝试与盟友商议“互喂”，但要提防尾盘背刺。');

  const playCard = (card: 1 | 2 | 3) => {
    if (round > 9 || myCards[card] <= 0) return;
    const oppCard: 1 | 2 | 3 =
      oppPlan === 'honest'
        ? round % 2 === 1
          ? (card === 3 ? 2 : 1)
          : (card === 1 ? 2 : 3)
        : card === 1
          ? 2
          : card === 2
            ? 3
            : 3;

    setMyCards((prev) => ({ ...prev, [card]: prev[card] - 1 }));
    let outcome = '平局（各 0 分）';
    if (card > oppCard) {
      setMyScore((s) => s + 1);
      outcome = '你赢下本轮 +1 分';
    } else if (oppCard > card) {
      setOppScore((s) => s + 1);
      outcome = oppPlan === 'betray' ? '对手撕毁约定压牌 +1 分！' : '按约定让给对手 +1 分';
    }
    setLog(`第 ${round} 轮：你出 [${card}] vs 对手出 [${oppCard}] → ${outcome}`);
    setRound((r) => r + 1);
  };

  const reset = () => {
    setMyCards({ 1: 3, 2: 3, 3: 3 });
    setRound(1);
    setMyScore(0);
    setOppScore(0);
    setLog('选择手牌出战：可尝试与盟友商议“互喂”，但要提防尾盘背刺。');
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <div className="flex items-center gap-3 font-medium">
          <span className="text-[var(--diagram-brass)] tabular-nums">己方 {myScore} 分</span>
          <span className="text-[var(--text-muted)]">·</span>
          <span className="text-[var(--diagram-accent)] tabular-nums">对手 {oppScore} 分</span>
          <span className="text-[var(--text-muted)]">·</span>
          <span className="text-[var(--text-secondary)] tabular-nums">
            {round > 9 ? '九轮已毕' : `第 ${round} / 9 轮`}
          </span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          重来
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[12px]">
        <span className="text-[var(--text-muted)]">对手立场：</span>
        <button
          type="button"
          onClick={() => setOppPlan('honest')}
          className={`px-2.5 py-1 rounded-md border text-[12px] transition-colors cursor-pointer ${
            oppPlan === 'honest'
              ? 'border-[var(--diagram-brass)] bg-[var(--diagram-brass)]/15 text-[var(--text-primary)] font-medium'
              : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          遵守互喂协议
        </button>
        <button
          type="button"
          onClick={() => setOppPlan('betray')}
          className={`px-2.5 py-1 rounded-md border text-[12px] transition-colors cursor-pointer ${
            oppPlan === 'betray'
              ? 'border-[var(--diagram-accent)] bg-[var(--diagram-accent)]/15 text-[var(--text-primary)] font-medium'
              : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          暗中背刺抢分
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {([1, 2, 3] as const).map((num) => (
          <button
            key={num}
            type="button"
            disabled={round > 9 || myCards[num] === 0}
            onClick={() => playCard(num)}
            className="flex flex-col items-center justify-center py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--diagram-accent)] disabled:opacity-35 transition-colors cursor-pointer"
          >
            <span className="text-[20px] font-bold text-[var(--text-primary)] tabular-nums">{num}</span>
            <span className="text-[11px] text-[var(--text-muted)] mt-0.5 tabular-nums">
              余 {myCards[num]} 张
            </span>
          </button>
        ))}
      </div>

      <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
        {log}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. 诈骗赛马 (genius-scamming-horse)                                         */
/* -------------------------------------------------------------------------- */
const HORSE_CLUES = [
  { id: 'c1', text: '线索 A：红马单数回合走 2 格，双数回合走 1 格。', horse: '红马', trueDelta: [2, 1, 2, 1] },
  { id: 'c2', text: '线索 B：蓝马前两轮起步慢（各 1 格），后两轮冲刺（各 3 格）。', horse: '蓝马', trueDelta: [1, 1, 3, 3] },
  { id: 'c3', text: '线索 C：绿马每轮固定走 2 格，但第 4 轮若领先则原地停步。', horse: '绿马', trueDelta: [2, 2, 2, 0] },
];

function ScammingHorseDiagram() {
  const [bought, setBought] = useState<string[]>(['c1']);
  const [step, setStep] = useState(0);

  const toggleClue = (id: string) => {
    setBought((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const posOf = (deltas: number[]) => deltas.slice(0, step).reduce((a, b) => a + b, 0);

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <Flag className="w-3.5 h-3.5 text-[var(--diagram-accent)]" />
          赛马情报拼图推演（已购线索 {bought.length} / 3）
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(4, s + 1))}
            className="px-2.5 py-1 rounded bg-[var(--diagram-accent)] text-white text-[11px] font-medium cursor-pointer"
          >
            {step < 4 ? `推进第 ${step + 1} 轮` : '已抵终盘'}
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            重置赛道
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {HORSE_CLUES.map((h) => {
          const pos = posOf(h.trueDelta);
          const known = bought.includes(h.id);
          return (
            <div key={h.id} className="space-y-1">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-[var(--text-primary)]">{h.horse}</span>
                <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                  当前第 {pos} / 8 格 {known ? '（已掌握规律）' : '（情报缺失）'}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${(pos / 8) * 100}%`,
                    backgroundColor: known ? 'var(--diagram-accent)' : 'var(--text-muted)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
        {HORSE_CLUES.map((c) => {
          const active = bought.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggleClue(c.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-[12px] border transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--diagram-brass)] bg-[var(--diagram-brass)]/10 text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              {active ? c.text : `点击花石榴石解锁「${c.horse}」的隐藏走位情报`}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. 公开与跳过 (genius-open-pass)                                            */
/* -------------------------------------------------------------------------- */
const OPEN_PASS_DECK = [
  { color: '黑', val: 8 },
  { color: '红', val: 2 },
  { color: '黑', val: 10 },
  { color: '红', val: 4 },
  { color: '黑', val: 9 },
  { color: '红', val: 1 },
  { color: '黑', val: 7 },
  { color: '红', val: 3 },
];

function OpenPassDiagram() {
  const [idx, setIdx] = useState(0);
  const [passesLeft, setPassesLeft] = useState(3);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<string[]>([]);

  const done = idx >= OPEN_PASS_DECK.length;
  const cur = OPEN_PASS_DECK[idx];

  const act = (action: 'open' | 'pass') => {
    if (done) return;
    if (action === 'pass' && passesLeft <= 0) return;
    if (action === 'open') {
      const gained = cur.color === '黑' ? cur.val : Math.max(0, cur.val - 2);
      setScore((s) => s + gained);
      setHistory((h) => [...h, `公开 ${cur.color}${cur.val}（+${gained}）`]);
    } else {
      setPassesLeft((p) => p - 1);
      setHistory((h) => [...h, `跳过 ${cur.color}?`]);
    }
    setIdx((i) => i + 1);
  };

  const reset = () => {
    setIdx(0);
    setPassesLeft(3);
    setScore(0);
    setHistory([]);
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[var(--diagram-brass)] tabular-nums">得分 {score}</span>
          <span className="text-[var(--text-muted)]">·</span>
          <span className="text-[var(--text-secondary)] tabular-nums">剩余跳过 {passesLeft} 次</span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          重洗牌堆
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 py-3 px-4 rounded-lg bg-[var(--bg-surface)]">
        <div>
          <p className="text-[11px] text-[var(--text-muted)]">当前牌背提示（红黑交替结构）</p>
          <p className="text-[16px] font-bold text-[var(--text-primary)] mt-0.5">
            {done ? '牌堆已打空' : `第 ${idx + 1} 张 · ${cur.color}色牌背`}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={done}
            onClick={() => act('open')}
            className="px-3 py-1.5 rounded-md bg-[var(--diagram-accent)] text-white text-[12px] font-medium disabled:opacity-40 cursor-pointer"
          >
            公开（Open）
          </button>
          <button
            type="button"
            disabled={done || passesLeft <= 0}
            onClick={() => act('pass')}
            className="px-3 py-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-primary)] text-[12px] disabled:opacity-40 cursor-pointer"
          >
            跳过（Pass）
          </button>
        </div>
      </div>

      <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
        {history.length === 0
          ? '观察牌背颜色交替规律：把大牌集中留在“黑背”公开、把小牌留在“红背”跳过，就能单刷拉爆分数。'
          : history.join(' → ')}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. 豆的困境 (genius-kongs-dilemma)                                          */
/* -------------------------------------------------------------------------- */
function KongsDilemmaDiagram() {
  const [redVotes, setRedVotes] = useState(4);
  const total = 7;
  const blueVotes = total - redVotes;
  const isMajorityTrap = redVotes >= 5 || blueVotes >= 5;

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <Scale className="w-3.5 h-3.5 text-[var(--diagram-brass)]" />
          7 人投票天平模拟器
        </span>
        <span className="text-[var(--text-muted)] tabular-nums">
          红阵营 {redVotes} 票 vs 蓝阵营 {blueVotes} 票
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={7}
        value={redVotes}
        onChange={(e) => setRedVotes(Number(e.target.value))}
        className="w-full accent-[var(--diagram-accent)] cursor-pointer"
        aria-label="调整红阵营得票数"
      />

      <div className="grid grid-cols-2 gap-3 text-[12px]">
        <div className="p-3 rounded-lg bg-[var(--bg-surface)]">
          <div className="text-[var(--text-muted)]">红阵营（{redVotes} 人）</div>
          <div className="text-[15px] font-bold text-[var(--text-primary)] mt-1">
            {redVotes === 4 ? '精准控盘 · 每人 +3 分' : redVotes >= 5 ? '过度拥挤 · 触发反噬 0 分' : redVotes === 0 ? '无人选择' : '少数反杀机会'}
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[var(--bg-surface)]">
          <div className="text-[var(--text-muted)]">蓝阵营（{blueVotes} 人）</div>
          <div className="text-[15px] font-bold text-[var(--text-primary)] mt-1">
            {blueVotes === 4 ? '精准控盘 · 每人 +3 分' : blueVotes >= 5 ? '过度拥挤 · 触发反噬 0 分' : blueVotes === 0 ? '无人选择' : '趁虚逆袭 +2 分'}
          </div>
        </div>
      </div>

      <p className="text-[12px] text-[var(--text-secondary)]">
        {isMajorityTrap
          ? '一旦某一方堆到 5 票以上，看似铁板的多数派反而会因阈值失衡被反杀——哪怕只有一人暗中跑票，就能重写胜负。'
          : '4 比 3 是最微妙的平衡点：多数派看似稳赢，却随时担心队友在密室里偷偷倒戈。'}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. 印第安扑克 (genius-indian-poker)                                         */
/* -------------------------------------------------------------------------- */
function IndianPokerDiagram() {
  const [oppCard, setOppCard] = useState(7);
  const [myHidden, setMyHidden] = useState(10);
  const [pot, setPot] = useState(4);
  const [myChips, setMyChips] = useState(20);
  const [result, setResult] = useState<string | null>(null);

  const deal = () => {
    const a = Math.floor(Math.random() * 10) + 1;
    let b = Math.floor(Math.random() * 10) + 1;
    if (b === a) b = (b % 10) + 1;
    setOppCard(a);
    setMyHidden(b);
    setPot(2);
    setResult(null);
  };

  const resolve = (action: 'call' | 'fold') => {
    if (result) return;
    if (action === 'fold') {
      const penalty = myHidden === 10 ? 10 : 0;
      const loss = Math.floor(pot / 2) + penalty;
      setMyChips((c) => Math.max(0, c - loss));
      setResult(
        penalty > 0
          ? `致命失误！你头上竟然是 [10]，弃牌额外罚扣 10 筹码（共损 ${loss}）！`
          : `你选择弃牌止损，翻开己牌为 [${myHidden}]（对手 [${oppCard}]）。`
      );
    } else {
      if (myHidden > oppCard) {
        setMyChips((c) => c + pot);
        setResult(`开牌胜利！你 [${myHidden}] > 对手 [${oppCard}]，收下底池 +${pot} 筹码。`);
      } else if (myHidden < oppCard) {
        setMyChips((c) => Math.max(0, c - pot));
        setResult(`开牌落败：你 [${myHidden}] < 对手 [${oppCard}]，损失 ${pot} 筹码。`);
      } else {
        setResult(`双方同为 [${myHidden}] 平局，退回底池。`);
      }
    }
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-semibold text-[var(--diagram-brass)] tabular-nums">
          己方筹码：{myChips} · 当前底池：{pot}
        </span>
        <button
          type="button"
          onClick={deal}
          className="inline-flex items-center gap-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          发下一手
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-lg bg-[var(--bg-surface)]">
          <div className="text-[11px] text-[var(--text-muted)]">你额头的牌</div>
          <div className="text-[24px] font-bold text-[var(--text-primary)] mt-1 tabular-nums">
            {result ? myHidden : '?'}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
            {result ? '已翻开' : '仅对手可见'}
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[var(--bg-surface)]">
          <div className="text-[11px] text-[var(--text-muted)]">对手额头的牌</div>
          <div className="text-[24px] font-bold text-[var(--diagram-accent)] mt-1 tabular-nums">
            {oppCard}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">你可直接看到</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={!!result}
          onClick={() => setPot((p) => p + 2)}
          className="px-3 py-1.5 rounded-md border border-[var(--border-subtle)] text-[12px] text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
        >
          加注 +2
        </button>
        <button
          type="button"
          disabled={!!result}
          onClick={() => resolve('call')}
          className="px-3 py-1.5 rounded-md bg-[var(--diagram-accent)] text-white text-[12px] font-medium disabled:opacity-40 cursor-pointer"
        >
          跟注开牌
        </button>
        <button
          type="button"
          disabled={!!result}
          onClick={() => resolve('fold')}
          className="px-3 py-1.5 rounded-md border border-[var(--border-subtle)] text-[12px] text-[var(--text-secondary)] disabled:opacity-40 cursor-pointer"
        >
          弃牌（10 点罚 10）
        </button>
      </div>

      {result && (
        <p className="text-[12px] text-[var(--text-primary)] border-t border-[var(--border-subtle)] pt-3">
          {result}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. 食物链 (genius-food-chain)                                               */
/* -------------------------------------------------------------------------- */
const ANIMALS = [
  { id: 'lion', name: '狮子', tier: 1, rule: '顶级掠食者；连续 1 轮未进食立即饿死。' },
  { id: 'croc', name: '鳄鱼', tier: 2, rule: '江河霸主；连续 2 轮未进食饿死，可与鳄鱼鸟共生。' },
  { id: 'snake', name: '毒蛇', tier: 3, rule: '被攻击时反而毒死掠食者，全员最怕误食的陷阱牌。' },
  { id: 'chameleon', name: '变色龙', tier: 4, rule: '报身份时可伪装成任意动物，只要活到终局即胜。' },
] as const;

function FoodChainDiagram() {
  const [selected, setSelected] = useState<string>('lion');
  const [room, setRoom] = useState<'草原' | '江河' | '天空' | '森林'>('草原');
  const info = ANIMALS.find((a) => a.id === selected) ?? ANIMALS[0];

  const roomVerdict =
    selected === 'lion' && room === '草原'
      ? '狮子在草原遭遇猎物可饱餐存活，但小心对方是不是伪装成鹿的毒蛇。'
      : selected === 'snake'
        ? `毒蛇潜伏在「${room}」静候掠食者上门：谁敢对你下嘴，当场被反杀。`
        : selected === 'chameleon'
          ? `变色龙躲进「${room}」并伪装成毒蛇宣称身份，高阶猛兽顿时不敢轻举妄动。`
          : `${info.name}前往「${room}」：若本轮无法进食，饥饿倒计时将继续逼近。`;

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex flex-wrap gap-2">
        {ANIMALS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setSelected(a.id)}
            className={`px-3 py-1.5 rounded-md border text-[12px] cursor-pointer transition-colors ${
              selected === a.id
                ? 'border-[var(--diagram-accent)] bg-[var(--diagram-accent)]/15 text-[var(--text-primary)] font-medium'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            {a.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-2">
        {(['天空', '草原', '江河', '森林'] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRoom(r)}
            className={`py-2 rounded-lg text-[12px] border cursor-pointer transition-colors ${
              room === r
                ? 'border-[var(--diagram-brass)] bg-[var(--diagram-brass)]/15 text-[var(--text-primary)] font-semibold'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="text-[12px] space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
        <p className="text-[var(--text-primary)] font-medium">{info.rule}</p>
        <p className="text-[var(--text-secondary)]">{roomVerdict}</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. 黑与白 (genius-black-and-white)                                          */
/* -------------------------------------------------------------------------- */
function BlackAndWhiteDiagram() {
  const [used, setUsed] = useState<number[]>([]);
  const [oppPool, setOppPool] = useState<number[]>([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  const [myWins, setMyWins] = useState(0);
  const [oppWins, setOppWins] = useState(0);
  const [note, setNote] = useState('偶数为黑砖（0,2,4,6,8），奇数为白砖（1,3,5,7）。点击一块盲出对拼。');

  const playTile = (n: number) => {
    if (used.includes(n) || oppPool.length === 0) return;
    const oppPick = oppPool[Math.floor((n * 3 + oppPool.length) % oppPool.length)];
    const oppColor = oppPick % 2 === 0 ? '黑' : '白';
    setUsed((u) => [...u, n]);
    setOppPool((p) => p.filter((x) => x !== oppPick));
    if (n > oppPick) {
      setMyWins((w) => w + 1);
      setNote(`你出 [${n}]（${n % 2 === 0 ? '黑' : '白'}）击败对手的「${oppColor}砖」（具体数字不公开）→ 己方 +1 胜！`);
    } else if (n < oppPick) {
      setOppWins((w) => w + 1);
      setNote(`你出 [${n}] 不敌对手的「${oppColor}砖」→ 对手 +1 胜（对手该色大牌已消耗）。`);
    } else {
      setNote(`你出 [${n}] 与对手的「${oppColor}砖」打平！`);
    }
  };

  const reset = () => {
    setUsed([]);
    setOppPool([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    setMyWins(0);
    setOppWins(0);
    setNote('偶数为黑砖（0,2,4,6,8），奇数为白砖（1,3,5,7）。点击一块盲出对拼。');
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-semibold text-[var(--text-primary)] tabular-nums">
          己方 {myWins} 胜 · 对手 {oppWins} 胜
        </span>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          重置九砖
        </button>
      </div>

      <div className="grid grid-cols-9 gap-1.5">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
          const isBlack = n % 2 === 0;
          const spent = used.includes(n);
          return (
            <button
              key={n}
              type="button"
              disabled={spent}
              onClick={() => playTile(n)}
              className={`py-2.5 rounded-md font-bold text-[13px] border transition-transform active:scale-95 disabled:opacity-25 cursor-pointer tabular-nums ${
                isBlack
                  ? 'bg-[#1a1a1d] text-[#f3f0e8] border-white/15'
                  : 'bg-[#f4f1ea] text-[#1a1a1d] border-black/15'
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>

      <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">{note}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. 十二将棋 (genius-twelve-janggi)                                          */
/* -------------------------------------------------------------------------- */
const JANGGI_PIECES = [
  { id: 'king', name: '王', moves: '八方向各 1 格', tip: '吃掉敌王或闯入敌阵底线撑过 1 回合即胜。' },
  { id: 'rook', name: '将', moves: '前、后、左、右 1 格', tip: '正面压制核心，俘虏后空降叫杀威力极大。' },
  { id: 'bishop', name: '相', moves: '四个斜方向 1 格', tip: '负责切断对角线与奇袭敌王侧翼。' },
  { id: 'pawn', name: '子→侯', moves: '向前 1 格；入敌阵升变“侯”走六向', tip: '小兵一旦踩进底线翻面成侯，战力瞬间质变。' },
] as const;

function TwelveJanggiDiagram() {
  const [focus, setFocus] = useState<string>('king');
  const current = JANGGI_PIECES.find((p) => p.id === focus) ?? JANGGI_PIECES[0];

  // 3x4 board, center piece placed at row 2, col 1 (index 7)
  const centerIdx = 7;
  const reachMap: Record<string, number[]> = {
    king: [3, 4, 5, 6, 8, 9, 10, 11],
    rook: [4, 6, 8, 10],
    bishop: [3, 5, 9, 11],
    pawn: [4, 3, 5, 6, 8, 10],
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {JANGGI_PIECES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setFocus(p.id)}
              className={`px-2.5 py-1 rounded-md border text-[12px] cursor-pointer ${
                focus === p.id
                  ? 'border-[var(--diagram-brass)] bg-[var(--diagram-brass)]/15 text-[var(--text-primary)] font-semibold'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-[var(--text-muted)]">3×4 棋盘走法与打入示意</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-4 items-center">
        <div className="grid grid-cols-3 gap-1.5 w-[160px] mx-auto">
          {Array.from({ length: 12 }).map((_, i) => {
            const isEnemyBase = i < 3;
            const isCenter = i === centerIdx;
            const canMove = reachMap[focus].includes(i);
            return (
              <div
                key={i}
                className={`h-10 rounded flex items-center justify-center text-[12px] font-bold border ${
                  isCenter
                    ? 'bg-[var(--diagram-accent)] text-white border-[var(--diagram-accent)]'
                    : canMove
                      ? 'bg-[var(--diagram-brass)]/25 text-[var(--text-primary)] border-[var(--diagram-brass)]'
                      : isEnemyBase
                        ? 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-dashed border-[var(--border-subtle)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-subtle)]'
                }`}
              >
                {isCenter ? current.name[0] : canMove ? '•' : isEnemyBase ? '敌' : ''}
              </div>
            );
          })}
        </div>

        <div className="space-y-1.5 text-[12px]">
          <div className="font-semibold text-[var(--text-primary)]">
            {current.name}：{current.moves}
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed">{current.tip}</p>
          <p className="text-[11px] text-[var(--text-muted)]">
            关键规则：吃掉的任何敌子都会进入手牌，下回合可直接空降在非敌阵底线的任意空位。
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. 恐怖赛跑 (genius-horror-race)                                            */
/* -------------------------------------------------------------------------- */
function HorrorRaceDiagram() {
  const [coins, setCoins] = useState<number[]>([3, 4, 2, 1, 2]);
  const names = ['吸血鬼', '僵尸', '木乃伊', '狼人', '幽灵'];

  const maxCoin = Math.max(...coins);
  const minCoin = Math.min(...coins);

  const adjust = (idx: number, delta: number) => {
    setCoins((prev) => prev.map((v, i) => (i === idx ? Math.max(0, Math.min(8, v + delta)) : v)));
  };

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <Footprints className="w-3.5 h-3.5 text-[var(--diagram-accent)]" />
          暗币控盘模拟器（最多与最少均受限）
        </span>
        <span className="text-[11px] text-[var(--text-muted)]">增减硬币观察哪只怪物停步</span>
      </div>

      <div className="space-y-2">
        {names.map((name, i) => {
          const v = coins[i];
          const stalled = v === maxCoin || v === minCoin;
          return (
            <div key={name} className="flex items-center justify-between gap-3 py-1.5 border-b border-[var(--border-subtle)] last:border-0 text-[12px]">
              <span className="w-14 font-medium text-[var(--text-primary)]">{name}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => adjust(i, -1)}
                  className="w-6 h-6 rounded border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
                >
                  −
                </button>
                <span className="w-10 text-center tabular-nums font-semibold text-[var(--text-primary)]">
                  {v} 币
                </span>
                <button
                  type="button"
                  onClick={() => adjust(i, 1)}
                  className="w-6 h-6 rounded border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
                >
                  +
                </button>
              </div>
              <span
                className={`text-[11px] font-medium ${
                  stalled ? 'text-[var(--text-muted)]' : 'text-[var(--diagram-brass)]'
                }`}
              >
                {v === maxCoin ? '过热罚站（0 格）' : v === minCoin ? '垫底停步（0 格）' : '中游推进（+2 格）'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. 石榴石小偷 (genius-garnet-thief)                                        */
/* -------------------------------------------------------------------------- */
function GarnetThiefDiagram() {
  const [accused, setAccused] = useState<string | null>(null);
  const suspects = [
    { name: '李相敏', room: '进入 3 颗宝石室（人多平分）', isThief: false },
    { name: '张东民', room: '进入 2 颗宝石室（账目吻合）', isThief: false },
    { name: '金京勋', room: '表面慌张喊冤，实则独吞暗扣宝石', isThief: true },
  ];

  const picked = suspects.find((s) => s.name === accused);

  return (
    <div className="rounded-xl bg-[var(--diagram-surface)] border border-[var(--diagram-border)] p-3.5 sm:p-5 space-y-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <Gem className="w-3.5 h-3.5 text-[var(--diagram-accent)]" />
          三间宝库分赃与抓贼投票
        </span>
        {accused && (
          <button
            type="button"
            onClick={() => setAccused(null)}
            className="text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            重新指认
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {suspects.map((s) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setAccused(s.name)}
            className={`p-3 rounded-lg text-left border transition-colors cursor-pointer ${
              accused === s.name
                ? 'border-[var(--diagram-accent)] bg-[var(--diagram-accent)]/12'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--diagram-brass)]'
            }`}
          >
            <div className="font-semibold text-[13px] text-[var(--text-primary)]">{s.name}</div>
            <div className="text-[11px] text-[var(--text-secondary)] mt-1 leading-relaxed">{s.room}</div>
          </button>
        ))}
      </div>

      <p className="text-[12px] text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-3">
        {!picked
          ? '每回合三间密室分别放入 1 / 2 / 3 颗石榴石。点击一名嫌疑人投票指认“石榴石小偷”。'
          : picked.isThief
            ? '指认命中！小偷本轮赃物作废，但实战里金京勋正是靠“示弱装傻”骗过了所有老江湖。'
            : `冤枉好人！${picked.name} 并非小偷——真正的小偷趁乱把本轮石榴石全数揣进兜里。`}
      </p>
    </div>
  );
}

// Keep unused imports tree-shaken cleanly
void Crown;
void Dices;
void Eye;
void EyeOff;
void ShieldAlert;
void Sparkles;
void Swords;

export const THE_GENIUS_DIAGRAMS: Record<string, ComponentType> = {
  'genius-123-game': Genius123Diagram,
  'genius-scamming-horse': ScammingHorseDiagram,
  'genius-open-pass': OpenPassDiagram,
  'genius-kongs-dilemma': KongsDilemmaDiagram,
  'genius-indian-poker': IndianPokerDiagram,
  'genius-food-chain': FoodChainDiagram,
  'genius-black-and-white': BlackAndWhiteDiagram,
  'genius-twelve-janggi': TwelveJanggiDiagram,
  'genius-horror-race': HorrorRaceDiagram,
  'genius-garnet-thief': GarnetThiefDiagram,
};
