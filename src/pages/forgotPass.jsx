import { useNavigate, Link } from "react-router-dom";

function Forgot() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/login.html");
  };

  return (
    <div className="forgot-page">
      <style>{`

                * {
                    box-sizing: border-box;
                    margin: 0;
                }

               .forgot-page {
    background: #173632;
    color: #0a0a0a;
    font-family: Vazirmatn, Tahoma, sans-serif;
    min-height: 100vh;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background-image: radial-gradient(
        circle at 0% 100%,
        #0F766E 0 260px,
        #173632 260px
    );
}

               .box {
    width: 100%;
    max-width: 500px;
    margin: auto;
    background: #fff;
    border-radius: 36px;
    box-shadow: 0 30px 70px #00000040;
}

                .top {
                    display: flex;
                    gap: 14px;
                    align-items: center;
                    padding: 30px 44px 6px;
                }

                .top .lg {
                    width: 56px;
                    height: 56px;
                    border-radius: 18px;
                    background: #DCEFEC;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .top .lg svg {
                    display: block;
                }

                .top h1 {
                    font-size: 20px;
                    font-weight: 900;
                    line-height: 1.7;
                    margin: 0;
                    letter-spacing: 0;
                }

                .top p {
                    font-size: 12.5px;
                    color: #6A6A6A;
                }

                form {
                    padding: 20px 44px 28px;
                }

                label {
                    display: block;
                    font-size: 13px;
                    font-weight: 700;
                    margin-bottom: 8px;
                }

                .in {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: #F6F6F6;
                    border-radius: 999px;
                    padding: 0 20px;
                    height: 48px;
                    margin-bottom: 18px;
                    color: #6A6A6A;
                }

                .in input {
                    flex: 1;
                    background: none;
                    border: 0;
                    outline: 0;
                    color: #0a0a0a;
                    font: inherit;
                    font-size: 13px;
                }

                .go {
                    width: 100%;
                    height: 48px;
                    border: 0;
                    border-radius: 999px;
                    background: #0F766E;
                    color: #fff;
                    font: inherit;
                    font-weight: 800;
                    cursor: pointer;
                }

                .fp {
                    text-align: center;
                    font-size: 13px;
                    color: #6A6A6A;
                    margin: 22px 0;
                }

                .or {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    color: #6A6A6A;
                    font-size: 12px;
                    margin-bottom: 22px;
                }

                .or:before,
                .or:after {
                    content: "";
                    flex: 1;
                    border-top: 1px solid #E7E7E7;
                }

                .soc {
                    display: flex;
                    gap: 12px;
                }

                .soc a {
                    flex: 1;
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
                }

                .bt {
                    background: #F1F8F7;
                    border-radius: 0 0 36px 36px;
                    text-align: center;
                    padding: 18px;
                    font-size: 13px;
                    color: #6A6A6A;
                }

                .bt a {
                    color: #0F766E;
                    font-weight: 800;
                    text-decoration: none;
                }

                @media(max-width: 560px) {
                    form {
                        padding: 24px;
                    }

                    .top {
                        padding: 24px 24px 0;
                    }
                }
            `}</style>

      <div className="box">
        {/* Header */}
        <div className="top">
          <Link className="lg" to="/">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0F766E"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M5 20V9a4 4 0 0 1 8 0v7a2 2 0 0 0 4 0V4" />
            </svg>
          </Link>

          <div>
            <h1>بازیابی رمز عبور</h1>
            <p>ایمیل خود را وارد کنید تا لینک بازیابی ارسال شود.</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">ایمیل</label>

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
              className="lucide lucide-mail"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />

              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>

            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              dir="ltr"
            />
          </div>

          <button type="submit" className="go">
            ارسال لینک بازیابی
          </button>
        </form>

        <div className="bt">
          بازگشت به <Link to="/login.html">ورود</Link>
        </div>
      </div>
    </div>
  );
}

export default Forgot;
