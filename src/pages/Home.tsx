import invitePhoto from '../../public/images/invite.jpg';
import { Link } from 'react-router-dom';
import Countdown from '../components/Countdown';
import BlessingWall from '../components/BlessingWall';

const quickFacts = [
  { icon: '🎀', label: '新郎', value: '周健' },
  { icon: '🌷', label: '新娘', value: '吴子晨' },
  { icon: '📅', label: '日期', value: '2027.01.02' },
  { icon: '💌', label: '寄语', value: '敬请期待' },
];

const VENUE = '江苏淮安市福地豪都大酒店4楼豪都厅';
const MAP_SEARCH = 'https://uri.amap.com/search?keyword=' +
  encodeURIComponent('淮安市福地豪都大酒店') +
  '&city=' + encodeURIComponent('淮安') +
  '&view=map';

const stars = [
  { left: '8%', top: '6%', w: 2, d: '0s' },
  { left: '22%', top: '12%', w: 3, d: '.6s' },
  { left: '38%', top: '4%', w: 2, d: '1.2s' },
  { left: '55%', top: '9%', w: 3, d: '.3s' },
  { left: '72%', top: '5%', w: 2, d: '1.8s' },
  { left: '88%', top: '14%', w: 3, d: '.9s' },
  { left: '14%', top: '22%', w: 2, d: '2.1s' },
  { left: '48%', top: '18%', w: 2, d: '1.5s' },
  { left: '80%', top: '24%', w: 2, d: '.2s' },
  { left: '64%', top: '30%', w: 2, d: '2.6s' },
];

export default function Home() {
  return (
    <div className="page invite-page">
      {/* 星空 / 流星 / 云层 / 樱花 —— 全部纯 CSS 装饰 */}
      <div className="sky" aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="star"
            style={{ left: s.left, top: s.top, width: s.w, height: s.w, animationDelay: s.d }}
          />
        ))}
        <span className="shooting" />
        <span className="cloud cloud-a" />
        <span className="cloud cloud-b" />
        <span className="petal petal-a" aria-hidden="true">❀</span>
        <span className="petal petal-b" aria-hidden="true">✿</span>
        <span className="petal petal-c" aria-hidden="true">❁</span>
        <span className="petal petal-d" aria-hidden="true">✾</span>
      </div>

      <header className="invite-header">
        <p className="kicker">WEDDING INVITATION</p>
        <h1 className="invite-title">
          <span className="spark">✦</span>
          我们结婚啦
          <span className="spark">✧</span>
        </h1>
        <p className="invite-sub">我们要结婚啦 ♡</p>
      </header>

      <main className="invite-main">
        {/* 新人 */}
        <section className="names">
          <span className="name">周健</span>
          <span className="heart" aria-hidden="true">♥</span>
          <span className="name">吴子晨</span>
        </section>

        {/* 日期 */}
        <div className="date-pill">
          <span className="date-day">2027.01.02</span>
          <span className="date-label">敬请期待</span>
        </div>

        {/* 结婚倒计时 */}
        <Countdown />

        {/* 请帖照片 */}
        <figure className="invite-photo-frame">
          <span className="frame-corner tl" aria-hidden="true">✦</span>
          <span className="frame-corner tr" aria-hidden="true">✧</span>
          <span className="frame-corner bl" aria-hidden="true">✧</span>
          <span className="frame-corner br" aria-hidden="true">✦</span>
          <img
            src={invitePhoto}
            alt="周健与吴子晨的结婚请帖"
            loading="eager"
          />
          <figcaption className="frame-tag">我们的请帖</figcaption>
        </figure>

        {/* 信息小卡 */}
        <section className="fact-grid">
          {quickFacts.map((fact) => (
            <div className="fact-card" key={fact.label}>
              <span className="fact-icon" aria-hidden="true">{fact.icon}</span>
              <div className="fact-body">
                <span className="fact-label">{fact.label}</span>
                <span className="fact-value">{fact.value}</span>
              </div>
            </div>
          ))}
        </section>

        {/* 婚礼地点 + 地图 */}
        <section className="venue-card">
          <div className="venue-head">
            <span className="venue-icon" aria-hidden="true">📍</span>
            <div className="venue-body">
              <span className="venue-label">婚礼地点</span>
              <p className="venue-address">{VENUE}</p>
            </div>
          </div>
          <a
            className="venue-map-link"
            href={MAP_SEARCH}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">🗺️</span> 打开地图导航前往
          </a>
        </section>

        {/* 祝福留言 */}
        <BlessingWall />

        {/* 底部寄语 */}
        <footer className="invite-foot">
          <p className="expect">敬请期待</p>
          <p className="gratitude">— 感谢你的见证与祝福 —</p>
          <Link to="/detail" className="invite-more">
            查看详情 →
          </Link>
        </footer>
      </main>
    </div>
  );
}
