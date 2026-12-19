import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="register-page">
      <style>{`

                .register-page {
                    min-height: 100vh;
                    width: 100%;
                    background: #173632;
                    color: #0a0a0a;
                    font-family: Vazirmatn, Tahoma, sans-serif;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 24px;
                    background-image: radial-gradient(
                        circle at 0% 100%,
                        #0F766E 0 260px,
                        #173632 260px
                    );
                    box-sizing: border-box;
                }

                .register-page * {
                    box-sizing: border-box;
                }

                .register-page .box {
                    width: 100%;
                    max-width: 500px;
                    background: #fff;
                    border-radius: 36px;
                    box-shadow: 0 30px 70px #00000040;
                }

                .register-page .top {
                    display: flex;
                    gap: 14px;
                    align-items: center;
                    padding: 30px 44px 6px;
                }

                .register-page .top .lg {
                    width: 56px;
                    height: 56px;
                    flex-shrink: 0;
                    border-radius: 18px;
                    background: #DCEFEC;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .register-page .top .lg svg {
                    display: block;
                }

                .register-page .top h1 {
                    font-size: 20px;
                    font-weight: 900;
                    line-height: 1.7;
                    margin: 0;
                    letter-spacing: 0;
                }

                .register-page .top p {
                    font-size: 12.5px;
                    color: #6A6A6A;
                }

                .register-page form {
                    padding: 20px 44px 28px;
                }

                .register-page label {
                    display: block;
                    font-size: 13px;
                    font-weight: 700;
                    margin-bottom: 8px;
                }

                .register-page .in {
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

                .register-page .in svg {
                    flex-shrink: 0;
                }

                .register-page .in input {
                    flex: 1;
                    min-width: 0;
                    background: none;
                    border: 0;
                    outline: 0;
                    color: #0a0a0a;
                    font: inherit;
                    font-size: 13px;
                }

                .register-page .go {
                    width: 100%;
                    height: 48px;
                    border: 0;
                    border-radius: 999px;
                    background: #0F766E;
                    color: #fff;
                    font: inherit;
                    font-weight: 800;
                    cursor: pointer;
                    transition: .2s;
                }

                .register-page .go:hover {
                    background: #0B5C56;
                }

                .register-page .bt {
                    background: #F1F8F7;
                    border-radius: 0 0 36px 36px;
                    text-align: center;
                    padding: 18px;
                    font-size: 13px;
                    color: #6A6A6A;
                }

                .register-page .bt a {
                    color: #0F766E;
                    font-weight: 800;
                    text-decoration: none;
                }

                @media(max-width: 560px) {
                    .register-page form {
                        padding: 24px;
                    }

                    .register-page .top {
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
            <h1>ساخت حساب کاربان</h1>
            <p>برای شروع مدیریت شبکه‌های اجتماعی ثبت‌نام کنید.</p>
          </div>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <label htmlFor="register-name">نام و نام خانوادگی</label>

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
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>

            <input
              id="register-name"
              type="text"
              placeholder="نام شما"
              required
            />
          </div>

          {/* Email */}
          <label htmlFor="register-email">ایمیل</label>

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
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>

            <input
              id="register-email"
              type="email"
              placeholder="name@example.com"
              dir="ltr"
              required
            />
          </div>

          {/* Password */}
          <label htmlFor="register-password">رمز عبور</label>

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
            >
              <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
              <circle cx="12" cy="12" r="3" />
            </svg>

            <input
              id="register-password"
              type="password"
              placeholder="رمز عبور"
              required
              minLength={6}
            />
          </div>

          <button className="go" type="submit">
            ساخت حساب
          </button>
        </form>

        <div className="bt">
          قبلاً ثبت‌نام کرده‌اید؟ <Link to="/login.html">ورود</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
