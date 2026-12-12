import fs from "node:fs";
import path from "node:path";

// ถ้าไม่มีไฟล์รูปใน public/ จะแสดงกรอบว่างแทน
function hasImage(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

// รูปแต่ละงาน ใช้ใน public/images/
function Shot({ src, alt, label }: { src: string; alt: string; label: string }) {
  if (!hasImage(src)) return <div className="shot empty">{label}</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="shot" src={src} alt={alt} />;
}

// ไอคอนเส้น (SVG) ใช้กับข้อมูลติดต่อ
function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      {/* ---------- ชื่อ (อยู่บนสุด) ---------- */}
      <h1 className="name">Muhammadsofron Yama</h1>

      {/* ---------- ส่วนบน: รูป + ข้อมูลติดต่อ ---------- */}
      <section className="hero">
        {hasImage("/images/profile.png") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="portrait" src="/images/profile.png" alt="Muhammadsofron Yama" />
        ) : (
          <div className="portrait empty">Photo</div>
        )}

        <div className="hero-text">
          <dl className="contact">
            <div>
              <dt aria-label="Phone">
                <Icon>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </Icon>
              </dt>
              <dd>+66 92 650 5729</dd>
            </div>
            <div>
              <dt aria-label="Email">
                <Icon>
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </Icon>
              </dt>
              <dd>forget.zoph90@gmail.com</dd>
            </div>
            <div>
              <dt aria-label="LINE ID">
                <Icon>
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </Icon>
              </dt>
              <dd><a href="https://line.me/ti/p/rekQru8PdC" target="_blank" rel="noopener noreferrer">Click add LINE</a></dd>
            </div>
            <div>
              <dt aria-label="Address">
                <Icon>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </Icon>
              </dt>
              <dd>Phuket, Thailand</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------- ส่วนล่าง: รูปงานเรียงลงมา ---------- */}
      <section className="works">
        {/* งานที่ 1 — อยากเพิ่ม/ลบ bullet ก็เพิ่ม/ลบ <li> */}
        <article className="work">
          <Shot src="/images/edc.jpg" alt="Box Office Staff at EDC" label="EDC" />
          <div className="meta">
            <div>
              <h2>EDC</h2>
              <p className="role">Box Office Staff</p>
              <ul className="points">
                <li>Sold tickets and exchanged tickets for wristbands at the box office.</li>
                <li>Managed queues and answered questions from attendees.</li>
                <li>Worked with the team to keep service quick during peak hours.</li>
              </ul>
            </div>
          </div>
        </article>

        {/* งานที่ 2 */}
        <article className="work">
          <Shot src="/images/hm.jpg" alt="Stock / Delivery Staff at H&M" label="H&M" />
          <div className="meta">
            <div>
              <h2>H&amp;M</h2>
              <p className="role">Stock / Delivery Staff</p>
              <ul className="points">
                <li>Received delivered stock at the store and sorted it for the shop floor team.</li>
                <li>Prepared items so floor staff could hang and display them quickly.</li>
              </ul>
            </div>
          </div>
        </article>

        {/* งานที่ 3 */}
        <article className="work">
          <Shot src="/images/american-eagle.jpg" alt="Sale Associate at American Eagle" label="American Eagle" />
          <div className="meta">
            <div>
              <h2>American Eagle</h2>
              <p className="role">Sale Associate</p>
              <ul className="points">
                <li>Assisted shoppers with sizing, fitting rooms, and product recommendations during busy shifts.</li>
                <li>Folded, restocked, and organized merchandise in Thai, Malay, and English-friendly service.</li>
              </ul>
            </div>
          </div>
        </article>

        {/* งานที่ 4 */}
        <article className="work">
          <Shot src="/images/coffee-club.jpg" alt="Server at The Coffee Club" label="The Coffee Club" />
          <div className="meta">
            <div>
              <h2>The Coffee Club</h2>
              <p className="role">Service Staff</p>
              <ul className="points">
                <li>Took orders and served customers accurately during busy periods.</li>
                <li>Maintained cleanliness and hygiene standards in the service area.</li>
              </ul>
            </div>
          </div>
        </article>

        {/* งานที่ 5 */}
        <article className="work">
          <Shot src="/images/restaurant.jpg" alt="Service Staff at a restaurant" label="Restaurant" />
          <div className="meta">
            <div>
              <h2>Restaurant</h2>
              <p className="role">Service Staff</p>
              <ul className="points">
                <li>Served guests, coordinated with kitchen staff, and handled requests politely.</li>
              </ul>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
