import "./HowGet.scss";
import how1 from "../../../public/icons/how1.svg";
import how2 from "../../../public/icons/how2.svg";
import how3 from "../../../public/icons/how3.svg";
// import how4 from "../../../public/icons/how4.svg";
import howImg from "../../../public/images/howImg.png";
// import underlineImg from "../../../public/images/under.svg";

function HowGet() {
  return (
    <section id="howToGet" className="HowGet">
      <div className="HowGet__content" data-reveal data-reveal-y="24">
        <div className="HowGet__content-header">
          <p className="HowGet__content-header-text">
            Как получить
            <br />
            больше охватов
          </p>
        </div>
        <div className="HowGet__content-content">
          <div className="HowGet__content-content-block">
            <div className="block-item">
              <img src={how1} alt="" className="block-item-img" />
              <div className="block-item-right">
                <p className="block-item-right-title">
                  Один клип — один инфоповод
                </p>
                <p className="block-item-right-subtitle">
                  Если событие развивается, лучше снять отдельный ролик
                </p>
              </div>
            </div>
            <div className="block-item">
              <img src={how2} alt="" className="block-item-img" />
              <div className="block-item-right">
                <p className="block-item-right-title">
                  Зацепите внимание в&nbsp;начале клипа
                </p>
                <p className="block-item-right-subtitle">
                  Например, фактом, ярким кадром или&nbsp;числом. Если у&nbsp;клипа
                  длинная вводная часть, то&nbsp;вероятность, что его досмотрят,
                  меньше
                </p>
              </div>
            </div>
            <div className="block-item">
              <img src={how3} alt="" className="block-item-img" />
              <div className="block-item-right">
                <p className="block-item-right-title">
                  Ведите зрителя на&nbsp;длинное видео
                </p>
                <p className="block-item-right-subtitle">
                  В&nbsp;конце ролика обозначьте, что есть полный сюжет
                  с&nbsp;деталями. Это может увеличить количество просмотров
                  на&nbsp;длинном видео
                </p>
              </div>
            </div>
          </div>
          <div>
            <img src={howImg} alt="" className="howImg" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowGet;