import { useEffect, useState, type FormEvent } from 'react';

interface Blessing {
  id: string;
  name: string;
  message: string;
  time: number;
}

const STORAGE_KEY = 'wedding-blessings-v1';

// 示例留言：时间按“接近婚礼日”动态生成，避免显示过时的时间
const SEED_BLESSINGS: Blessing[] = [
  {
    id: 'seed-1',
    name: '小明',
    message: '祝你们新婚快乐，百年好合！',
    time: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: 'seed-2',
    name: '小红',
    message: '郎才女貌，天生一对 ♡',
    time: Date.now() - 6 * 60 * 60 * 1000,
  },
];

function loadBlessings(): Blessing[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_BLESSINGS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return SEED_BLESSINGS;
    return parsed.filter(
      (b): b is Blessing =>
        typeof b === 'object' &&
        b !== null &&
        typeof (b as Blessing).id === 'string' &&
        typeof (b as Blessing).name === 'string' &&
        typeof (b as Blessing).message === 'string',
    );
  } catch {
    return SEED_BLESSINGS;
  }
}

function saveBlessings(list: Blessing[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* 存储不可用时忽略，仅当前会话可见 */
  }
}

export default function BlessingWall() {
  const [blessings, setBlessings] = useState<Blessing[]>(loadBlessings);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    saveBlessings(blessings);
  }, [blessings]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedMsg) return;

    const next: Blessing = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      message: trimmedMsg,
      time: Date.now(),
    };
    setBlessings((prev) => [next, ...prev]);
    setName('');
    setMessage('');
    setSent(true);
    window.setTimeout(() => setSent(false), 2200);
  };

  return (
    <section className="blessing" aria-label="祝福留言">
      <h2 className="blessing-title">
        <span className="spark">✦</span> 祝福留言 <span className="spark">✧</span>
      </h2>

      <form className="blessing-form" onSubmit={handleSubmit}>
        <input
          className="blessing-input"
          type="text"
          placeholder="你的名字"
          value={name}
          maxLength={20}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          className="blessing-textarea"
          placeholder="写下对他们的祝福…"
          value={message}
          maxLength={120}
          rows={3}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          className="blessing-submit"
          type="submit"
          disabled={!name.trim() || !message.trim()}
        >
          {sent ? '已送出 ♡' : '送出祝福'}
        </button>
      </form>

      <ul className="blessing-list">
        {blessings.map((b) => (
          <li className="blessing-item" key={b.id}>
            <div className="blessing-item-head">
              <span className="blessing-item-name">{b.name}</span>
              <span className="blessing-item-time">
                {new Date(b.time).toLocaleDateString('zh-CN')}
              </span>
            </div>
            <p className="blessing-item-msg">{b.message}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
