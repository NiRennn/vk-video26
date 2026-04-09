import "./Checklist.scss";

import checkImg from "../../../public/images/check.png";

const items = [
  "Формат видео — 9:16, без чёрных рамок",
  "Хронометраж от\u00A030\u00A0секунд до\u00A02\u00A0минут 59\u00A0секунд",
  "Первый кадр цепляет, и\u00A0на\u00A0нём есть текст с\u00A0коротким заголовком и\u00A0описанием события",
  "Если клип является частью длинного видео, проверьте, что на\u00A0него есть ссылка в\u00A0описании клипа",
];
 
function Checklist() {
  return (
    <section id="checklist" className="Checklist">
      <div className="Checklist__content">
        <div className="Checklist__content-header" data-reveal>
          <p className="Checklist__content-header-text">Проверьте свой клип</p>
        </div>

        <div
          className="Checklist__content-content"
          data-reveal
          data-reveal-y="24"
        >
          <div className="Checklist__list">
            {items.map((item, index) => (
              <div key={index} className="Checklist__item">
                <span className="Checklist__bullet" />
                <span className="Checklist__text">{item}</span>
              </div>
            ))}
          </div>

          <img src={checkImg} alt="" className="check-img" />
        </div>
      </div>
    </section>
  );
}

export default Checklist;