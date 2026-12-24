import { useEffect, useState } from 'react';

const WEDDING_TIME = new Date('2027-01-02T10:00:00+08:00').getTime();

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function computeRemaining(): Remaining {
  const diff = WEDDING_TIME - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: false,
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function Countdown() {
  const [remaining, setRemaining] = useState<Remaining>(computeRemaining);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(computeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (remaining.done) {
    return (
      <section className="countdown" aria-label="结婚倒计时">
        <p className="countdown-done">💍 今天，我们结婚啦 ♡</p>
      </section>
    );
  }

  return (
    <section className="countdown" aria-label="结婚倒计时">
      <p className="countdown-label">距离婚礼还有</p>
      <div className="countdown-row">
        <div className="count-unit">
          <span className="count-num">{remaining.days}</span>
          <span className="count-name">天</span>
        </div>
        <span className="count-colon" aria-hidden="true">:</span>
        <div className="count-unit">
          <span className="count-num">{pad(remaining.hours)}</span>
          <span className="count-name">时</span>
        </div>
        <span className="count-colon" aria-hidden="true">:</span>
        <div className="count-unit">
          <span className="count-num">{pad(remaining.minutes)}</span>
          <span className="count-name">分</span>
        </div>
        <span className="count-colon" aria-hidden="true">:</span>
        <div className="count-unit">
          <span className="count-num">{pad(remaining.seconds)}</span>
          <span className="count-name">秒</span>
        </div>
      </div>
    </section>
  );
}
