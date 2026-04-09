import "./About.scss";
import aboutT1 from "../../../public/images/aboutT12.png";
import aboutT2 from "../../../public/images/aboutT21.png";
import aboutB1 from "../../../public/images/aboutB1.png";
import aboutB2 from "../../../public/images/aboutB2.png";
import aboutM1 from "../../../public/images/aboutM1.png";

function About() {
  return (
    <section id="about" className="About">
      <div className="About__content">
        <div className="About__content-header" data-reveal>
          <h1 className="About__content-header-text">
            Про&nbsp;новостные клипы <br />
            VK&nbsp;Видео
          </h1>
        </div>

        <div className="About__content-content">
          <div
            className="About__content-content-block About__content-content-block--first"
            data-reveal
            data-reveal-y="28"
          >
            <div className="About__content-content-textBlock">
              <p className="About__content-content-textBlock-title">Что это</p>
              <p className="About__content-content-textBlock-subtitle">
                Короткие вертикальные видео по&nbsp;актуальному инфоповоду:
                в&nbsp;них важно быстро и&nbsp;чётко рассказать, что произошло
              </p>
            </div>

            <div className="About__content-content-imgBlock">
              <img
                src={aboutT1}
                alt=""
                className="About__content-content-imgBlock-image T1"
              />
              <img
                src={aboutT2}
                alt=""
                className="About__content-content-imgBlock-image T2"
              />
            </div>
          </div>

          <div
            className="About__content-content-block About__content-content-block--second"
            data-reveal
            data-reveal-y="28"
            data-reveal-delay="0.05"
          >
            <div className="About__content-content-textBlock">
              <p className="About__content-content-textBlock-title">
                Как объединяются
              </p>
              <p className="About__content-content-textBlock-subtitle">
                В&nbsp;разделе «Новости» клипы объединяются в&nbsp;темы
                (подборки роликов по&nbsp;конкретному событию) и&nbsp;в
                тематические подразделы
              </p>
            </div>

            <div className="About__content-content-imgBlock">
              <img
                src={aboutM1}
                alt=""
                className="About__content-content-imgBlock-image M1"
              />
            </div>
          </div>

          <div
            className="About__content-content-block About__content-content-block--third"
            data-reveal
            data-reveal-y="28"
            data-reveal-delay="0.1"
          >
            <div className="About__content-content-textBlock">
              <p className="About__content-content-textBlock-title">
                Где можно смотреть
              </p>
              <p className="About__content-content-textBlock-subtitle">
                Кроме раздела «Новости», клипы показываются в&nbsp;ленте клипов
                и&nbsp;в поиске
              </p>
            </div>

            <div className="About__content-content-imgBlock">
              <img
                src={aboutB1}
                alt=""
                className="About__content-content-imgBlock-image B1"
              />
              <img
                src={aboutB2}
                alt=""
                className="About__content-content-imgBlock-image B2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
