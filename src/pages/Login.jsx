function Login() {
  return (
    <div className="login-page">
      <style>{`
       * {
          box-sizing: border-box;
          margin: 0;
        }

        body {
          margin: 0;
          background: #173632;
          color: #0a0a0a;
          font-family: Vazirmatn, Tahoma, sans-serif;
        }

        /* خنثی‌کردن محدودیت‌های پیش‌فرض Vite روی ریشه برنامه */
        html,
        body {
          width: 100%;
          min-width: 320px;
          min-height: 100%;
          margin: 0;
        }

        #root {
          width: 100%;
          max-width: none;
          min-height: 100vh;
          margin: 0;
          padding: 0;
          text-align: initial;
        }

        .login-page {
          position: relative;
          width: 100%;
          min-height: 100vh;
          min-height: 100dvh;
          margin: 0;
          box-sizing: border-box;
          display: flex; align-items: center;
          justify-content: center;
          padding: 24px;
          background: radial-gradient(
            circle at 0% 100%,
            #0F766E 0 260px,
            #173632 260px
          );
          font-family: Vazirmatn, Tahoma, sans-serif;
        }

        .login-page .box {
          width: 100%;
          max-width: 500px;
          background: #fff;
          border-radius: 36px;
          box-shadow: 0 30px 70px #00000040;
          overflow: hidden;
        }

        .login-page .top {
          display: flex;
          gap: 14px;
          align-items: center;
          padding: 30px 44px 6px;
        }

        .login-page .top .lg {
          width: 56px;
          height: 56px;
          flex: 0 0 56px;
          border-radius: 18px;
          background: #DCEFEC;
          display: flex;
          align-items: center;
          justify-content: center;
        }.login-page .top .lg svg {
          display: block;
        }

        .login-page .top h1 {
          font-size: 20px;
          font-weight: 900;
          line-height: 1.7;
          margin: 0;
          letter-spacing: 0;
        }

        .login-page .top p {
          font-size: 12.5px;
          color: #6A6A6A;
          line-height: 1.8;
        }

        .login-page form {
          width: 100%;
          padding: 20px 44px 28px;
        }

        .login-page label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .login-page .in {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          min-width: 0;
          background: #F6F6F6; border-radius: 999px;
          padding: 0 20px;
          height: 48px;
          margin-bottom: 18px;
          color: #6A6A6A;
        }

        .login-page .in svg {
          flex: 0 0 24px;
        }

        .login-page .in input {
          flex: 1;
          min-width: 0;
          width: 100%;
          background: none;
          border: 0;
          outline: 0;
          color: #0a0a0a;
          font: inherit;
          font-size: 13px;
        }

        .login-page .go {
          width: 100%;
          height: 48px;
          border: 0;
          border-radius: 999px;
          background: #0F766E; color: #fff;
          font: inherit;
          font-weight: 800;
          cursor: pointer;
        }

        .login-page .fp {
          text-align: center;
          font-size: 13px;
          color: #6A6A6A;
          margin: 22px 0;
        }

        .login-page .or {  display: flex;
          align-items: center;
          gap: 14px;
          color: #6A6A6A;
          font-size: 12px;
          margin-bottom: 22px;
        }

        .login-page .or::before,
        .login-page .or::after {
          content: "";
          flex: 1;
          border-top: 1px solid #E7E7E7;
        }

        .login-page .soc {
          display: flex;
          gap: 12px;
          width: 100%;
        }

        .login-page .soc a {
          flex: 1;
          min-width: 0;
          height: 46px;
          border: 1.5px solid #E7E7E7;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 700;
          color: #0a0a0a;
          text-decoration: none;
          white-space: nowrap;
        }

        .login-page .bt {
          background: #F1F8F7;
          border-radius: 0 0 36px 36px;
          text-align: center; padding: 18px;
          font-size: 13px;
          color: #6A6A6A;
        }

        .login-page .bt a {
          color: #0F766E;
          font-weight: 800;
          text-decoration: none;
        }

        @media (max-width: 560px) {
          .login-page {
            min-height: 100svh;
            padding: 16px;
            align-items: center;
          }

          .login-page .box {
            width: 100%;
            max-width: 500px;
            border-radius: 24px;
          }

          .login-page .top {
            padding: 24px 20px 0;
            gap: 12px;
          }

          .login-page .top h1 {
            font-size: 18px;
          }

          .login-page .top p {
            font-size: 11.5px;
          }

          .login-page form {
            padding: 24px 20px;
          }

          .login-page .soc { gap: 8px;
          }

          .login-page .soc a {
            gap: 5px;
            font-size: 11px;
            padding: 0 8px;
          }

          .login-page .bt {
            border-radius: 0 0 24px 24px;
          }
        }

        @media (max-width: 360px) {
          .login-page {
            padding: 10px;
          }

          .login-page .top {
            padding-right: 16px;
            padding-left: 16px;
          }

          .login-page form {
            padding-right: 16px;
            padding-left: 16px;
          }

          .login-page .soc {
            flex-direction: column;
          }

          .login-page .soc a {
            width: 100%;
            flex: auto;
          }
        }

        @media (max-height: 650px) and (min-width: 561px) {.login-page {
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="box">
        <div className="top">
          <span className="lg">
            <svg
              className="mk"
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="40"
              viewBox="242 -2 227 355"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M438.965 27.7125L355 83.204"
                stroke="#0F766E"
                strokeWidth="40"
                strokeLinecap="square"
              />
              <path
                d="M294.5 30.1839C294.5 30.1839 241.137 133.38 276 207.97C297.5 253.97 349.771 257.47 349.771 257.47C428.889 257.47 451.946 179.599 426.5 138.97C403.903 102.888 303 212.97 303 212.97"
                stroke="#0F766E"
                strokeWidth="40"
                strokeLinecap="square"
              />
              <path
                d="M346.879 295.392C348.168 292.95 351.193 292.015 353.635 293.303L384.213 309.441C386.655 310.73 387.59 313.755 386.301 316.197L369.756 347.548C368.467 349.99 365.443 350.925 363 349.636L332.422 333.498C329.98 332.21 329.045 329.185 330.334 326.743L346.879 295.392Z"
                fill="#0F766E"
              />
              <path
                d="M377 267.47C377 267.47 364.54 220.888 381.023 206.994C396.241 194.167 446 214.97 446 214.97"
                stroke="#0F766E"
                strokeWidth="20"
              />
            </svg>
          </span>

          <div>
            <h1>ورود به پیشخوان</h1>
            <p>برای ادامه، ورود به حساب کاربان لازم است.</p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = "dashboard.html";
          }}
        >
          <label htmlFor="login-email">ایمیل</label>
          <div className="in">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />{" "}
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <input
              id="login-email"
              type="email"
              placeholder="name@example.com"
              dir="ltr"
            />
          </div>

          <label htmlFor="login-password">رمز عبور</label>
          <div className="in">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <input id="login-password" type="password" placeholder="رمز عبور" />
          </div>

          <button className="go" type="submit">
            ورود
          </button>

          <p className="fp">
            <a href="forgot.html" style={{ color: "inherit" }}>
              رمز عبور را فراموش کرده‌اید؟
            </a>
          </p>

          <div className="or">یا</div>

          <div className="soc">
            <a href="dashboard.html">
              <b style={{ color: "#173632", fontSize: "16px" }}>G</b>
              ورود با گوگل
            </a>
            <a href="dashboard.html">
              <b style={{ color: "#173632", fontSize: "16px" }}>f</b>
              ورود با فیس‌بوک
            </a>
          </div>
        </form>

        <div className="bt">
          هنوز عضو نشده‌اید؟ <a href="register.html">ثبت‌نام</a>
        </div>
      </div>
    </div>
  );
}

export default Login;
