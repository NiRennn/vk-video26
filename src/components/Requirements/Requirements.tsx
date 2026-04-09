import "./Requirements.scss";

import req1 from "../../../public/icons/req1.svg";
// import req2 from "../../../public/icons/req2.svg";
import req3 from "../../../public/icons/req3.svg";
import req4 from "../../../public/icons/req4.svg";

import underlineImg from "../../../public/images/under.svg";

function Requirements() {
  return (
    <section id="recomendations" className="Requirements">
      <div className="Requirements__content">
        <div className="Requirements__content-left" data-reveal>
          <p className="Requirements__content-left-text">
            <span className="Requirements__title-line">Рекомендации для</span>
            <br />
            <span className="Requirements__title-line Requirements__title-line--underlined">
              публикации
              <img
                src={underlineImg}
                alt=""
                aria-hidden="true"
                className="Requirements__title-underline"
              />
            </span>{" "}
            <span className="Requirements__title-line">клипа</span>
          </p>
        </div>

        <div className="Requirements__content-right">
          <div className="right-item" data-reveal data-reveal-y="28">
            <div className="right-item-header">
              <img src={req1} alt="" className="right-item-header-img" />
              <p className="right-item-header-text">Сроки публикации</p>
            </div>

            <div className="right-item-cont">
              <p className="right-item-cont-text">
                Опубликуйте клип как можно быстрее. Лучше в&nbsp;течение
                1–2&nbsp;часов после появления инфоповода
              </p>
            </div>
          </div>

          <div
            className="right-item"
            data-reveal
            data-reveal-y="28"
            data-reveal-delay="0.05"
          >
            <div className="right-item-header">
              <img src={req4} alt="" className="right-item-header-img" />
              <p className="right-item-header-text">Контент</p>
            </div>

            <div className="right-item-cont">
              <p className="right-item-cont-text">
                Подойдут любые материалы с&nbsp;места событий, фрагменты
                из&nbsp;вашего выпуска новостей или ролики очевидцев,
                не&nbsp;нарушающие авторские права
              </p>
            </div>
          </div>

          <div
            className="right-item"
            data-reveal
            data-reveal-y="28"
            data-reveal-delay="0.05"
          >
            <div className="right-item-header">
              <img src={req3} alt="" className="right-item-header-img" />
              <p className="right-item-header-text">Хронометраж</p>
            </div>

            <div className="right-item-cont">
              <p className="right-item-cont-text">
                Хронометраж — от&nbsp;30&nbsp;секунд до&nbsp;2&nbsp;минут
                59&nbsp;секунд. Клип длиннее 3&nbsp;минут становится
                горизонтальным видео
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Requirements;