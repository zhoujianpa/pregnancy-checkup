import { useParams, useNavigate } from 'react-router-dom';
import type { HospitalCheckup } from '../types';
import { suzhouMaternal } from '../data/suzhou-maternal';
import BottomNav from '../components/BottomNav';

const dataMap: Record<string, HospitalCheckup> = {
  'suzhou-maternal': suzhouMaternal,
};

export default function Hospital() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const data = id ? dataMap[id] : undefined;

  if (!data) {
    return (
      <div className="page">
        <div className="empty-state">
          <h2>医院信息未找到</h2>
          <button className="btn" onClick={() => navigate('/')}>返回首页</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="header header-detail">
        <button className="back-btn" onClick={() => navigate('/')}>← 返回</button>
        <h1>{data.hospitalName}</h1>
        <p className="subtitle">更新于 {data.lastUpdated}</p>
      </header>

      <main className="main">
        {/* Registration */}
        <section className="section">
          <h2 className="section-title">预约挂号</h2>
          <div className="info-card">
            <div className="info-row">
              <span className="info-label">预约电话</span>
              <a href={`tel:${data.registration.phone}`} className="info-value link">
                {data.registration.phone}
              </a>
            </div>
            <div className="info-row">
              <span className="info-label">预约方式</span>
              <div className="info-tags">
                {data.registration.methods.map((m) => (
                  <span key={m} className="tag tag-green">{m}</span>
                ))}
              </div>
            </div>
            <div className="info-row">
              <span className="info-label">推荐平台</span>
              <div className="info-list">
                {data.registration.platforms.map((p) => (
                  <span key={p} className="info-item">{p}</span>
                ))}
              </div>
            </div>
            <p className="info-tip">💡 {data.registration.tips}</p>
          </div>
        </section>

        {/* Cost */}
        <section className="section">
          <h2 className="section-title">产检费用</h2>
          <div className="info-card">
            <div className="cost-amount">
              <span className="cost-number">¥{data.cost.packageFee.toLocaleString()}</span>
              <span className="cost-unit">套餐费</span>
            </div>
            <p className="info-tip">{data.cost.description}</p>
          </div>
        </section>

        {/* Checkup Schedule */}
        <section className="section">
          <h2 className="section-title">产检时间表</h2>
          <div className="checkup-timeline">
            {data.checkupSchedule.map((checkup, index) => (
              <div key={checkup.week} className="checkup-card">
                <div className="checkup-header">
                  <div className="checkup-week-badge">
                    <span className="week-num">{index + 1}</span>
                  </div>
                  <div className="checkup-meta">
                    <span className="checkup-week">{checkup.week}</span>
                    <span className="checkup-title">{checkup.title}</span>
                  </div>
                  {checkup.fasting && <span className="fasting-badge">需空腹</span>}
                </div>
                <ul className="checkup-items">
                  {checkup.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {checkup.notes && (
                  <div className="checkup-notes">
                    <span className="notes-icon">📝</span>
                    <span>{checkup.notes}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Location */}
        <section className="section">
          <h2 className="section-title">就诊地址</h2>
          <div className="info-card">
            <div className="info-row">
              <span className="info-label">地址</span>
              <span className="info-value">{data.location.address}</span>
            </div>
            <div className="info-row">
              <span className="info-label">楼栋</span>
              <span className="info-value">{data.location.building}</span>
            </div>
            <div className="info-row">
              <span className="info-label">楼层</span>
              <span className="info-value">{data.location.floor}</span>
            </div>
            <div className="info-row">
              <span className="info-label">交通</span>
              <span className="info-value">{data.location.transport}</span>
            </div>
          </div>
        </section>

        {/* Contacts */}
        <section className="section">
          <h2 className="section-title">联系方式</h2>
          <div className="info-card">
            {data.contacts.map((contact) => (
              <div key={contact.department} className="contact-row">
                <div className="contact-dept">{contact.department}</div>
                <a href={`tel:${contact.phone}`} className="contact-phone">{contact.phone}</a>
                <div className="contact-hours">{contact.hours}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}