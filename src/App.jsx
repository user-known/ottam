import React, { useEffect } from "react";
import "../css/site.css";

function SiteMarkup() {
  return (
    <>
      {"\n"}
      <svg
        xmlns={"http://www.w3.org/2000/svg"}
        style={{
          position: "absolute",
          width: "0",
          height: "0",
          overflow: "hidden",
        }}
        aria-hidden={"true"}
      >
        <defs>
          {"\n"}
          <symbol id={"i-arrow-right"} viewBox={"0 0 24 24"}>
            <path d={"M5 12h14"}></path> <path d={"m12 5 7 7-7 7"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-arrow-up-right"} viewBox={"0 0 24 24"}>
            <path d={"M7 7h10v10"}></path> <path d={"M7 17 17 7"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-menu"} viewBox={"0 0 24 24"}>
            <line x1={"4"} x2={"20"} y1={"12"} y2={"12"}></line>{" "}
            <line x1={"4"} x2={"20"} y1={"6"} y2={"6"}></line>{" "}
            <line x1={"4"} x2={"20"} y1={"18"} y2={"18"}></line>
          </symbol>
          {"\n"}
          <symbol id={"i-x"} viewBox={"0 0 24 24"}>
            <path d={"M18 6 6 18"}></path> <path d={"m6 6 12 12"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-footprints"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"
              }
            ></path>{" "}
            <path
              d={
                "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"
              }
            ></path>{" "}
            <path d={"M16 17h4"}></path> <path d={"M4 13h4"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-timer"} viewBox={"0 0 24 24"}>
            <line x1={"10"} x2={"14"} y1={"2"} y2={"2"}></line>{" "}
            <line x1={"12"} x2={"15"} y1={"14"} y2={"11"}></line>{" "}
            <circle cx={"12"} cy={"14"} r={"8"}></circle>
          </symbol>
          {"\n"}
          <symbol id={"i-gauge"} viewBox={"0 0 24 24"}>
            <path d={"m12 14 4-4"}></path>{" "}
            <path d={"M3.34 19a10 10 0 1 1 17.32 0"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-trophy"} viewBox={"0 0 24 24"}>
            <path d={"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}></path>{" "}
            <path d={"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}></path>{" "}
            <path d={"M4 22h16"}></path>{" "}
            <path
              d={"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}
            ></path>{" "}
            <path
              d={"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}
            ></path>{" "}
            <path d={"M18 2H6v7a6 6 0 0 0 12 0V2Z"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-users"} viewBox={"0 0 24 24"}>
            <path d={"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}></path>{" "}
            <circle cx={"9"} cy={"7"} r={"4"}></circle>{" "}
            <path d={"M22 21v-2a4 4 0 0 0-3-3.87"}></path>{" "}
            <path d={"M16 3.13a4 4 0 0 1 0 7.75"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-calendar-days"} viewBox={"0 0 24 24"}>
            <path d={"M8 2v4"}></path> <path d={"M16 2v4"}></path>{" "}
            <rect width={"18"} height={"18"} x={"3"} y={"4"} rx={"2"}></rect>{" "}
            <path d={"M3 10h18"}></path> <path d={"M8 14h.01"}></path>{" "}
            <path d={"M12 14h.01"}></path> <path d={"M16 14h.01"}></path>{" "}
            <path d={"M8 18h.01"}></path> <path d={"M12 18h.01"}></path>{" "}
            <path d={"M16 18h.01"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-map-pin"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
              }
            ></path>{" "}
            <circle cx={"12"} cy={"10"} r={"3"}></circle>
          </symbol>
          {"\n"}
          <symbol id={"i-clock"} viewBox={"0 0 24 24"}>
            <circle cx={"12"} cy={"12"} r={"10"}></circle>{" "}
            <polyline points={"12 6 12 12 16 14"}></polyline>
          </symbol>
          {"\n"}
          <symbol id={"i-check"} viewBox={"0 0 24 24"}>
            <path d={"M20 6 9 17l-5-5"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-chevron-down"} viewBox={"0 0 24 24"}>
            <path d={"m6 9 6 6 6-6"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-chevron-left"} viewBox={"0 0 24 24"}>
            <path d={"m15 18-6-6 6-6"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-chevron-right"} viewBox={"0 0 24 24"}>
            <path d={"m9 18 6-6-6-6"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-mail"} viewBox={"0 0 24 24"}>
            <rect width={"20"} height={"16"} x={"2"} y={"4"} rx={"2"}></rect>{" "}
            <path d={"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-phone"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
              }
            ></path>
          </symbol>
          {"\n"}
          <symbol id={"i-route"} viewBox={"0 0 24 24"}>
            <circle cx={"6"} cy={"19"} r={"3"}></circle>{" "}
            <path
              d={"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}
            ></path>{" "}
            <circle cx={"18"} cy={"5"} r={"3"}></circle>
          </symbol>
          {"\n"}
          <symbol id={"i-activity"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
              }
            ></path>
          </symbol>
          {"\n"}
          <symbol id={"i-send"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"
              }
            ></path>{" "}
            <path d={"m21.854 2.147-10.94 10.939"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-target"} viewBox={"0 0 24 24"}>
            <circle cx={"12"} cy={"12"} r={"10"}></circle>{" "}
            <circle cx={"12"} cy={"12"} r={"6"}></circle>{" "}
            <circle cx={"12"} cy={"12"} r={"2"}></circle>
          </symbol>
          {"\n"}
          <symbol id={"i-flag"} viewBox={"0 0 24 24"}>
            <path
              d={"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"}
            ></path>{" "}
            <line x1={"4"} x2={"4"} y1={"22"} y2={"15"}></line>
          </symbol>
          {"\n"}
          <symbol id={"i-medal"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"
              }
            ></path>{" "}
            <path d={"M11 12 5.12 2.2"}></path>{" "}
            <path d={"m13 12 5.88-9.8"}></path> <path d={"M8 7h8"}></path>{" "}
            <circle cx={"12"} cy={"17"} r={"5"}></circle>{" "}
            <path d={"M12 18v-2h-.5"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-zap"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
              }
            ></path>
          </symbol>
          {"\n"}
          <symbol id={"i-image"} viewBox={"0 0 24 24"}>
            <rect
              width={"18"}
              height={"18"}
              x={"3"}
              y={"3"}
              rx={"2"}
              ry={"2"}
            ></rect>{" "}
            <circle cx={"9"} cy={"9"} r={"2"}></circle>{" "}
            <path d={"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-flame"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"
              }
            ></path>
          </symbol>
          {"\n"}
          <symbol id={"i-award"} viewBox={"0 0 24 24"}>
            <path
              d={
                "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"
              }
            ></path>{" "}
            <circle cx={"12"} cy={"8"} r={"6"}></circle>
          </symbol>
          {"\n"}
          <symbol id={"i-trending-up"} viewBox={"0 0 24 24"}>
            <polyline points={"22 7 13.5 15.5 8.5 10.5 2 17"}></polyline>{" "}
            <polyline points={"16 7 22 7 22 13"}></polyline>
          </symbol>
          {"\n"}
          <symbol id={"i-camera"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"
              }
            ></path>{" "}
            <circle cx={"12"} cy={"13"} r={"3"}></circle>
          </symbol>
          {"\n"}
          <symbol id={"i-maximize-2"} viewBox={"0 0 24 24"}>
            <polyline points={"15 3 21 3 21 9"}></polyline>{" "}
            <polyline points={"9 21 3 21 3 15"}></polyline>{" "}
            <line x1={"21"} x2={"14"} y1={"3"} y2={"10"}></line>{" "}
            <line x1={"3"} x2={"10"} y1={"21"} y2={"14"}></line>
          </symbol>
          {"\n"}
          <symbol id={"i-dumbbell"} viewBox={"0 0 24 24"}>
            <path d={"M14.4 14.4 9.6 9.6"}></path>{" "}
            <path
              d={
                "M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"
              }
            ></path>{" "}
            <path d={"m21.5 21.5-1.4-1.4"}></path>{" "}
            <path d={"M3.9 3.9 2.5 2.5"}></path>{" "}
            <path
              d={
                "M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"
              }
            ></path>
          </symbol>
          {"\n"}
          <symbol id={"i-heart-pulse"} viewBox={"0 0 24 24"}>
            <path
              d={
                "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
              }
            ></path>{" "}
            <path d={"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-plus"} viewBox={"0 0 24 24"}>
            <path d={"M5 12h14"}></path> <path d={"M12 5v14"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-minus"} viewBox={"0 0 24 24"}>
            <path d={"M5 12h14"}></path>
          </symbol>
          {"\n"}
          <symbol id={"i-arrow-left"} viewBox={"0 0 24 24"}>
            <path d={"m12 19-7-7 7-7"}></path> <path d={"M19 12H5"}></path>
          </symbol>
          {"\n"}
        </defs>
      </svg>
      {"\n"}
      <a className={"skip"} href={"#main"}>
        {"Skip to content"}
      </a>
      {"\n\n"}
      <header className={"site-header"}>
        {"\n  "}
        <div className={"nav"}>
          {"\n    "}
          <a className={"nav-logo"} href={"#top"} aria-label={"Ottam home"}>
            <img
              src={"assets/logo-full-reversed.svg"}
              alt={"Ottam"}
              width={"124"}
              height={"34"}
            />
          </a>
          {"\n    "}
          <nav className={"nav-links"} aria-label={"Main"}>
            {"\n      "}
            <a href={"#top"} id={"navHome"}>
              {"Home"}
            </a>
            {"\n      "}
            <a href={"#about"}>{"About"}</a>
            {"\n      "}
            <a href={"#programs"}>{"Programs"}</a>
            {"\n      "}
            <a href={"#coaches"}>{"Coaches"}</a>
            {"\n      "}
            <a href={"#membership"}>{"Membership"}</a>
            {"\n      "}
            <a href={"#gallery"} id={"navGallery"}>
              {"Gallery"}
            </a>
            {"\n    "}
          </nav>
          {"\n    "}
          <button className={"btn btn-white"} type={"button"} data-join={true}>
            {"Join the club"}
          </button>
          {"\n    "}
          <button
            className={"menu-btn"}
            type={"button"}
            id={"menuBtn"}
            aria-label={"Menu"}
            aria-expanded={"false"}
            aria-controls={"mobileMenu"}
          >
            <svg className={"ic i-open"} aria-hidden={"true"}>
              <use href={"#i-menu"}></use>
            </svg>
            <svg className={"ic i-close"} aria-hidden={"true"}>
              <use href={"#i-x"}></use>
            </svg>
          </button>
          {"\n  "}
        </div>
        {"\n  "}
        <nav className={"mobile-menu"} id={"mobileMenu"} aria-label={"Mobile"}>
          {"\n    "}
          <a href={"#top"}>
            {"Home "}
            <svg className={"ic"} aria-hidden={"true"}>
              <use href={"#i-arrow-right"}></use>
            </svg>
          </a>
          {"\n    "}
          <a href={"#about"}>
            {"About "}
            <svg className={"ic"} aria-hidden={"true"}>
              <use href={"#i-arrow-right"}></use>
            </svg>
          </a>
          {"\n    "}
          <a href={"#programs"}>
            {"Programs "}
            <svg className={"ic"} aria-hidden={"true"}>
              <use href={"#i-arrow-right"}></use>
            </svg>
          </a>
          {"\n    "}
          <a href={"#coaches"}>
            {"Coaches "}
            <svg className={"ic"} aria-hidden={"true"}>
              <use href={"#i-arrow-right"}></use>
            </svg>
          </a>
          {"\n    "}
          <a href={"#membership"}>
            {"Membership "}
            <svg className={"ic"} aria-hidden={"true"}>
              <use href={"#i-arrow-right"}></use>
            </svg>
          </a>
          {"\n    "}
          <a href={"#gallery"}>
            {"Gallery "}
            <svg className={"ic"} aria-hidden={"true"}>
              <use href={"#i-arrow-right"}></use>
            </svg>
          </a>
          {"\n  "}
        </nav>
        {"\n"}
      </header>
      {"\n\n"}
      <main id={"main"}>
        {"\n"}
        <div id={"view-home"}>
          {"\n\n  "}
          {"\n  "}
          <section className={"hero"} id={"top"} aria-label={"Introduction"}>
            {"\n    "}
            <div className={"photo hero-bg"}>
              <img
                src={"assets/img/hero.jpg"}
                alt={"Ottam athlete mid-stride on the track"}
              />
              <span className={"photo-note"}>{"Photo slot: hero"}</span>
              <span className={"shade"}></span>
            </div>
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <div className={"hero-intro"}>
                {"\n        "}
                <div className={"avatars"} aria-hidden={"true"}>
                  <i style={{ "--c": "#FF5A24" }}></i>
                  <i style={{ "--c": "#9CCBFF" }}></i>
                  <i style={{ "--c": "#D9F24F" }}></i>
                </div>
                {"\n        "}
                <span>
                  {
                    "Run more. Improve faster. Belong to a squad that loves the miles."
                  }
                </span>
                {"\n      "}
              </div>
              {"\n      "}
              <h1 className={"h1"}>
                {"Train better. Run faster. Go further."}
              </h1>
              {"\n      "}
              <p className={"hero-sub"}>
                {
                  "Coached programs, timed sessions and a squad for runners who want more from every week."
                }
              </p>
              {"\n      "}
              <div className={"hero-ctas"}>
                {"\n        "}
                <a className={"btn btn-lime"} href={"#programs"}>
                  {"Book a session "}
                  <span className={"dot"}>
                    <svg className={"ic"} aria-hidden={"true"}>
                      <use href={"#i-arrow-right"}></use>
                    </svg>
                  </span>
                </a>
                {"\n        "}
                <a className={"btn btn-white"} href={"#about"}>
                  {"Explore the club "}
                  <span className={"dot"}>
                    <svg className={"ic"} aria-hidden={"true"}>
                      <use href={"#i-arrow-right"}></use>
                    </svg>
                  </span>
                </a>
                {"\n      "}
              </div>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n\n  "}
          {"\n  "}
          <section className={"sec"} id={"about"} aria-label={"About Ottam"}>
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <p className={"mission"}>
                {
                  "We believe running is more than a workout. It's a place to train with purpose, build your pace, "
                }
                <span className={"photo pill-img p1"}></span>
                {" meet "}
                <span className={"photo pill-img p2"}></span>
                {" your squad, and make every "}
                <span className={"photo pill-img p3"}></span>
                {" kilometre count."}
              </p>
              {"\n\n      "}
              <div className={"bento3"}>
                {"\n        "}
                <div className={"card card-dark"}>
                  {"\n          "}
                  <span className={"cap"}>{"Our people"}</span>
                  {"\n          "}
                  <h3>
                    {
                      "Expert coaches, personal guidance and a better way to run."
                    }
                  </h3>
                  {"\n          "}
                  <div className={"people"}>
                    <div className={"avatars"} aria-hidden={"true"}>
                      <i style={{ "--c": "#FF5A24" }}></i>
                      <i style={{ "--c": "#9CCBFF" }}></i>
                      <i style={{ "--c": "#D9F24F" }}></i>
                    </div>
                    <span>{"A growing team of running enthusiasts"}</span>
                  </div>
                  {"\n          "}
                  <div>
                    <a className={"btn btn-line"} href={"#coaches"}>
                      {"Our coaches"}
                    </a>
                  </div>
                  {"\n        "}
                </div>
                {"\n        "}
                <div className={"card"} style={{ color: "#fff" }}>
                  {"\n          "}
                  <div
                    className={"photo bg"}
                    style={{ "--a": "#4a6a8a", "--b": "#16222f" }}
                  >
                    <img
                      src={"assets/img/card-about.jpg"}
                      alt={"Squad warming up before a session"}
                    />
                    <span className={"photo-note"}>
                      {"Photo slot: card-about"}
                    </span>
                    <span className={"shade"}></span>
                  </div>
                  {"\n          "}
                  <span className={"cap"}>{"Sport • Community • Growth"}</span>
                  {"\n          "}
                  <div className={"bubble"}>
                    <div>
                      <b data-count={"2400"} data-suffix={"+"}>
                        {"2,400+"}
                      </b>
                      <small>{"Runners trained"}</small>
                    </div>
                  </div>
                  {"\n          "}
                  <h3>
                    {"Run more."}
                    <br />
                    {"Connect more."}
                  </h3>
                  {"\n        "}
                </div>
                {"\n        "}
                <div className={"card card-soft"}>
                  {"\n          "}
                  <span className={"cap"}>{"Our impact"}</span>
                  {"\n          "}
                  <div>
                    <div
                      className={"big-pct"}
                      data-count={"92"}
                      data-suffix={"%"}
                    >
                      {"92%"}
                    </div>
                    <div
                      className={"meter"}
                      id={"meter"}
                      aria-hidden={"true"}
                    ></div>
                    <div className={"scale"}>
                      <span>{"0%"}</span>
                      <span>{"100%"}</span>
                    </div>
                  </div>
                  {"\n          "}
                  <div className={"card-foot"}>
                    <span>
                      {"Members who would recommend Ottam to a friend"}
                    </span>
                    <a
                      className={"round on"}
                      href={"#membership"}
                      aria-label={"See membership"}
                    >
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-arrow-right"}></use>
                      </svg>
                    </a>
                  </div>
                  {"\n        "}
                </div>
                {"\n      "}
              </div>
              {"\n\n      "}
              <div className={"impact"}>
                {"\n        "}
                <h3>{"Our impact in numbers"}</h3>
                {"\n        "}
                <div className={"nums"}>
                  {"\n          "}
                  <div className={"num"}>
                    <b data-count={"2400"} data-suffix={"+"}>
                      {"2,400+"}
                    </b>
                    <span>{"Students trained"}</span>
                  </div>
                  {"\n          "}
                  <div className={"num"}>
                    <b data-count={"320"} data-suffix={"+"}>
                      {"320+"}
                    </b>
                    <span>{"Podium finishes"}</span>
                  </div>
                  {"\n          "}
                  <div className={"num"}>
                    <b data-count={"5100"} data-suffix={"+"}>
                      {"5,100+"}
                    </b>
                    <span>{"Personal bests"}</span>
                  </div>
                  {"\n          "}
                  <div className={"num"}>
                    <b data-count={"8"} data-suffix={" yrs"}>
                      {"8 yrs"}
                    </b>
                    <span>{"Coaching runners"}</span>
                  </div>
                  {"\n        "}
                </div>
                {"\n        "}
                <p className={"fine"}>
                  {"Sample figures. Replace with the academy's real numbers."}
                </p>
                {"\n      "}
              </div>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n\n  "}
          {"\n  "}
          <section
            className={"sec services"}
            id={"programs"}
            aria-label={"Programs"}
          >
            {"\n    "}
            <div className={"wrap svc-grid"}>
              {"\n      "}
              <div className={"svc-left"}>
                {"\n        "}
                <div className={"svc-top"}>
                  <span className={"tag"}>{"Programs"}</span>
                  <h2 className={"h2"}>{"Made for every part of your run."}</h2>
                </div>
                {"\n        "}
                <div className={"arrows arrows-wrap"} data-for={"svcTrack"}>
                  <button
                    className={"round"}
                    type={"button"}
                    data-dir={"-1"}
                    aria-label={"Previous"}
                  >
                    <svg className={"ic"} aria-hidden={"true"}>
                      <use href={"#i-arrow-left"}></use>
                    </svg>
                  </button>
                  <button
                    className={"round"}
                    type={"button"}
                    data-dir={"1"}
                    aria-label={"Next"}
                  >
                    <svg className={"ic"} aria-hidden={"true"}>
                      <use href={"#i-arrow-right"}></use>
                    </svg>
                  </button>
                </div>
                {"\n      "}
              </div>
              {"\n      "}
              <div>
                {"\n        "}
                <p className={"svc-note"}>
                  {
                    "Pick your level, book a batch and train with a coach who tracks every split. Everything you need to run your best race."
                  }
                </p>
                {"\n        "}
                <div
                  className={"track"}
                  id={"svcTrack"}
                  tabIndex={"0"}
                  aria-label={"Programs carousel"}
                >
                  {"\n          "}
                  <article className={"svc-card"}>
                    <div
                      className={"photo"}
                      style={{ "--a": "#6b7a4a", "--b": "#1d2412" }}
                    >
                      <img
                        src={"assets/img/program-foundation.jpg"}
                        alt={"Foundation program session"}
                      />
                      <span className={"photo-note"}>
                        {"Photo slot: program-foundation"}
                      </span>
                      <span className={"shade"}></span>
                    </div>
                    <div className={"glass"}>
                      <h4>{"Foundation"}</h4>
                      <p>
                        {
                          "Walk-run to your first 5K. 3 sessions a week for 8 weeks."
                        }
                      </p>
                    </div>
                  </article>
                  {"\n          "}
                  <article className={"svc-card"}>
                    <div
                      className={"photo"}
                      style={{ "--a": "#4a6a8a", "--b": "#14202e" }}
                    >
                      <img
                        src={"assets/img/program-performance.jpg"}
                        alt={"Performance program session"}
                      />
                      <span className={"photo-note"}>
                        {"Photo slot: program-performance"}
                      </span>
                      <span className={"shade"}></span>
                    </div>
                    <div className={"glass"}>
                      <h4>{"Performance"}</h4>
                      <p>
                        {
                          "Intervals, tempo and hills for a faster 5K or 10K. 4 sessions a week."
                        }
                      </p>
                    </div>
                  </article>
                  {"\n          "}
                  <article className={"svc-card"}>
                    <div
                      className={"photo"}
                      style={{ "--a": "#8a5a3a", "--b": "#2a160c" }}
                    >
                      <img
                        src={"assets/img/program-endurance.jpg"}
                        alt={"Endurance program long run"}
                      />
                      <span className={"photo-note"}>
                        {"Photo slot: program-endurance"}
                      </span>
                      <span className={"shade"}></span>
                    </div>
                    <div className={"glass"}>
                      <h4>{"Endurance"}</h4>
                      <p>
                        {
                          "Half and full marathon prep with long runs and a proper taper."
                        }
                      </p>
                    </div>
                  </article>
                  {"\n          "}
                  <article className={"svc-card"}>
                    <div
                      className={"photo"}
                      style={{ "--a": "#5a4a8a", "--b": "#1a142e" }}
                    >
                      <img
                        src={"assets/img/program-strength.jpg"}
                        alt={"Strength session for runners"}
                      />
                      <span className={"photo-note"}>
                        {"Photo slot: program-strength"}
                      </span>
                      <span className={"shade"}></span>
                    </div>
                    <div className={"glass"}>
                      <h4>{"Strength"}</h4>
                      <p>
                        {
                          "Gym and mobility work that keeps runners injury free."
                        }
                      </p>
                    </div>
                  </article>
                  {"\n          "}
                  <article className={"svc-card"}>
                    <div
                      className={"photo"}
                      style={{ "--a": "#3a7a7a", "--b": "#0f2626" }}
                    >
                      <img
                        src={"assets/img/program-race.jpg"}
                        alt={"Race day with the squad"}
                      />
                      <span className={"photo-note"}>
                        {"Photo slot: program-race"}
                      </span>
                      <span className={"shade"}></span>
                    </div>
                    <div className={"glass"}>
                      <h4>{"Race days"}</h4>
                      <p>
                        {
                          "Group entries, pacing plans and a squad at every start line."
                        }
                      </p>
                    </div>
                  </article>
                  {"\n        "}
                </div>
                {"\n      "}
              </div>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n\n  "}
          {"\n  "}
          <section className={"sec"} id={"join"} aria-label={"How to join"}>
            {"\n    "}
            <div className={"wrap join"}>
              {"\n      "}
              <div>
                {"\n        "}
                <span className={"tag"}>{"How to join"}</span>
                {"\n        "}
                <h2 className={"h2"}>
                  {"From first session to your best race."}
                </h2>
                {"\n        "}
                <div className={"steps"} id={"steps"}>
                  {"\n          "}
                  <div className={"step open"}>
                    <button type={"button"} aria-expanded={"true"}>
                      <span>{"01"}</span>
                      <b>{"Choose your program"}</b>
                    </button>
                    <p>
                      <span>
                        {
                          "Foundation, Performance or Endurance. Not sure? Use the race predictor and we will match you."
                        }
                      </span>
                    </p>
                  </div>
                  {"\n          "}
                  <div className={"step"}>
                    <button type={"button"} aria-expanded={"false"}>
                      <span>{"02"}</span>
                      <b>{"Book your session"}</b>
                    </button>
                    <p>
                      <span>
                        {
                          "Pick a morning, evening or weekend batch and reserve your first session."
                        }
                      </span>
                    </p>
                  </div>
                  {"\n          "}
                  <div className={"step"}>
                    <button type={"button"} aria-expanded={"false"}>
                      <span>{"03"}</span>
                      <b>{"Arrive and get ready"}</b>
                    </button>
                    <p>
                      <span>
                        {
                          "Meet your coach, do a short timed baseline run and set your first target."
                        }
                      </span>
                    </p>
                  </div>
                  {"\n          "}
                  <div className={"step"}>
                    <button type={"button"} aria-expanded={"false"}>
                      <span>{"04"}</span>
                      <b>{"Run and improve"}</b>
                    </button>
                    <p>
                      <span>
                        {
                          "Train with the squad every week and watch your splits drop."
                        }
                      </span>
                    </p>
                  </div>
                  {"\n        "}
                </div>
                {"\n      "}
              </div>
              {"\n      "}
              <div className={"photo join-img"}>
                <img
                  src={"assets/img/join.jpg"}
                  alt={"Runner finishing a fast interval"}
                />
                <span className={"photo-note"}>{"Photo slot: join"}</span>
              </div>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n\n  "}
          {"\n  "}
          <section
            className={"sec"}
            id={"why"}
            aria-label={"Why Ottam"}
            style={{ paddingTop: "0" }}
          >
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <div className={"sec-head"}>
                <span className={"tag"}>{"Why us"}</span>
                <h2 className={"h2"}>
                  {"More than a workout."}
                  <br />
                  {"A better experience."}
                </h2>
              </div>
              {"\n      "}
              <div className={"why"}>
                {"\n        "}
                <div className={"why-img"} id={"whyImg"}>
                  {"\n          "}
                  <div
                    className={"photo"}
                    style={{ "--a": "#4a6a8a", "--b": "#16222f" }}
                  >
                    <img
                      src={"assets/img/why-1.jpg"}
                      alt={"Coach timing an interval"}
                    />
                    <span className={"photo-note"}>{"Photo slot: why-1"}</span>
                  </div>
                  {"\n          "}
                  <div
                    className={"photo"}
                    style={{ "--a": "#6b7a4a", "--b": "#1d2412" }}
                    hidden={true}
                  >
                    <img
                      src={"assets/img/why-2.jpg"}
                      alt={"Squad on a long run"}
                    />
                    <span className={"photo-note"}>{"Photo slot: why-2"}</span>
                  </div>
                  {"\n          "}
                  <div
                    className={"photo"}
                    style={{ "--a": "#8a5a3a", "--b": "#2a160c" }}
                    hidden={true}
                  >
                    <img
                      src={"assets/img/why-3.jpg"}
                      alt={"Trainee celebrating a personal best"}
                    />
                    <span className={"photo-note"}>{"Photo slot: why-3"}</span>
                  </div>
                  {"\n          "}
                  <div className={"dots"} id={"whyDots"}>
                    <button
                      type={"button"}
                      aria-label={"Photo 1"}
                      aria-current={"true"}
                    ></button>
                    <button type={"button"} aria-label={"Photo 2"}></button>
                    <button type={"button"} aria-label={"Photo 3"}></button>
                  </div>
                  {"\n        "}
                </div>
                {"\n        "}
                <div className={"why-col"}>
                  {"\n          "}
                  <div className={"card card-dark"}>
                    <span className={"ic-badge"}>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-trophy"}></use>
                      </svg>
                    </span>
                    <div className={"stat"} style={{ color: "#fff" }}>
                      {"12+"}
                    </div>
                    <small style={{ color: "#b8b8b2" }}>
                      {"Race-day squads every year"}
                    </small>
                  </div>
                  {"\n          "}
                  <div className={"card card-lime"}>
                    <div className={"avatars"} aria-hidden={"true"}>
                      <i style={{ "--c": "#FF5A24" }}></i>
                      <i style={{ "--c": "#1E1E1E" }}></i>
                      <i style={{ "--c": "#9CCBFF" }}></i>
                    </div>
                    <div className={"stat"}>{"340+"}</div>
                    <small>{"Active runners"}</small>
                  </div>
                  {"\n        "}
                </div>
                {"\n      "}
              </div>
              {"\n      "}
              <div className={"why-row"}>
                {"\n        "}
                <div className={"card"}>
                  <div
                    className={"photo bg"}
                    style={{ "--a": "#5a4a8a", "--b": "#1a142e" }}
                  >
                    <img
                      src={"assets/img/why-social.jpg"}
                      alt={"Runners chatting after a session"}
                    />
                    <span className={"photo-note"}>
                      {"Photo slot: why-social"}
                    </span>
                    <span className={"shade"}></span>
                  </div>
                  <h3>{"Social run"}</h3>
                  <p>{"Meet. Run. Connect."}</p>
                </div>
                {"\n        "}
                <div className={"card c-wide"}>
                  <div
                    className={"photo bg"}
                    style={{ "--a": "#3a7a7a", "--b": "#0f2626" }}
                  >
                    <img
                      src={"assets/img/why-coaching.jpg"}
                      alt={"Coach giving feedback to a runner"}
                    />
                    <span className={"photo-note"}>
                      {"Photo slot: why-coaching"}
                    </span>
                    <span className={"shade"}></span>
                  </div>
                  <h3>{"Expert coaching"}</h3>
                  <p>{"Learn. Improve. Perform."}</p>
                </div>
                {"\n      "}
              </div>
              {"\n      "}
              <p className={"fine"} style={{ textAlign: "center" }}>
                {"Sample figures. Replace with the academy's real numbers."}
              </p>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n\n  "}
          {"\n  "}
          <section
            className={"sec"}
            id={"stories"}
            aria-label={"Trainee stories"}
            style={{ paddingTop: "0" }}
          >
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <blockquote
                className={"quote"}
                id={"quote"}
                style={{ marginLeft: "auto", marginRight: "auto" }}
              >
                {
                  "“[Trainee testimonial. Replace with a real quote about training at Ottam, two or three lines long.]”"
                }
              </blockquote>
              {"\n      "}
              <div
                className={"people-tabs"}
                role={"tablist"}
                aria-label={"Trainee stories"}
              >
                {"\n        "}
                <button
                  className={"pt"}
                  type={"button"}
                  role={"tab"}
                  aria-selected={"false"}
                  style={{ "--c": "#9CCBFF" }}
                >
                  <i></i>
                  <b>{"[Trainee name]"}</b>
                  <small>{"[Program]"}</small>
                </button>
                {"\n        "}
                <button
                  className={"pt"}
                  type={"button"}
                  role={"tab"}
                  aria-selected={"true"}
                  style={{ "--c": "#FF5A24" }}
                >
                  <i></i>
                  <b>{"[Trainee name]"}</b>
                  <small>{"[Program]"}</small>
                </button>
                {"\n        "}
                <button
                  className={"pt"}
                  type={"button"}
                  role={"tab"}
                  aria-selected={"false"}
                  style={{ "--c": "#D9F24F" }}
                >
                  <i></i>
                  <b>{"[Trainee name]"}</b>
                  <small>{"[Program]"}</small>
                </button>
                {"\n      "}
              </div>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n\n  "}
          {"\n  "}
          <section
            className={"sec"}
            id={"coaches"}
            aria-label={"Coaches"}
            style={{ paddingTop: "0" }}
          >
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <div className={"sec-head"}>
                <span className={"tag"}>{"Our coaches"}</span>
                <h2 className={"h2"}>{"Train with the best."}</h2>
              </div>
              {"\n      "}
              <div
                className={"track coaches-track"}
                id={"coachTrack"}
                tabIndex={"0"}
                aria-label={"Coaches carousel"}
              >
                {"\n        "}
                <article className={"coach"}>
                  <div
                    className={"photo"}
                    style={{ "--a": "#4a6a8a", "--b": "#16222f" }}
                  >
                    <img src={"assets/img/coach-1.jpg"} alt={"[Coach name]"} />
                    <span className={"photo-note"}>
                      {"Photo slot: coach-1"}
                    </span>
                    <span className={"shade"}></span>
                  </div>
                  <div className={"glass"}>
                    <h4>{"[Coach name]"}</h4>
                    <p>{"[Role]"}</p>
                  </div>
                </article>
                {"\n        "}
                <article className={"coach"}>
                  <div
                    className={"photo"}
                    style={{ "--a": "#6b7a4a", "--b": "#1d2412" }}
                  >
                    <img src={"assets/img/coach-2.jpg"} alt={"[Coach name]"} />
                    <span className={"photo-note"}>
                      {"Photo slot: coach-2"}
                    </span>
                    <span className={"shade"}></span>
                  </div>
                  <div className={"glass"}>
                    <h4>{"[Coach name]"}</h4>
                    <p>{"[Role]"}</p>
                  </div>
                </article>
                {"\n        "}
                <article className={"coach"}>
                  <div
                    className={"photo"}
                    style={{ "--a": "#8a5a3a", "--b": "#2a160c" }}
                  >
                    <img src={"assets/img/coach-3.jpg"} alt={"[Coach name]"} />
                    <span className={"photo-note"}>
                      {"Photo slot: coach-3"}
                    </span>
                    <span className={"shade"}></span>
                  </div>
                  <div className={"glass"}>
                    <h4>{"[Coach name]"}</h4>
                    <p>{"[Role]"}</p>
                  </div>
                </article>
                {"\n        "}
                <article className={"coach"}>
                  <div
                    className={"photo"}
                    style={{ "--a": "#5a4a8a", "--b": "#1a142e" }}
                  >
                    <img src={"assets/img/coach-4.jpg"} alt={"[Coach name]"} />
                    <span className={"photo-note"}>
                      {"Photo slot: coach-4"}
                    </span>
                    <span className={"shade"}></span>
                  </div>
                  <div className={"glass"}>
                    <h4>{"[Coach name]"}</h4>
                    <p>{"[Role]"}</p>
                  </div>
                </article>
                {"\n        "}
                <article className={"coach"}>
                  <div
                    className={"photo"}
                    style={{ "--a": "#3a7a7a", "--b": "#0f2626" }}
                  >
                    <img src={"assets/img/coach-5.jpg"} alt={"[Coach name]"} />
                    <span className={"photo-note"}>
                      {"Photo slot: coach-5"}
                    </span>
                    <span className={"shade"}></span>
                  </div>
                  <div className={"glass"}>
                    <h4>{"[Coach name]"}</h4>
                    <p>{"[Role]"}</p>
                  </div>
                </article>
                {"\n      "}
              </div>
              {"\n      "}
              <div className={"arrows center"} data-for={"coachTrack"}>
                <button
                  className={"round"}
                  type={"button"}
                  data-dir={"-1"}
                  aria-label={"Previous coach"}
                >
                  <svg className={"ic"} aria-hidden={"true"}>
                    <use href={"#i-arrow-left"}></use>
                  </svg>
                </button>
                <button
                  className={"round on"}
                  type={"button"}
                  data-dir={"1"}
                  aria-label={"Next coach"}
                >
                  <svg className={"ic"} aria-hidden={"true"}>
                    <use href={"#i-arrow-right"}></use>
                  </svg>
                </button>
              </div>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n\n  "}
          {"\n  "}
          <section
            className={"sec"}
            id={"membership"}
            aria-label={"Membership"}
            style={{ paddingTop: "0" }}
          >
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <div className={"sec-head"}>
                <span className={"tag"}>{"Membership"}</span>
                <h2 className={"h2"}>
                  {"Find the right plan for"}
                  <br />
                  {"your running journey."}
                </h2>
              </div>
              {"\n      "}
              <div className={"plans"}>
                {"\n        "}
                <article className={"plan"}>
                  {"\n          "}
                  <div className={"plan-top"}>
                    <span className={"tag"}>{"Starter"}</span>
                    <span className={"tag"}>{"Monthly"}</span>
                  </div>
                  {"\n          "}
                  <div>
                    <h3>{"Foundation"}</h3>
                  </div>
                  {"\n          "}
                  <p className={"for"}>
                    {"For first-time and returning runners."}
                  </p>
                  {"\n          "}
                  <div className={"price"}>
                    <b>{"₹1,500"}</b>
                    <span>{"/ month"}</span>
                  </div>
                  {"\n          "}
                  <h4>{"What's included"}</h4>
                  {"\n          "}
                  <ul>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" 3 coached sessions a week"}
                    </li>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" Walk-run to 5K progression"}
                    </li>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" Form and strength basics"}
                    </li>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" Squad group chat"}
                    </li>
                  </ul>
                  {"\n          "}
                  <div className={"plan-foot"}>
                    <span>{"A simple way to start running."}</span>
                    <button
                      className={"dotbtn"}
                      type={"button"}
                      data-join={"foundation"}
                      aria-label={"Join Foundation"}
                    >
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-arrow-right"}></use>
                      </svg>
                    </button>
                  </div>
                  {"\n        "}
                </article>
                {"\n        "}
                <article className={"plan"}>
                  {"\n          "}
                  <div className={"plan-top"}>
                    <span className={"tag hot"}>{"Most popular"}</span>
                    <span className={"tag"}>{"Monthly"}</span>
                  </div>
                  {"\n          "}
                  <div>
                    <h3>{"Performance"}</h3>
                  </div>
                  {"\n          "}
                  <p className={"for"}>
                    {"For runners chasing a faster 5K or 10K."}
                  </p>
                  {"\n          "}
                  <div className={"price"}>
                    <b>{"₹2,500"}</b>
                    <span>{"/ month"}</span>
                  </div>
                  {"\n          "}
                  <h4>{"What's included"}</h4>
                  {"\n          "}
                  <ul>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" 4 coached sessions a week"}
                    </li>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" Track intervals, tempo and hills"}
                    </li>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" Split-by-split feedback"}
                    </li>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" Race-day pacing plan"}
                    </li>
                  </ul>
                  {"\n          "}
                  <div className={"plan-foot"}>
                    <span>{"Train hard. Get faster."}</span>
                    <button
                      className={"dotbtn"}
                      type={"button"}
                      data-join={"performance"}
                      aria-label={"Join Performance"}
                    >
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-arrow-right"}></use>
                      </svg>
                    </button>
                  </div>
                  {"\n        "}
                </article>
                {"\n        "}
                <article className={"plan"}>
                  {"\n          "}
                  <div className={"plan-top"}>
                    <span className={"tag"}>{"Premium"}</span>
                    <span className={"tag"}>{"Monthly"}</span>
                  </div>
                  {"\n          "}
                  <div>
                    <h3>{"Endurance"}</h3>
                  </div>
                  {"\n          "}
                  <p className={"for"}>
                    {"For half and full marathon runners."}
                  </p>
                  {"\n          "}
                  <div className={"price"}>
                    <b>{"₹3,500"}</b>
                    <span>{"/ month"}</span>
                  </div>
                  {"\n          "}
                  <h4>{"What's included"}</h4>
                  {"\n          "}
                  <ul>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" 5 coached sessions a week"}
                    </li>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" Progressive long runs"}
                    </li>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" Fuelling and taper plan"}
                    </li>
                    <li>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                      {" Personal check-ins with your coach"}
                    </li>
                  </ul>
                  {"\n          "}
                  <div className={"plan-foot"}>
                    <span>{"Built for the long distance."}</span>
                    <button
                      className={"dotbtn"}
                      type={"button"}
                      data-join={"endurance"}
                      aria-label={"Join Endurance"}
                    >
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-arrow-right"}></use>
                      </svg>
                    </button>
                  </div>
                  {"\n        "}
                </article>
                {"\n      "}
              </div>
              {"\n      "}
              <p className={"fine"} style={{ textAlign: "center" }}>
                {
                  "Sample pricing. Replace the amounts and inclusions with the academy's real fees."
                }
              </p>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n\n  "}
          {"\n  "}
          <section
            className={"sec"}
            id={"faq"}
            aria-label={"Questions"}
            style={{ paddingTop: "0" }}
          >
            {"\n    "}
            <div className={"wrap faq"}>
              {"\n      "}
              <div>
                {"\n        "}
                <span className={"tag"}>{"FAQ"}</span>
                {"\n        "}
                <h2 className={"h2"}>
                  {"Got questions? We've got you covered."}
                </h2>
                {"\n        "}
                <div className={"faq-img"}>
                  <div
                    className={"photo"}
                    style={{ "--a": "#3b4a63", "--b": "#14171d" }}
                  >
                    <img
                      src={"assets/img/faq.jpg"}
                      alt={"Squad finishing a session together"}
                    />
                    <span className={"photo-note"}>{"Photo slot: faq"}</span>
                    <span className={"shade"}></span>
                  </div>
                  <div>
                    <b>{"More than a workout. A community."}</b>
                    <small>{"Run. Connect. Belong."}</small>
                  </div>
                </div>
                {"\n      "}
              </div>
              {"\n      "}
              <div className={"faq-list"} id={"faqList"}>
                {"\n        "}
                <div className={"qa open"}>
                  <button type={"button"} aria-expanded={"true"}>
                    <span>{"How do I join a batch?"}</span>
                    <span className={"pm"}>
                      <svg className={"ic i-plus"} aria-hidden={"true"}>
                        <use href={"#i-plus"}></use>
                      </svg>
                      <svg className={"ic i-minus"} aria-hidden={"true"}>
                        <use href={"#i-minus"}></use>
                      </svg>
                    </span>
                  </button>
                  <div className={"a"}>
                    <div>
                      <p>
                        {
                          "Choose a program, pick a batch and send your enquiry. A coach will call to confirm your level and your first session."
                        }
                      </p>
                    </div>
                  </div>
                </div>
                {"\n        "}
                <div className={"qa"}>
                  <button type={"button"} aria-expanded={"false"}>
                    <span>{"Do I need running experience?"}</span>
                    <span className={"pm"}>
                      <svg className={"ic i-plus"} aria-hidden={"true"}>
                        <use href={"#i-plus"}></use>
                      </svg>
                      <svg className={"ic i-minus"} aria-hidden={"true"}>
                        <use href={"#i-minus"}></use>
                      </svg>
                    </span>
                  </button>
                  <div className={"a"}>
                    <div>
                      <p>
                        {
                          "No. Foundation is built for first-time runners and starts with run-walk intervals."
                        }
                      </p>
                    </div>
                  </div>
                </div>
                {"\n        "}
                <div className={"qa"}>
                  <button type={"button"} aria-expanded={"false"}>
                    <span>{"What should I bring to a session?"}</span>
                    <span className={"pm"}>
                      <svg className={"ic i-plus"} aria-hidden={"true"}>
                        <use href={"#i-plus"}></use>
                      </svg>
                      <svg className={"ic i-minus"} aria-hidden={"true"}>
                        <use href={"#i-minus"}></use>
                      </svg>
                    </span>
                  </button>
                  <div className={"a"}>
                    <div>
                      <p>
                        {
                          "Running shoes, a water bottle and comfortable kit. [Add anything else your academy requires.]"
                        }
                      </p>
                    </div>
                  </div>
                </div>
                {"\n        "}
                <div className={"qa"}>
                  <button type={"button"} aria-expanded={"false"}>
                    <span>{"How is my progress tracked?"}</span>
                    <span className={"pm"}>
                      <svg className={"ic i-plus"} aria-hidden={"true"}>
                        <use href={"#i-plus"}></use>
                      </svg>
                      <svg className={"ic i-minus"} aria-hidden={"true"}>
                        <use href={"#i-minus"}></use>
                      </svg>
                    </span>
                  </button>
                  <div className={"a"}>
                    <div>
                      <p>
                        {
                          "Your coach times a baseline run in week one and reviews your splits through the program."
                        }
                      </p>
                    </div>
                  </div>
                </div>
                {"\n        "}
                <div className={"qa"}>
                  <button type={"button"} aria-expanded={"false"}>
                    <span>{"Are there group races and events?"}</span>
                    <span className={"pm"}>
                      <svg className={"ic i-plus"} aria-hidden={"true"}>
                        <use href={"#i-plus"}></use>
                      </svg>
                      <svg className={"ic i-minus"} aria-hidden={"true"}>
                        <use href={"#i-minus"}></use>
                      </svg>
                    </span>
                  </button>
                  <div className={"a"}>
                    <div>
                      <p>
                        {
                          "Yes. The squad enters selected races through the year. [Add your event calendar.]"
                        }
                      </p>
                    </div>
                  </div>
                </div>
                {"\n        "}
                <div className={"qa"}>
                  <button type={"button"} aria-expanded={"false"}>
                    <span>{"What is the cancellation policy?"}</span>
                    <span className={"pm"}>
                      <svg className={"ic i-plus"} aria-hidden={"true"}>
                        <use href={"#i-plus"}></use>
                      </svg>
                      <svg className={"ic i-minus"} aria-hidden={"true"}>
                        <use href={"#i-minus"}></use>
                      </svg>
                    </span>
                  </button>
                  <div className={"a"}>
                    <div>
                      <p>{"[Add your cancellation and refund policy here.]"}</p>
                    </div>
                  </div>
                </div>
                {"\n      "}
              </div>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n\n  "}
          {"\n  "}
          <section className={"cta"} id={"contact"} aria-label={"Join Ottam"}>
            {"\n    "}
            <div className={"photo"}>
              <img
                src={"assets/img/cta.jpg"}
                alt={"Squad at sunrise on the track"}
              />
              <span className={"photo-note"}>{"Photo slot: cta"}</span>
              <span
                className={"shade"}
                style={{
                  background:
                    "linear-gradient(90deg,rgba(10,10,10,.7),rgba(10,10,10,.15))",
                }}
              ></span>
            </div>
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <div>
                {"\n        "}
                <h2 className={"h2"}>
                  {"Train smarter. Run stronger. Win more."}
                </h2>
                {"\n        "}
                <p>
                  {
                    "Run with purpose, improve with your squad and become part of a community that loves the miles as much as you do."
                  }
                </p>
                {"\n        "}
                <div className={"hero-ctas"}>
                  {"\n          "}
                  <button
                    className={"btn btn-lime"}
                    type={"button"}
                    data-join={true}
                  >
                    {"Join the squad "}
                    <span className={"dot"}>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-arrow-right"}></use>
                      </svg>
                    </span>
                  </button>
                  {"\n          "}
                  <a className={"btn btn-white"} href={"#programs"}>
                    {"Book a session "}
                    <span className={"dot"}>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-arrow-right"}></use>
                      </svg>
                    </span>
                  </a>
                  {"\n        "}
                </div>
                {"\n      "}
              </div>
              {"\n      "}
              <div className={"cta-card"}>
                {"\n        "}
                <div
                  className={"photo"}
                  style={{ "--a": "#6b7a4a", "--b": "#1d2412" }}
                >
                  <img
                    src={"assets/img/cta-card.jpg"}
                    alt={"Runners smiling after a session"}
                  />
                  <span className={"photo-note"}>{"Photo slot: cta-card"}</span>
                </div>
                {"\n        "}
                <p>
                  {
                    "Run together. Connect beyond the track. Build your community."
                  }
                </p>
                {"\n        "}
                <button
                  className={"btn btn-lime"}
                  type={"button"}
                  data-join={true}
                >
                  {"Join the club"}
                </button>
                {"\n      "}
              </div>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n"}
        </div>
        {"\n\n"}
        {"\n"}
        <div id={"view-gallery"} hidden={true}>
          {"\n  "}
          <section className={"g-hero"} aria-label={"Gallery"}>
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <span className={"tag"}>{"Gallery"}</span>
              {"\n      "}
              <h1 className={"h1"}>{"Proof of work."}</h1>
              {"\n      "}
              <p>
                {
                  "Podiums, personal bests and early mornings from our trainees."
                }
              </p>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n  "}
          <div className={"g-bar"}>
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <div
                className={"pills"}
                role={"group"}
                aria-label={"Filter photos"}
                id={"gFilter"}
              >
                {"\n        "}
                <button
                  className={"pillbtn"}
                  type={"button"}
                  data-f={"all"}
                  aria-pressed={"true"}
                >
                  {"All"}
                </button>
                {"\n        "}
                <button
                  className={"pillbtn"}
                  type={"button"}
                  data-f={"podium"}
                  aria-pressed={"false"}
                >
                  {"Podiums"}
                </button>
                {"\n        "}
                <button
                  className={"pillbtn"}
                  type={"button"}
                  data-f={"race"}
                  aria-pressed={"false"}
                >
                  {"Race day"}
                </button>
                {"\n        "}
                <button
                  className={"pillbtn"}
                  type={"button"}
                  data-f={"training"}
                  aria-pressed={"false"}
                >
                  {"Training"}
                </button>
                {"\n        "}
                <button
                  className={"pillbtn"}
                  type={"button"}
                  data-f={"community"}
                  aria-pressed={"false"}
                >
                  {"Community"}
                </button>
                {"\n      "}
              </div>
              {"\n      "}
              <span className={"g-count"} id={"gCount"} aria-live={"polite"}>
                {"12 photos"}
              </span>
              {"\n    "}
            </div>
            {"\n  "}
          </div>
          {"\n  "}
          <section aria-label={"Photos"}>
            <div className={"wrap"}>
              <div className={"masonry"} id={"masonry"}>
                {"\n        "}
                <button
                  className={"g-item r1"}
                  type={"button"}
                  data-cat={"podium"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 01: Podium"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#8a5a3a", "--b": "#2a160c" }}
                  >
                    <img src={"assets/img/g01.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g01"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Podium"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r3"}
                  type={"button"}
                  data-cat={"race"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 02: Race day"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#4a6a8a", "--b": "#16222f" }}
                  >
                    <img src={"assets/img/g02.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g02"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Race day"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r2"}
                  type={"button"}
                  data-cat={"training"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 03: Training"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#6b7a4a", "--b": "#1d2412" }}
                  >
                    <img src={"assets/img/g03.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g03"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Training"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r4"}
                  type={"button"}
                  data-cat={"community"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 04: Community"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#5a4a8a", "--b": "#1a142e" }}
                  >
                    <img src={"assets/img/g04.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g04"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Community"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r3"}
                  type={"button"}
                  data-cat={"race"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 05: Race day"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#8a5a3a", "--b": "#2a160c" }}
                  >
                    <img src={"assets/img/g05.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g05"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Race day"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r1"}
                  type={"button"}
                  data-cat={"podium"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 06: Podium"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#4a6a8a", "--b": "#16222f" }}
                  >
                    <img src={"assets/img/g06.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g06"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Podium"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r2"}
                  type={"button"}
                  data-cat={"training"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 07: Training"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#6b7a4a", "--b": "#1d2412" }}
                  >
                    <img src={"assets/img/g07.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g07"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Training"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r4"}
                  type={"button"}
                  data-cat={"community"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 08: Community"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#5a4a8a", "--b": "#1a142e" }}
                  >
                    <img src={"assets/img/g08.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g08"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Community"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r1"}
                  type={"button"}
                  data-cat={"podium"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 09: Podium"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#8a5a3a", "--b": "#2a160c" }}
                  >
                    <img src={"assets/img/g09.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g09"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Podium"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r3"}
                  type={"button"}
                  data-cat={"race"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 10: Race day"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#4a6a8a", "--b": "#16222f" }}
                  >
                    <img src={"assets/img/g10.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g10"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Race day"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r2"}
                  type={"button"}
                  data-cat={"training"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 11: Training"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#6b7a4a", "--b": "#1d2412" }}
                  >
                    <img src={"assets/img/g11.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g11"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Training"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n        "}
                <button
                  className={"g-item r4"}
                  type={"button"}
                  data-cat={"community"}
                  data-title={"[Trainee name], [Event]"}
                  aria-label={"Open photo 12: Community"}
                >
                  <span
                    className={"photo"}
                    style={{ "--a": "#5a4a8a", "--b": "#1a142e" }}
                  >
                    <img src={"assets/img/g12.jpg"} alt={""} />
                    <span className={"photo-note"}>{"Photo slot: g12"}</span>
                  </span>
                  <span className={"g-cap"}>
                    <small>{"Community"}</small>
                    <b>{"[Trainee name], [Event]"}</b>
                  </span>
                </button>
                {"\n  "}
              </div>
            </div>
          </section>
          {"\n  "}
          <section className={"sec g-cta"} aria-label={"Join"}>
            <div className={"wrap"}>
              <h2 className={"h2"}>{"Be in the next one."}</h2>
              <button
                className={"btn btn-dark"}
                type={"button"}
                data-join={true}
              >
                {"Join the club "}
                <span className={"dot"}>
                  <svg className={"ic"} aria-hidden={"true"}>
                    <use href={"#i-arrow-right"}></use>
                  </svg>
                </span>
              </button>
            </div>
          </section>
          {"\n"}
        </div>
        {"\n\n"}
        {"\n"}
        <div id={"view-athlete"} hidden={true}>
          {"\n  "}
          <section className={"g-hero"} aria-label={"Athlete details"}>
            {"\n    "}
            <div className={"wrap"}>
              {"\n      "}
              <span className={"tag"}>{"Athlete agreement"}</span>
              {"\n      "}
              <h1 className={"h1"}>{"Your athlete details."}</h1>
              {"\n      "}
              <p>
                {
                  "Fill in the form below. When you submit, the signed-ready agreement is saved as a PDF for you and the coach."
                }
              </p>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n  "}
          <section
            className={"a-sec"}
            aria-label={"Athlete training agreement"}
          >
            {"\n    "}
            <div className={"wrap a-grid"}>
              {"\n      "}
              <form className={"aform"} id={"aForm"} noValidate={true}>
                {"\n        "}
                <div className={"acard acard-top"}>
                  {"\n          "}
                  <div className={"fld"}>
                    <label htmlFor={"aNo"}>{"Agreement no."}</label>
                    <input
                      id={"aNo"}
                      name={"aNo"}
                      type={"text"}
                      readOnly={true}
                    />
                  </div>
                  {"\n          "}
                  <div className={"fld"}>
                    <label htmlFor={"aDate"}>{"Date of agreement"}</label>
                    <input id={"aDate"} name={"aDate"} type={"date"} />
                    <p className={"err"} id={"aDateErr"} role={"alert"}></p>
                  </div>
                  {"\n        "}
                </div>
                {"\n\n        "}
                <section className={"acard"}>
                  {"\n      "}
                  <div className={"acard-h"}>
                    <span className={"anum"}>{"01"}</span>
                    <h2>{"Parties and contact details"}</h2>
                  </div>
                  {"\n      \n      "}
                  <div className={"coachbox"}>
                    <span className={"tag"}>{"The coach"}</span>
                    {"\n        "}
                    <dl>
                      <div>
                        <dt>{"Coach name"}</dt>
                        <dd>{"Pradeep Senthil Kumar"}</dd>
                      </div>
                      <div>
                        <dt>{"Program"}</dt>
                        <dd>{"OTTAM"}</dd>
                      </div>
                      <div>
                        <dt>{"Contact no."}</dt>
                        <dd>{"+91 84890 06762"}</dd>
                      </div>
                      <div>
                        <dt>{"Email"}</dt>
                        <dd>{"teampradeepsk@gmail.com"}</dd>
                      </div>
                      <div>
                        <dt>{"Address"}</dt>
                        <dd>{"Coimbatore, India"}</dd>
                      </div>
                    </dl>
                  </div>
                  {"\n      "}
                  <h3 className={"sub-h"}>{"The athlete"}</h3>
                  {"\n      "}
                  <div className={"grid2"}>
                    <div className={"fld "}>
                      <label htmlFor={"aName"}>{"Full name"}</label>
                      <input
                        id={"aName"}
                        name={"aName"}
                        type={"text"}
                        autoComplete={"name"}
                      />
                      <p className={"err"} id={"aNameErr"} role={"alert"}></p>
                    </div>
                    <div className={"fld "}>
                      <label htmlFor={"aDob"}>{"Date of birth"}</label>
                      <input
                        id={"aDob"}
                        name={"aDob"}
                        type={"date"}
                        autoComplete={"bday"}
                      />
                      <p className={"err"} id={"aDobErr"} role={"alert"}></p>
                    </div>
                    <div className={"fld "}>
                      <label htmlFor={"aPhone"}>{"Contact no."}</label>
                      <input
                        id={"aPhone"}
                        name={"aPhone"}
                        type={"tel"}
                        autoComplete={"tel"}
                      />
                      <p className={"err"} id={"aPhoneErr"} role={"alert"}></p>
                    </div>
                    <div className={"fld "}>
                      <label htmlFor={"aEmail"}>{"Email"}</label>
                      <input
                        id={"aEmail"}
                        name={"aEmail"}
                        type={"email"}
                        autoComplete={"email"}
                      />
                      <p className={"err"} id={"aEmailErr"} role={"alert"}></p>
                    </div>
                    <div className={"fld "}>
                      <label htmlFor={"aSport"}>{"Sport / event"}</label>
                      <input id={"aSport"} name={"aSport"} type={"text"} />
                      <p className={"err"} id={"aSportErr"} role={"alert"}></p>
                    </div>
                  </div>
                  {"\n      "}
                  <div className={"fld "}>
                    <label htmlFor={"aAddr"}>{"Address"}</label>
                    <input
                      id={"aAddr"}
                      name={"aAddr"}
                      type={"text"}
                      autoComplete={"street-address"}
                    />
                    <p className={"err"} id={"aAddrErr"} role={"alert"}></p>
                  </div>
                  {"\n      "}
                  <h3 className={"sub-h"}>{"Emergency contact"}</h3>
                  {"\n      "}
                  <div className={"grid2"}>
                    <div className={"fld "}>
                      <label htmlFor={"eName2"}>{"Name"}</label>
                      <input id={"eName2"} name={"eName2"} type={"text"} />
                      <p className={"err"} id={"eName2Err"} role={"alert"}></p>
                    </div>
                    <div className={"fld "}>
                      <label htmlFor={"eRel"}>{"Relationship"}</label>
                      <input id={"eRel"} name={"eRel"} type={"text"} />
                      <p className={"err"} id={"eRelErr"} role={"alert"}></p>
                    </div>
                    <div className={"fld "}>
                      <label htmlFor={"ePhone2"}>{"Contact no."}</label>
                      <input id={"ePhone2"} name={"ePhone2"} type={"tel"} />
                      <p className={"err"} id={"ePhone2Err"} role={"alert"}></p>
                    </div>
                    <div className={"fld "}>
                      <label htmlFor={"eAlt"}>{"Alternate no."}</label>
                      <input id={"eAlt"} name={"eAlt"} type={"tel"} />
                      <p className={"err"} id={"eAltErr"} role={"alert"}></p>
                    </div>
                  </div>
                  {"\n      "}
                  <div id={"guardianBox"} hidden={true}>
                    {"\n        "}
                    <h3 className={"sub-h"}>
                      {"Parent or guardian "}
                      <small>{"required as the athlete is under 18"}</small>
                    </h3>
                    {"\n        "}
                    <div className={"grid2"}>
                      <div className={"fld "}>
                        <label htmlFor={"gName"}>{"Name"}</label>
                        <input id={"gName"} name={"gName"} type={"text"} />
                        <p className={"err"} id={"gNameErr"} role={"alert"}></p>
                      </div>
                      <div className={"fld "}>
                        <label htmlFor={"gRel"}>{"Relationship"}</label>
                        <input id={"gRel"} name={"gRel"} type={"text"} />
                        <p className={"err"} id={"gRelErr"} role={"alert"}></p>
                      </div>
                      <div className={"fld "}>
                        <label htmlFor={"gPhone"}>{"Contact no."}</label>
                        <input id={"gPhone"} name={"gPhone"} type={"tel"} />
                        <p
                          className={"err"}
                          id={"gPhoneErr"}
                          role={"alert"}
                        ></p>
                      </div>
                      <div className={"fld "}>
                        <label htmlFor={"gEmail"}>{"Email"}</label>
                        <input id={"gEmail"} name={"gEmail"} type={"email"} />
                        <p
                          className={"err"}
                          id={"gEmailErr"}
                          role={"alert"}
                        ></p>
                      </div>
                    </div>
                    {"\n        "}
                    <p className={"note"}>
                      {
                        "For an athlete under 18, the parent or legal guardian is the contracting party responsible for consent and payments. The minor signs only to acknowledge participation."
                      }
                    </p>
                    {"\n      "}
                  </div>
                  {"\n        \n    "}
                </section>
                {"\n    \n\n        "}
                <section className={"acard"}>
                  {"\n      "}
                  <div className={"acard-h"}>
                    <span className={"anum"}>{"02"}</span>
                    <h2>{"Contract period and commitment"}</h2>
                  </div>
                  {"\n      \n      "}
                  <div className={"grid2"}>
                    <div className={"fld "}>
                      <label htmlFor={"aStart"}>{"Start date"}</label>
                      <input id={"aStart"} name={"aStart"} type={"date"} />
                      <p className={"err"} id={"aStartErr"} role={"alert"}></p>
                    </div>
                    <div className={"fld"}>
                      <label htmlFor={"aEnd"}>{"End date (12 months)"}</label>
                      <input
                        id={"aEnd"}
                        name={"aEnd"}
                        type={"date"}
                        readOnly={true}
                      />
                    </div>
                  </div>
                  {"\n      "}
                  <p className={"note"}>
                    {
                      "The dates must cover one full year. Performance improvements, selection, medals and earnings are not guaranteed. Extension is by mutual consent through a new written agreement and is never automatic."
                    }
                  </p>
                  {"\n        \n    "}
                </section>
                {"\n    \n\n        "}
                <section className={"acard"}>
                  {"\n      "}
                  <div className={"acard-h"}>
                    <span className={"anum"}>{"03"}</span>
                    <h2>{"Services and monthly fees"}</h2>
                  </div>
                  {"\n      \n      "}
                  <p className={"note"}>
                    {
                      "Select the services you want. The monthly fee is the total of the selected services."
                    }
                  </p>
                  {"\n      "}
                  <div className={"svc-list"} id={"svcList"}>
                    {"\n        "}
                    <div
                      className={"svc-row"}
                      data-svc={"online"}
                      data-fee={"3899"}
                    >
                      {"\n          "}
                      <label className={"opt"}>
                        <input
                          type={"checkbox"}
                          name={"svc"}
                          defaultValue={"online"}
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span className={"svc-t"}>
                          <b>{"Online Training"}</b>
                          <small>
                            {
                              "Weight training, personalised training built around the athlete's individual body conditioning, and recovery suggestions."
                            }
                          </small>
                        </span>
                      </label>
                      {"\n          "}
                      <span className={"svc-fee"}>{"₹3,899"}</span>
                      {"\n          "}
                      <div className={"svc-freq"}>
                        <label className={"vh"} htmlFor={"fr-online"}>
                          {"Frequency for Online Training"}
                        </label>
                        <select id={"fr-online"} name={"freq-online"}>
                          <option>{"Monthly"}</option>
                          <option>{"Weekly"}</option>
                          <option>{"One-time"}</option>
                        </select>
                      </div>
                      {"\n        "}
                    </div>
                    {"\n        "}
                    <div
                      className={"svc-row"}
                      data-svc={"fascia"}
                      data-fee={"999"}
                    >
                      {"\n          "}
                      <label className={"opt"}>
                        <input
                          type={"checkbox"}
                          name={"svc"}
                          defaultValue={"fascia"}
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span className={"svc-t"}>
                          <b>{"Fascia Training"}</b>
                        </span>
                      </label>
                      {"\n          "}
                      <span className={"svc-fee"}>{"₹999"}</span>
                      {"\n          "}
                      <div className={"svc-freq"}>
                        <label className={"vh"} htmlFor={"fr-fascia"}>
                          {"Frequency for Fascia Training"}
                        </label>
                        <select id={"fr-fascia"} name={"freq-fascia"}>
                          <option>{"Monthly"}</option>
                          <option>{"Weekly"}</option>
                          <option>{"One-time"}</option>
                        </select>
                      </div>
                      {"\n        "}
                    </div>
                    {"\n        "}
                    <div
                      className={"svc-row"}
                      data-svc={"nutrition"}
                      data-fee={"1999"}
                    >
                      {"\n          "}
                      <label className={"opt"}>
                        <input
                          type={"checkbox"}
                          name={"svc"}
                          defaultValue={"nutrition"}
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span className={"svc-t"}>
                          <b>{"Nutrition"}</b>
                        </span>
                      </label>
                      {"\n          "}
                      <span className={"svc-fee"}>{"₹1,999"}</span>
                      {"\n          "}
                      <div className={"svc-freq"}>
                        <label className={"vh"} htmlFor={"fr-nutrition"}>
                          {"Frequency for Nutrition"}
                        </label>
                        <select id={"fr-nutrition"} name={"freq-nutrition"}>
                          <option>{"Monthly"}</option>
                          <option>{"Weekly"}</option>
                          <option>{"One-time"}</option>
                        </select>
                      </div>
                      {"\n        "}
                    </div>
                    {"\n        "}
                    <div
                      className={"svc-row"}
                      data-svc={"psych"}
                      data-fee={"999"}
                    >
                      {"\n          "}
                      <label className={"opt"}>
                        <input
                          type={"checkbox"}
                          name={"svc"}
                          defaultValue={"psych"}
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span className={"svc-t"}>
                          <b>{"Sports Psychology"}</b>
                        </span>
                      </label>
                      {"\n          "}
                      <span className={"svc-fee"}>{"₹999"}</span>
                      {"\n          "}
                      <div className={"svc-freq"}>
                        <label className={"vh"} htmlFor={"fr-psych"}>
                          {"Frequency for Sports Psychology"}
                        </label>
                        <select id={"fr-psych"} name={"freq-psych"}>
                          <option>{"Monthly"}</option>
                          <option>{"Weekly"}</option>
                          <option>{"One-time"}</option>
                        </select>
                      </div>
                      {"\n        "}
                    </div>
                    {"\n        "}
                    <div
                      className={"svc-row"}
                      data-svc={"consult"}
                      data-fee={"599"}
                    >
                      {"\n          "}
                      <label className={"opt"}>
                        <input
                          type={"checkbox"}
                          name={"svc"}
                          defaultValue={"consult"}
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span className={"svc-t"}>
                          <b>{"Consultation Only"}</b>
                          <small>
                            {
                              "One consultation covering all of the above areas, without an ongoing program."
                            }
                          </small>
                        </span>
                      </label>
                      {"\n          "}
                      <span className={"svc-fee"}>{"₹599"}</span>
                      {"\n          "}
                      <div className={"svc-freq"}>
                        <label className={"vh"} htmlFor={"fr-consult"}>
                          {"Frequency for Consultation Only"}
                        </label>
                        <select id={"fr-consult"} name={"freq-consult"}>
                          <option>{"Monthly"}</option>
                          <option>{"Weekly"}</option>
                          <option>{"One-time"}</option>
                        </select>
                      </div>
                      {"\n        "}
                    </div>
                    {"\n        \n      "}
                  </div>
                  {"\n      "}
                  <p className={"err"} id={"svcErr"} role={"alert"}></p>
                  {"\n      "}
                  <div className={"grid3"}>
                    {"\n        "}
                    <div className={"fld"}>
                      <label htmlFor={"aDue"}>{"Due day each month"}</label>
                      <select id={"aDue"} name={"aDue"}>
                        <option>{"1"}</option>
                        <option>{"2"}</option>
                        <option>{"3"}</option>
                        <option>{"4"}</option>
                        <option>{"5"}</option>
                        <option>{"6"}</option>
                        <option>{"7"}</option>
                        <option>{"8"}</option>
                        <option>{"9"}</option>
                        <option>{"10"}</option>
                        <option>{"11"}</option>
                        <option>{"12"}</option>
                        <option>{"13"}</option>
                        <option>{"14"}</option>
                        <option>{"15"}</option>
                        <option>{"16"}</option>
                        <option>{"17"}</option>
                        <option>{"18"}</option>
                        <option>{"19"}</option>
                        <option>{"20"}</option>
                        <option>{"21"}</option>
                        <option>{"22"}</option>
                        <option>{"23"}</option>
                        <option>{"24"}</option>
                        <option>{"25"}</option>
                        <option>{"26"}</option>
                        <option>{"27"}</option>
                        <option>{"28"}</option>
                      </select>
                    </div>
                    {"\n        "}
                    <div className={"fld"}>
                      <label htmlFor={"aPay"}>{"Payment method"}</label>
                      <select id={"aPay"} name={"aPay"}>
                        <option>{"UPI"}</option>
                        <option>{"Bank transfer"}</option>
                        <option>{"Cash"}</option>
                      </select>
                    </div>
                    {"\n        "}
                    <div className={"fld "}>
                      <label htmlFor={"aPayDet"}>{"UPI / bank details"}</label>
                      <input id={"aPayDet"} name={"aPayDet"} type={"text"} />
                      <p className={"err"} id={"aPayDetErr"} role={"alert"}></p>
                    </div>
                    {"\n      "}
                  </div>
                  {"\n      "}
                  <p className={"note"}>
                    {
                      "First monthly fee is due on the start date. If a fee is more than 15 days overdue, the coach may pause sessions after written notice. No late fee or interest. Competition entry, travel, accommodation, gym access, equipment and medical costs are separate unless included in writing."
                    }
                  </p>
                  {"\n        \n    "}
                </section>
                {"\n    \n\n        "}
                <section className={"acard"}>
                  {"\n      "}
                  <div className={"acard-h"}>
                    <span className={"anum"}>{"04"}</span>
                    <h2>{"No share of sports earnings"}</h2>
                  </div>
                  {"\n      "}
                  <div className={"promise"}>
                    <span className={"tag"}>{"Zero-commission promise"}</span>
                    <p>
                      {
                        "The coach will not take, demand or claim any percentage, commission or share of your prize money, cash awards, bonuses, scholarships, stipends, sponsorships, endorsements or any other earnings through sport, during or after this agreement. All such earnings belong to you."
                      }
                    </p>
                  </div>
                  {"\n    "}
                </section>
                {"\n    \n\n        "}
                <section className={"acard"}>
                  {"\n      "}
                  <div className={"acard-h"}>
                    <span className={"anum"}>{"05"}</span>
                    <h2>{"Training program"}</h2>
                  </div>
                  {"\n      \n      "}
                  <fieldset className={"fs"}>
                    <legend>{"Training mode"}</legend>
                    <div className={"opts"}>
                      <label className={"opt"}>
                        <input
                          type={"radio"}
                          name={"mode"}
                          defaultValue={"In person"}
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span>{"In person"}</span>
                      </label>
                      <label className={"opt"}>
                        <input
                          type={"radio"}
                          name={"mode"}
                          defaultValue={"Online"}
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span>{"Online"}</span>
                      </label>
                      <label className={"opt"}>
                        <input
                          type={"radio"}
                          name={"mode"}
                          defaultValue={"Hybrid"}
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span>{"Hybrid"}</span>
                      </label>
                    </div>
                    <p className={"err"} id={"modeErr"} role={"alert"}></p>
                  </fieldset>
                  {"\n      "}
                  <div className={"grid2"}>
                    <div className={"fld "}>
                      <label htmlFor={"aLoc"}>{"Training location"}</label>
                      <input id={"aLoc"} name={"aLoc"} type={"text"} />
                      <p className={"err"} id={"aLocErr"} role={"alert"}></p>
                    </div>
                    <div className={"fld"}>
                      <label htmlFor={"aRev"}>{"Progress reviews"}</label>
                      <select id={"aRev"} name={"aRev"}>
                        <option>{"Monthly"}</option>
                        <option>{"Every 2 months"}</option>
                        <option>{"Quarterly"}</option>
                      </select>
                    </div>
                  </div>
                  {"\n      "}
                  <fieldset className={"fs"}>
                    <legend>{"Competition planning"}</legend>
                    <div className={"opts"}>
                      <label className={"opt"}>
                        <input
                          type={"radio"}
                          name={"comp"}
                          defaultValue={
                            "The Athlete provides the competition schedule."
                          }
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span>
                          {"The athlete provides the competition schedule."}
                        </span>
                      </label>
                      <label className={"opt"}>
                        <input
                          type={"radio"}
                          name={"comp"}
                          defaultValue={
                            "The Coach prepares the schedule in consultation with the Athlete."
                          }
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span>
                          {
                            "The coach prepares the schedule in consultation with the athlete."
                          }
                        </span>
                      </label>
                      <label className={"opt"}>
                        <input
                          type={"radio"}
                          name={"comp"}
                          defaultValue={
                            "The Athlete and Coach prepare it together."
                          }
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span>
                          {"The athlete and coach prepare it together."}
                        </span>
                      </label>
                    </div>
                    <p className={"err"} id={"compErr"} role={"alert"}></p>
                  </fieldset>
                  {"\n      "}
                  <p className={"note"}>
                    {
                      "Planning does not guarantee entry, qualification or selection. Fascia training, nutrition guidance and sports psychology support are coaching services and do not replace medical, dietetic or mental health treatment."
                    }
                  </p>
                  {"\n        \n    "}
                </section>
                {"\n    \n\n        "}
                <section className={"acard"}>
                  {"\n      "}
                  <div className={"acard-h"}>
                    <span className={"anum"}>{"07"}</span>
                    <h2>{"Health and safety"}</h2>
                  </div>
                  {"\n      \n      "}
                  <p className={"note"}>
                    {
                      "Tell the coach in writing about any medical condition, past or current injury, allergy or medication that may affect training, and update the coach if anything changes. The coach may ask for a medical fitness certificate."
                    }
                  </p>
                  {"\n      "}
                  <div className={"fld"}>
                    <label htmlFor={"aCond"}>
                      {"Known conditions / injuries"}
                    </label>
                    <textarea
                      id={"aCond"}
                      name={"aCond"}
                      rows={"3"}
                      placeholder={"Write None if not applicable"}
                    ></textarea>
                  </div>
                  {"\n      "}
                  <div className={"fld"}>
                    <label htmlFor={"aMeds"}>{"Medications / allergies"}</label>
                    <textarea
                      id={"aMeds"}
                      name={"aMeds"}
                      rows={"3"}
                      placeholder={"Write None if not applicable"}
                    ></textarea>
                  </div>
                  {"\n        \n    "}
                </section>
                {"\n    \n\n        "}
                <section className={"acard"}>
                  {"\n      "}
                  <div className={"acard-h"}>
                    <span className={"anum"}>{"09"}</span>
                    <h2>{"Media consent and privacy"}</h2>
                  </div>
                  {"\n      \n      "}
                  <p className={"note"}>
                    {
                      "Personal and health information is kept confidential and used only for coaching, safety and payment purposes. For a minor, the parent or guardian decides."
                    }
                  </p>
                  {"\n      "}
                  <fieldset className={"fs"}>
                    <legend>{"Photos and videos"}</legend>
                    <div className={"opts"}>
                      <label className={"opt"}>
                        <input
                          type={"radio"}
                          name={"media"}
                          defaultValue={
                            "I agree that photos and videos of my training and results may be shared on OTTAM's social media and promotional material."
                          }
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span>
                          {
                            "I agree that photos and videos of my training and results may be shared on OTTAM's social media and promotional material."
                          }
                        </span>
                      </label>
                      <label className={"opt"}>
                        <input
                          type={"radio"}
                          name={"media"}
                          defaultValue={
                            "I agree to sharing only with my approval of each post."
                          }
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span>
                          {
                            "I agree to sharing only with my approval of each post."
                          }
                        </span>
                      </label>
                      <label className={"opt"}>
                        <input
                          type={"radio"}
                          name={"media"}
                          defaultValue={
                            "I do not agree to my photos or videos being shared."
                          }
                        />
                        <span className={"box"}>
                          <svg className={"ic"} aria-hidden={"true"}>
                            <use href={"#i-check"}></use>
                          </svg>
                        </span>
                        <span>
                          {
                            "I do not agree to my photos or videos being shared."
                          }
                        </span>
                      </label>
                    </div>
                    <p className={"err"} id={"mediaErr"} role={"alert"}></p>
                  </fieldset>
                  {"\n        \n    "}
                </section>
                {"\n    \n\n        "}
                <section className={"acard"}>
                  {"\n      "}
                  <div className={"acard-h"}>
                    <span className={"anum"}>{"11"}</span>
                    <h2>{"General terms"}</h2>
                  </div>
                  {"\n      \n      "}
                  <div className={"grid2"}>
                    <div className={"fld "}>
                      <label htmlFor={"aJur"}>{"Jurisdiction (city)"}</label>
                      <input
                        id={"aJur"}
                        name={"aJur"}
                        type={"text"}
                        defaultValue={"Coimbatore"}
                      />
                      <p className={"err"} id={"aJurErr"} role={"alert"}></p>
                    </div>
                    <div className={"fld"}>
                      <label htmlFor={"aCop"}>{"Copies"}</label>
                      <input
                        id={"aCop"}
                        type={"text"}
                        defaultValue={"Two originals"}
                        readOnly={true}
                      />
                    </div>
                  </div>
                  {"\n      "}
                  <p className={"note"}>
                    {
                      "Indian law applies. Changes must be agreed in writing by both parties. Each party receives a signed copy."
                    }
                  </p>
                  {"\n        \n    "}
                </section>
                {"\n    \n\n        "}
                <section className={"acard"}>
                  {"\n      "}
                  <div className={"acard-h"}>
                    <span className={"anum"}>{"12"}</span>
                    <h2>{"Declarations and signatures"}</h2>
                  </div>
                  {"\n      \n      "}
                  <label className={"opt decl"}>
                    <input type={"checkbox"} id={"aDecl"} name={"aDecl"} />
                    <span className={"box"}>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-check"}></use>
                      </svg>
                    </span>
                    <span>
                      {
                        "I have read and understood this agreement, including the one-year term, monthly fee, services, health disclosure, media consent and the INR 999 early exit fee, and I agree voluntarily. For a minor, the parent or guardian signs as the contracting party."
                      }
                    </span>
                  </label>
                  {"\n      "}
                  <p className={"err"} id={"aDeclErr"} role={"alert"}></p>
                  {"\n      "}
                  <details className={"terms"}>
                    <summary>
                      {"Read the full terms (clauses 6, 8, 10)"}
                    </summary>
                    {"\n        "}
                    <p>
                      <b>{"Sessions."}</b>
                      {
                        " At least 24 hours' notice to cancel or move a session; sessions missed without notice may not be rescheduled. If the coach cancels, the session is rescheduled or adjusted in the monthly plan."
                      }
                    </p>
                    {"\n        "}
                    <p>
                      <b>{"Clean sport."}</b>
                      {
                        " Both parties commit to clean sport and the anti-doping rules of NADA India, World Athletics and any other governing body that applies. The coach will never supply, recommend or encourage any prohibited substance or method."
                      }
                    </p>
                    {"\n        "}
                    <p>
                      <b>{"Early exit."}</b>
                      {
                        " If the athlete leaves before completing one year, a one-time exit fee of INR 999 is payable within 7 days of the exit date. No exit fee applies where the coach ends the program, the coach materially fails to provide the agreed services, the parties agree to waive it, or the athlete must stop for a documented medical reason. Unused prepaid fees are refunded proportionately within 14 days."
                      }
                    </p>
                    {"\n      "}
                  </details>
                  {"\n      "}
                  <div className={"grid2 sign"}>
                    {"\n        "}
                    <div className={"fld"}>
                      <label>{"Coach signature"}</label>
                      <div className={"sigfix"}>{"Pradeep Senthil Kumar"}</div>
                    </div>
                    {"\n        "}
                    <div className={"fld"}>
                      <label>{"Initials (athlete / guardian)"}</label>
                      <input
                        id={"aInit"}
                        name={"aInit"}
                        type={"text"}
                        maxLength={"5"}
                        autoComplete={"off"}
                      />
                      <p className={"err"} id={"aInitErr"} role={"alert"}></p>
                    </div>
                    {"\n        "}
                    <div className={"fld "}>
                      <label htmlFor={"aSign"}>
                        {"Athlete signature (type your full name)"}
                      </label>
                      <input id={"aSign"} name={"aSign"} type={"text"} />
                      <p className={"err"} id={"aSignErr"} role={"alert"}></p>
                    </div>
                    {"\n        "}
                    <div className={"fld"}>
                      <label htmlFor={"aSignDate"}>{"Date"}</label>
                      <input
                        id={"aSignDate"}
                        name={"aSignDate"}
                        type={"date"}
                      />
                      <p
                        className={"err"}
                        id={"aSignDateErr"}
                        role={"alert"}
                      ></p>
                    </div>
                    {"\n        "}
                    <div id={"gSignBox"} className={"gsign"} hidden={true}>
                      <div className={"fld "}>
                        <label htmlFor={"gSign"}>
                          {"Parent / guardian signature (type full name)"}
                        </label>
                        <input id={"gSign"} name={"gSign"} type={"text"} />
                        <p className={"err"} id={"gSignErr"} role={"alert"}></p>
                      </div>
                    </div>
                    {"\n        "}
                    <div className={"fld "}>
                      <label htmlFor={"aPlace"}>
                        {"Place of signing (city)"}
                      </label>
                      <input id={"aPlace"} name={"aPlace"} type={"text"} />
                      <p className={"err"} id={"aPlaceErr"} role={"alert"}></p>
                    </div>
                    {"\n      "}
                  </div>
                  {"\n        \n    "}
                </section>
                {"\n    \n\n        "}
                <div className={"a-submit"}>
                  {"\n          "}
                  <button
                    className={"btn btn-lime"}
                    type={"submit"}
                    id={"aSubmit"}
                  >
                    {"Submit and save PDF "}
                    <span className={"dot"}>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-arrow-right"}></use>
                      </svg>
                    </span>
                  </button>
                  {"\n          "}
                  <p className={"note"} id={"aSubNote"}>
                    {
                      "Your details stay in this browser and go into the PDF only."
                    }
                  </p>
                  {"\n        "}
                </div>
                {"\n      "}
              </form>
              {"\n\n      "}
              <aside className={"asum"} aria-label={"Summary"}>
                {"\n        "}
                <div className={"asum-in"}>
                  {"\n          "}
                  <span className={"tag tag-d"}>{"Monthly total"}</span>
                  {"\n          "}
                  <div
                    className={"asum-total"}
                    id={"sumTotal"}
                    aria-live={"polite"}
                  >
                    {"₹0"}
                  </div>
                  {"\n          "}
                  <ul className={"asum-list"} id={"sumList"}>
                    <li className={"muted"}>{"No services selected yet"}</li>
                  </ul>
                  {"\n          "}
                  <div className={"asum-meta"}>
                    <div>
                      <small>{"Term"}</small>
                      <b>{"12 months"}</b>
                    </div>
                    <div>
                      <small>{"Your earnings kept"}</small>
                      <b>{"100%"}</b>
                    </div>
                    <div>
                      <small>{"Early exit fee"}</small>
                      <b>{"₹999"}</b>
                    </div>
                  </div>
                  {"\n        "}
                </div>
                {"\n      "}
              </aside>
              {"\n\n      "}
              <div
                className={"adone"}
                id={"aDone"}
                hidden={true}
                role={"status"}
              >
                {"\n        "}
                <span className={"tick"}>
                  <svg className={"ic"} aria-hidden={"true"}>
                    <use href={"#i-check"}></use>
                  </svg>
                </span>
                {"\n        "}
                <h2 className={"h2"} id={"aDoneT"} style={{ fontSize: "44px" }}>
                  {"Agreement ready."}
                </h2>
                {"\n        "}
                <p className={"sub"} id={"aDoneP"}>
                  {"Your PDF has been prepared."}
                </p>
                {"\n        "}
                <div className={"adone-b"}>
                  {"\n          "}
                  <button
                    className={"btn btn-lime"}
                    type={"button"}
                    id={"aAgain"}
                  >
                    {"Save the PDF again "}
                    <span className={"dot"}>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-arrow-right"}></use>
                      </svg>
                    </span>
                  </button>
                  {"\n          "}
                  <a className={"btn btn-white"} href={"#top"}>
                    {"Back to home "}
                    <span className={"dot"}>
                      <svg className={"ic"} aria-hidden={"true"}>
                        <use href={"#i-arrow-right"}></use>
                      </svg>
                    </span>
                  </a>
                  {"\n        "}
                </div>
                {"\n      "}
              </div>
              {"\n    "}
            </div>
            {"\n  "}
          </section>
          {"\n"}
        </div>
        {"\n"}
      </main>
      {"\n\n"}
      <footer className={"footer"}>
        {"\n  "}
        <div className={"wrap"}>
          {"\n    "}
          <div className={"foot-top"}>
            {"\n      "}
            <p>
              {
                "Train like you mean it: friendly coaching, skill-building sessions and a community that feels like home."
              }
            </p>
            {"\n      "}
            <div className={"foot-cols"}>
              {"\n        "}
              <div>
                <a href={"#top"}>{"Home"}</a>
                <a href={"#about"}>{"About"}</a>
                <a href={"#programs"}>{"Programs"}</a>
                <a href={"#membership"}>{"Membership"}</a>
                <a href={"#gallery"}>{"Gallery"}</a>
              </div>
              {"\n        "}
              <div>
                <a href={"#top"}>{"[Instagram]"}</a>
                <a href={"#top"}>{"[Strava club]"}</a>
                <a href={"#top"}>{"[YouTube]"}</a>
                <a href={"#top"}>{"[WhatsApp]"}</a>
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </div>
          {"\n    "}
          <img
            className={"foot-logo"}
            src={"assets/logo-full-primary.svg"}
            alt={"Ottam"}
            width={"577"}
            height={"158"}
          />
          {"\n    "}
          <p className={"copy"}>
            {
              "© 2026 Ottam Training Academy. All rights reserved. [YOUR CONTACT EMAIL]   [YOUR PHONE NUMBER]"
            }
          </p>
          {"\n  "}
        </div>
        {"\n"}
      </footer>
      {"\n\n"}
      {"\n"}
      <dialog id={"join-dlg"} aria-labelledby={"jTitle"}>
        {"\n  "}
        <div className={"modal"}>
          {"\n    "}
          <button
            className={"round x"}
            type={"button"}
            data-close={true}
            aria-label={"Close"}
          >
            <svg className={"ic"} aria-hidden={"true"}>
              <use href={"#i-x"}></use>
            </svg>
          </button>
          {"\n    "}
          <div id={"jForm"}>
            {"\n      "}
            <span className={"tag"}>{"Join the club"}</span>
            {"\n      "}
            <h2 className={"h2"} id={"jTitle"} style={{ fontSize: "36px" }}>
              {"Start your first session"}
            </h2>
            {"\n      "}
            <p className={"sub"}>
              {
                "A coach will call you to confirm your level and your first session."
              }
            </p>
            {"\n      "}
            <form className={"form"} id={"eForm"} noValidate={true}>
              {"\n        "}
              <div>
                <label htmlFor={"eName"}>{"Name"}</label>
                <input
                  id={"eName"}
                  name={"name"}
                  type={"text"}
                  autoComplete={"name"}
                />
                <p className={"err"} id={"eNameErr"} role={"alert"}></p>
              </div>
              {"\n        "}
              <div>
                <label htmlFor={"eEmail"}>{"Email"}</label>
                <input
                  id={"eEmail"}
                  name={"email"}
                  type={"email"}
                  autoComplete={"email"}
                />
                <p className={"err"} id={"eEmailErr"} role={"alert"}></p>
              </div>
              {"\n        "}
              <div className={"row2"}>
                {"\n          "}
                <div>
                  <label htmlFor={"ePlan"}>{"Program"}</label>
                  <select id={"ePlan"} name={"plan"}>
                    <option value={"foundation"}>{"Foundation"}</option>
                    <option value={"performance"}>{"Performance"}</option>
                    <option value={"endurance"}>{"Endurance"}</option>
                  </select>
                </div>
                {"\n          "}
                <div>
                  <label htmlFor={"eBatch"}>{"Preferred batch"}</label>
                  <select id={"eBatch"} name={"batch"}>
                    <option>{"Morning"}</option>
                    <option>{"Evening"}</option>
                    <option>{"Weekend"}</option>
                  </select>
                </div>
                {"\n        "}
              </div>
              {"\n        "}
              <button
                className={"btn btn-lime"}
                type={"submit"}
                style={{ alignSelf: "flex-start" }}
              >
                {"Send enquiry "}
                <span className={"dot"}>
                  <svg className={"ic"} aria-hidden={"true"}>
                    <use href={"#i-send"}></use>
                  </svg>
                </span>
              </button>
              {"\n      "}
            </form>
            {"\n    "}
          </div>
          {"\n    "}
          <div className={"ok"} id={"jOk"} hidden={true} role={"status"}>
            {"\n      "}
            <span className={"tick"}>
              <svg className={"ic"} aria-hidden={"true"}>
                <use href={"#i-check"}></use>
              </svg>
            </span>
            {"\n      "}
            <h2 className={"h2"} id={"okTitle"} style={{ fontSize: "34px" }}>
              {"Thanks."}
            </h2>
            {"\n      "}
            <p className={"sub"} id={"okText"}>
              {"We have your enquiry."}
            </p>
            {"\n      "}
            <button
              className={"btn btn-dark"}
              type={"button"}
              data-close={true}
            >
              {"Close "}
              <span className={"dot"}>
                <svg className={"ic"} aria-hidden={"true"}>
                  <use href={"#i-x"}></use>
                </svg>
              </span>
            </button>
            {"\n    "}
          </div>
          {"\n  "}
        </div>
        {"\n"}
      </dialog>
      {"\n\n"}
      {"\n"}
      <dialog id={"lightbox"} aria-label={"Photo viewer"}>
        {"\n  "}
        <div className={"lb"}>
          {"\n    "}
          <button
            className={"round lb-close"}
            type={"button"}
            data-close={true}
            aria-label={"Close viewer"}
          >
            <svg className={"ic"} aria-hidden={"true"}>
              <use href={"#i-x"}></use>
            </svg>
          </button>
          {"\n    "}
          <div className={"lb-stage"} id={"lbStage"}></div>
          {"\n    "}
          <div className={"lb-bar"}>
            {"\n      "}
            <div>
              <small id={"lbCat"}></small>
              <b id={"lbTitle"}></b>
            </div>
            {"\n      "}
            <div className={"lb-nav"}>
              {"\n        "}
              <button
                className={"round"}
                type={"button"}
                id={"lbPrev"}
                aria-label={"Previous photo"}
              >
                <svg className={"ic"} aria-hidden={"true"}>
                  <use href={"#i-chevron-left"}></use>
                </svg>
              </button>
              {"\n        "}
              <span className={"lb-count"} id={"lbCount"}></span>
              {"\n        "}
              <button
                className={"round"}
                type={"button"}
                id={"lbNext"}
                aria-label={"Next photo"}
              >
                <svg className={"ic"} aria-hidden={"true"}>
                  <use href={"#i-chevron-right"}></use>
                </svg>
              </button>
              {"\n      "}
            </div>
            {"\n    "}
          </div>
          {"\n  "}
        </div>
        {"\n"}
      </dialog>
      {"\n\n\n\n\n\n"}
    </>
  );
}

let legacyScriptsPromise;

function loadLegacyScripts() {
  if (!legacyScriptsPromise) {
    const scripts = [
      "js/jspdf.umd.min.js",
      "js/app.js",
      "js/athlete.js",
      "js/motion.js",
    ];
    legacyScriptsPromise = scripts.reduce(
      (chain, path) =>
        chain.then(
          () =>
            new Promise((resolve, reject) => {
              const script = document.createElement("script");
              script.src = `${import.meta.env.BASE_URL}${path}`;
              script.onload = resolve;
              script.onerror = () =>
                reject(new Error(`Unable to load ${path}`));
              document.body.appendChild(script);
            }),
        ),
      Promise.resolve(),
    );
  }
  return legacyScriptsPromise;
}

export default function App() {
  useEffect(() => {
    loadLegacyScripts().catch((error) => {
      console.error("Failed to initialize site interactions:", error);
    });
  }, []);

  return <SiteMarkup />;
}
