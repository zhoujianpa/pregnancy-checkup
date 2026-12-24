import { useMemo } from 'react';

// 用 Vite 的 glob 收集 public/images/image 下的所有图片，构建后自动带 base 前缀
const imageModules = import.meta.glob('../../public/images/image/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const IMAGES: string[] = Object.values(imageModules);

function shuffle<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function PhotoWall() {
  // 每次进入页面随机打乱一次，顺序固定到本次渲染
  const images = useMemo(() => shuffle(IMAGES), []);

  if (images.length === 0) return null;

  return (
    <section className="photo-wall" aria-label="我们的照片墙">
      <h2 className="photo-wall-title">
        <span className="spark">✦</span> 我们的照片墙 <span className="spark">✧</span>
      </h2>
      <div className="photo-wall-grid">
        {images.map((src, i) => (
          <figure className={`photo-wall-item photo-wall-item-${i % 4}`} key={src}>
            <img
              src={src}
              alt={`周健与吴子晨的照片 ${i + 1}`}
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
