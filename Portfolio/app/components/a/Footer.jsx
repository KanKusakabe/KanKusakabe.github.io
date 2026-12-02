// app/components/a/Footer.jsx
// サイト共通のフッター（大きな「Get in touch!」とリンク）
// アカウントは public/contact.json に書く。ここで決めるのは載せる SNS と順番だけ。
import contact from "@/public/contact.json";

// フッターに載せる SNS（contact.json の social のキー）
const FOOTER_SOCIAL = ["x", "github", "linkedin", "instagram", "facebook"];

export default function Footer({ footer, cvHref }) {
  return (
    <footer className="a-footer">
      <div className="a-wrap">
        <div className="a-big-cta">
          <span className="o" aria-hidden="true">{footer.cta_outline}</span>
          <span><a href={`mailto:${contact.email}`}>{footer.cta}</a></span>
          <span className="o" aria-hidden="true">{footer.cta_outline}</span>
        </div>
        <div className="a-foot-row">
          <span>{footer.copyright}</span>
          <ul>
            {FOOTER_SOCIAL.map((key) => (
              <li key={key}>
                <a href={contact.social[key].url} target="_blank" rel="noopener noreferrer">{contact.social[key].name}</a>
              </li>
            ))}
            <li><a href={cvHref} target="_blank" rel="noopener noreferrer">CV</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
