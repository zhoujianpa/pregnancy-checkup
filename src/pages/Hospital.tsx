import invitePhoto from '../../public/images/invite.jpg';
import { useNavigate } from 'react-router-dom';
import PhotoWall from '../components/PhotoWall';

const details = [
  { label: '新郎', value: '周健' },
  { label: '新娘', value: '吴子晨' },
  { label: '结婚日期', value: '2027年1月2日' },
  { label: '婚礼地点', value: '福地豪都大酒店4楼豪都厅' },
];

const timeline = [
  { icon: '💌', title: '收到请帖', desc: '谢谢你收到这份心意' },
  { icon: '💍', title: '见证誓言', desc: '2027.01.02 一起见证' },
  { icon: '🎉', title: '举杯同庆', desc: '敬请期待' },
];

export default function Hospital() {
  const navigate = useNavigate();

  return (
    <div className="page invite-detail">
      <header className="invite-header detail-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← 返回
        </button>
        <p className="kicker">OUR DAY</p>
        <h1 className="invite-title small">周健 &amp; 吴子晨</h1>
        <p className="invite-sub">2027.01.02 · 敬请期待</p>
      </header>

      <main className="invite-main">
        <section className="info-card invite-info">
          {details.map((item) => (
            <div className="info-row" key={item.label}>
              <span className="info-label">{item.label}</span>
              <span className="info-value">{item.value}</span>
            </div>
          ))}
        </section>

        <section className="invite-timeline">
          {timeline.map((step) => (
            <div className="timeline-item invite-step" key={step.title}>
              <span className="timeline-icon" aria-hidden="true">{step.icon}</span>
              <div className="timeline-content">
                <span className="timeline-week">{step.title}</span>
                <span className="timeline-title">{step.desc}</span>
              </div>
            </div>
          ))}
        </section>

        <PhotoWall />

        <section className="invite-photo-frame detail-photo">
          <img
            src={invitePhoto}
            alt="周健与吴子晨的结婚请帖"
            loading="lazy"
          />
        </section>

        <footer className="invite-foot">
          <p className="expect">敬请期待</p>
          <p className="gratitude">— 感谢你的见证与祝福 —</p>
        </footer>
      </main>
    </div>
  );
}
