import "./WhatWarn.scss";

import what1 from "../../../public/images/Whatwarn12.png";
import what2 from "../../../public/images/Whatwarn21.png";
import what3 from "../../../public/images/Whatwarn31.png";

// import what2M from "../../../public/images/Whatwarn2.png";
// import what3M from "../../../public/images/Whatwarn3.png";

function WhatWarn() {
  return (
    <section className="WhatWarn">
      <div className="WhatWarn__content">
        <div className="WhatWarn__content-header" data-reveal>
          <h1 className="WhatWarn__content-header-text">
            На&nbsp;что ещё нужно
            <br />
            обратить внимание
          </h1>
        </div>

        <div className="WhatWarn__content-wrapper">
          <div
            className="WhatWarn__content-block"
            data-reveal
            data-reveal-y="28"
          >
            <div className="WhatWarn__content-textBlock">
              <p className="WhatWarn__content-textBlock-title">Первый кадр</p>
              <p className="WhatWarn__content-textBlock-subtitle">
                Он будет обложкой клипа. По&nbsp;нему событие должно считываться
                даже без&nbsp;звука: используйте крупный план и&nbsp;чёткое
                изображение
              </p>
            </div>

            <div className="WhatWarn__content-imgBlock pt30">
              <img
                src={what1}
                alt=""
                className="WhatWarn__content-imgBlock-img "
              />
            </div>
          </div>

          <div
            className="WhatWarn__content-block"
            data-reveal
            data-reveal-y="28"
            data-reveal-delay="0.05"
          >
            <div className="WhatWarn__content-textBlock">
              <p className="WhatWarn__content-textBlock-title">Содержание</p>
              <p className="WhatWarn__content-textBlock-subtitle">
                Добавьте короткий заголовок в&nbsp;3–5 слов и&nbsp;описание
                в&nbsp;1–2 предложения. Если клип является частью длинного
                видео, обязательно добавьте ссылку на&nbsp;него в&nbsp;описании
                клипа
              </p>
            </div>

            <div className="WhatWarn__content-imgBlock pb30">
              <img
                src={what2}
                alt=""
                className="WhatWarn__content-imgBlock-img "
              />
            </div>
          </div>

          <div
            className="WhatWarn__content-block"
            data-reveal
            data-reveal-y="28"
            data-reveal-delay="0.1"
          >
            <div className="WhatWarn__content-textBlock">
              <p className="WhatWarn__content-textBlock-title">Субтитры</p>
              <p className="WhatWarn__content-textBlock-subtitle">
                Клипы часто смотрят без&nbsp;звука, поэтому лучше добавлять
                субтитры. Для&nbsp;иностранной речи они нужны обязательно
              </p>
            </div>

            <div className="WhatWarn__content-imgBlock pb30">
              <img
                src={what3}
                alt=""
                className="WhatWarn__content-imgBlock-img "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhatWarn;
