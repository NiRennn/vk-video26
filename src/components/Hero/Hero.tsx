import "./Hero.scss";
import heroImg from "../../../public/images/hero.png";

export default function Hero() {
  return (
    <section className="Hero" id="hero" data-reveal data-reveal-y="28">
      <div className="Hero__content">
        <div className="Hero__content-top">
          <h1 className="Hero__content-header">
            Гайд для&nbsp;авторов
            <br /> новостных клипов
          </h1>
          <p className="Hero__content-subtext">
            Собрали основные рекомендации
            <br /> для&nbsp;создания новостных роликов
          </p>
        </div>

        <div className="Hero__imageWrap">
          <img src={heroImg} alt="" className="heroImg" />
        </div>
      </div>
    </section>
  );
}
