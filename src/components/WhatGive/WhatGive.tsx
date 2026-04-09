import "./WhatGive.scss";
import what1 from "../../../public/images/what1.png";
import what2 from "../../../public/images/what2.png";
import what3 from "../../../public/images/what3.png";

function WhatGive() {
  return (
    <section id="whatGive" className="WhatGive"> 
      <div className="WhatGive__content">
        <div className="WhatGive__content-header" data-reveal>
          <p className="WhatGive__content-header-text">
            Что даёт участие
            <br /> в&nbsp;проекте
          </p>
        </div>
        <div className="WhatGive__content-content">
          <div className="WhatGive__content-content-block" data-reveal data-reveal-y="28">
            <p className="whatGive-block-text">
              Повышение охватов вашего канала VK&nbsp;Видео и&nbsp;сообщества
              ВКонтакте
            </p>
            <img src={what1} alt="" className="whatGive-block-img" />
          </div>
          <div className="WhatGive__content-content-block" data-reveal data-reveal-y="28" data-reveal-delay="0.05">
            <p className="whatGive-block-text">
              Приток аудитории при просмотре короткого формата и&nbsp;переходе
              в&nbsp;длинный контент
            </p>
            <img src={what2} alt="" className="whatGive-block-img" />
          </div>
          <div className="WhatGive__content-content-block"  data-reveal data-reveal-y="28" data-reveal-delay="0.1">
            <p className="whatGive-block-text">
              Рост узнаваемости канала через рекомендательную систему клипов
              VK&nbsp;Видео
            </p>
            <img src={what3} alt="" className="whatGive-block-img thirdImg" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhatGive;
