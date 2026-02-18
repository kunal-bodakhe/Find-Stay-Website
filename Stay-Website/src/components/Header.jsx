import React from "react";
import mainLogo from "../assets/main-logo.png";
export default function Header() {
  return (
    <>
      <header className="header">
        <div className="nameLogo">
          <img className="Main-logo" src={mainLogo} width={60} height={50} />
          <h1 className="logo">StaysWithUS</h1>
        </div>
        <nav>
          <a href="/">Home</a>
          <a href="/allstays">Stays</a>
          <a href="/Contact">Contact</a>
        </nav>
      </header>
    </>
  );
}
