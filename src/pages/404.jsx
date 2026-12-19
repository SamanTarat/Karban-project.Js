import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="notfound-page">
      <style>{`
                @import url("https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;800&display=swap");

                .notfound-page {
                    min-height: 100vh;
                    width: 100%;
                    background: #173632;
                    background-image: radial-gradient(
                        circle at 0% 100%,
                        #0F766E 0 260px,
                        #173632 260px
                    );
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 24px;
                    font-family: Vazirmatn, Tahoma, sans-serif;
                    direction: rtl;
                    box-sizing: border-box;
                }

                .notfound-page * {
                    box-sizing: border-box;
                }

                .nf-box {
                    width: 100%;
                    max-width: 520px;
                    background: #fff;
                    border-radius: 36px;
                    box-shadow: 0 30px 70px #00000040;
                    overflow: hidden;
                    text-align: center;
                }

                .nf-content {
                    padding: 55px 40px 45px;
                }

                .nf-icon {
                    width: 90px;
                    height: 90px;
                    border-radius: 28px;
                    background: #DCEFEC;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 25px;
                }

                .nf-icon svg {
                    width: 48px;
                    height: 48px;
                    stroke: #0F766E;
                }

                .nf-number {
                    font-size: 100px;
                    font-weight: 900;
                    line-height: 1.2;
                    color: #0F766E;
                    letter-spacing: -5px;
                    margin-bottom: 5px;
                }

                .nf-title {
                    font-size: 23px;
                    font-weight: 800;
                    color: #173632;
                    margin-bottom: 12px;
                }

                .nf-description {
                    font-size: 14px;
                    line-height: 2;
                    color: #777;
                    max-width: 350px;
                    margin: 0 auto 30px;
                }

                .nf-button {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    min-width: 210px;
                    height: 50px;
                    padding: 0 25px;
                    border-radius: 999px;
                    background: #0F766E;
                    color: #fff;
                    font-size: 14px;
                    font-weight: 800;
                    text-decoration: none;
                    transition: .25s;
                }

                .nf-button:hover {
                    background: #173632;
                    transform: translateY(-3px);
                }

                .nf-footer {
                    background: #F1F8F7;
                    padding: 18px;
                    font-size: 12px;
                    color: #888;
                }

                .nf-footer span {
                    color: #0F766E;
                    font-weight: 800;
                }

                @media(max-width: 560px) {
                    .nf-content {
                        padding: 40px 24px;
                    }

                    .nf-number {
                        font-size: 76px;
                    }

                    .nf-title {
                        font-size: 20px;
                    }

                    .nf-description {
                        font-size: 13px;
                    }
                }
            `}</style>

      <div className="nf-box">
        <div className="nf-content">
          <div className="nf-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
          </div>

          <div className="nf-number">404</div>

          <h1 className="nf-title">صفحه مورد نظر پیدا نشد!</h1>

          <p className="nf-description">
            متأسفانه صفحه‌ای که دنبالش هستید وجود ندارد یا ممکن است آدرس آن
            تغییر کرده باشد. نگران نباشید، می‌توانید به صفحه اصلی برگردید.
          </p>

          <Link to="/" className="nf-button">
            <span>بازگشت به صفحه اصلی</span>

            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </Link>
        </div>

        <div className="nf-footer">
          طراحی شده با <span>♥</span> توسط کاربان
        </div>
      </div>
    </div>
  );
}

export default PageNotFound;
