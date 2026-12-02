// app/components/a/ContactCard.jsx
// 連絡先のカード。メールと CV は1行ずつ、SNS は2列。ヘッダーの写真に重ねて置く。
// アカウント（URL と表示名）は public/contact.json に書く。ここで決めるのは載せる SNS と順番だけ。
import contact from "@/public/contact.json";
import { DownloadIcon, GithubIcon, InstagramIcon, LinkedInIcon, MailIcon, XIcon } from "./icons";

// カードに載せる SNS（contact.json の social のキー）とアイコン
const CARD_SOCIAL = [
  ["github", GithubIcon],
  ["x", XIcon],
  ["instagram", InstagramIcon],
  ["linkedin", LinkedInIcon],
];

export default function ContactCard({ title, cvLabel, cvHref }) {
  return (
    <div className="a-contact" id="contact">
      <h3>{title}</h3>
      <ul>
        <li className="wide"><MailIcon /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
        <li className="wide">
          <DownloadIcon />
          <a href={cvHref} target="_blank" rel="noopener noreferrer">{cvLabel}</a>
        </li>
        {CARD_SOCIAL.map(([key, Icon]) => (
          <li key={key}>
            <Icon />
            <a href={contact.social[key].url} target="_blank" rel="noopener noreferrer">{contact.social[key].handle}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
