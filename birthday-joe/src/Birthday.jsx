import React from "react";
import "./Birthday.css";

function Birthday() {
  return (
    <div className="birthday-container">
      <h1 className="birthday-title">
        Happy Birthday Daddyy!💖
      </h1>

      <img
        src="us.jpeg"
        alt="birthday"
        className="birthday-image"
      />

      {/* Wine Glass Message Box */}
      <div className="birthday-message">
        <p>Happy birthday daddyy ❤️ I actually dont know what to type here. You mean so much to me, more than you know. I love you so much and I miss you more than I show sometimes. I know I can be annoying and even mean at times, and I’m really sorry for that… it’s never because I don’t care, it’s actually because I care too much. Like you say I respect whats going on between us and I love that. All I want you to know is YOU matter me the most daddyyy.And I love you fuckinn muchh.As I told earlier I'll stay as long as you want me too daddyyy.I hope this year brings you success, happiness, and more beautiful songs to sing. I’ll always be here, loving you, missing you, and cheering for you. At the end of everything, no matter what happens, all that truly matters to me is you.Once again HAPPY BIRTHDAY DADDYYY! I love you and I miss you more. And I'm sorry too ammaa! HBD Joe 💖</p>
      </div>

      <div className="hearts"></div>
    </div>
  );
}

export default Birthday;