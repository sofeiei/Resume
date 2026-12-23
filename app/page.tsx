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

export default function Home() {
  return (
    <main>
      {/* ---------- ส่วนบน: รูป ชื่อ ข้อมูลติดต่อ ---------- */}
      <section className="hero">
        {hasImage("/images/profile.png") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="portrait" src="/images/profile.png" alt="Muhammadsofron Yama" />
        ) : (
          <div className="portrait empty">Photo</div>
        )}

        <div className="hero-text">
          <h1>Muhammadsofron Yama</h1>

          <dl className="contact">
            <div>
              <dt>Phone</dt>
              <dd>+66 92 650 5729</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>forget.zoph90@gmail.com</dd>
            </div>
            <div>
              <dt>LINE @</dt>
              <dd>0926505729</dd>
            </div>
            <div>
              <dt>Location</dt>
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
              <h2>EDC JAN 2026</h2>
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

        {/* งานที่ 6 */}
        <article className="work">
          <Shot src="/images/edc-xiaomi.jpg" alt="Xiaomi Booth Staff at EDC, December 2026" label="Xiaomi at EDC" />
          <div className="meta">
            <div>
              <h2>EDC DEC 2026</h2>
              <p className="role">Xiaomi Booth Staff</p>
              <ul className="points">
                <li>Welcomed visitors to the Xiaomi booth.</li>
                <li>Invited visitors to take pictures at the photo booth.</li>
                <li>Looked after the booth and supported the team during crowded periods.</li>
              </ul>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}