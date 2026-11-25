import { Link, useMatch } from "react-router-dom";
import Style from "./Header.style.module.scss";

export const Header = () => {
  const isVacancies = Boolean(useMatch("/vacancies/*"));
  const isAbout = Boolean(useMatch("/about"));

  return (
    <header className={Style.header}>
      <div className={Style.logo}>
        <span className={Style["logo-icon"]}>hh</span>
        <span>.FrontEnd</span>
      </div>

      <nav className={Style.navigation}>
        <Link
          to="/vacancies"
          className={
            isVacancies
              ? Style["active-link"]
              : `${Style["active-link"]} ${Style["about-link"]}`
          }
          aria-current={isVacancies ? "page" : undefined}
        >
          Вакансии FE
          {isVacancies && <span className={Style.dot} />}
        </Link>

        <Link
          to="/about"
          className={
            isAbout
              ? Style["active-link"]
              : `${Style["active-link"]} ${Style["about-link"]}`
          }
          aria-current={isAbout ? "page" : undefined}
        >
          Обо мне
          {isAbout && <span className={Style.dot} />}
        </Link>
      </nav>
    </header>
  );
};
