import "./Footer.scss";
import footerImg from "../../../public/icons/footer-mail.svg";
import likeImg from "../../../public/icons/like.svg";

export default function Footer() {
  return (
    <footer id="contacts" className="Footer">
      <div className="Footer__content" data-reveal data-reveal-y="24">
        <div className="Footer__content-top">
          <p className="Footer__content-top-text">Контакты</p>
        </div>
        <div className="Footer__content-mid">
          <img src={footerImg} alt="" className="mid-img" />
          <div>
            <p className="mid-text">video-news@vkteam.ru</p>
          </div>
        </div>
        <div className="Footer__content-bot">
          <p className="bot-text">© 2026 Команда VK Видео</p>
          <img src={likeImg} alt="" className="bot-img" />
        </div>
      </div>
    </footer>
  );
}
