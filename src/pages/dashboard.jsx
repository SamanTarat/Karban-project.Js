function Dashboard() {
  return (
    <div>
      <style>{`

:root{--p:#0F766E;--pd:#0B5C56;--dk:#173632;--t50:#F1F8F7;--t100:#DCEFEC;--t200:#B8DDD8;--ink:#0A0A0A;--mu:#6A6A6A;--bd:#E7E7E7;--soft:#F6F6F6;--ice:#DCEFEC}
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Vazirmatn,Tahoma,sans-serif;background:var(--soft);color:var(--ink);font-size:14px;line-height:1.8}a{color:inherit;text-decoration:none}
svg.lucide{width:18px;height:18px}
.app{display:flex;min-height:100vh}
.side{width:248px;background:var(--dk);color:#c9dcd8;padding:20px 16px;display:flex;flex-direction:column;gap:4px;position:sticky;top:0;height:100vh;border-radius:0 0 0 0}
.side .logo{display:flex;align-items:center;padding:4px 8px 22px}
.side a{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:999px;font-weight:500;color:#c9dcd8}.side a:hover{background:#ffffff14}.side a.on{background:var(--t100);color:var(--dk);font-weight:800}
.side .logo:hover{background:none}
.side .out{margin-top:auto;color:#8fa7a2}
.main{flex:1;min-width:0;display:flex;flex-direction:column}
.bar{height:72px;background:transparent;display:flex;align-items:center;gap:14px;padding:0 28px}.bar h1{font-size:20px;font-weight:900;margin:0;line-height:1.5;letter-spacing:0}.bar .sp{margin-inline-start:auto;display:flex;gap:12px;align-items:center}
.av{width:38px;height:38px;border-radius:50%;background:var(--dk);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}
.btn{background:var(--p);color:#fff;border:0;border-radius:999px;padding:9px 22px;font:inherit;font-weight:700;font-size:13px;cursor:pointer;display:inline-flex;gap:8px;align-items:center}
.cont{padding:4px 28px 28px;display:grid;gap:16px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.card{background:#fff;border:0;border-radius:24px;padding:20px 24px}.stat b{display:block;font-size:32px;font-weight:900;line-height:1.5}.stat span{color:var(--mu);font-size:12.5px}
.stats .card:first-child{background:var(--dk);color:#fff}.stats .card:first-child span{color:#bdd2ce}
.two{display:grid;grid-template-columns:2fr 1fr;gap:16px}
.card h3{font-size:15px;font-weight:800;margin-bottom:12px}
.row{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--bd)}.row:first-of-type{border-top:0}.row small{color:var(--mu);margin-inline-start:auto}
.tg{font-size:11.5px;padding:2px 12px;border-radius:999px;background:var(--t100);color:var(--dk);font-weight:700}.tg.g{background:var(--t100);color:var(--p)}.tg.o{background:var(--dk);color:#fff}
.bars{display:flex;align-items:flex-end;gap:10px;height:150px}.bars i{flex:1;background:linear-gradient(#2c9a8f,#0F766E);border-radius:10px 10px 4px 4px;min-height:8px}
/* inbox */
.inb{display:grid;grid-template-columns:330px 1fr;height:calc(100vh - 72px);gap:14px;padding:0 28px 28px}
.list{background:#fff;border-radius:24px;overflow:auto}
.list .it{display:flex;gap:10px;padding:14px 18px;border-bottom:1px solid var(--bd);cursor:pointer}.list .it:hover,.list .it.on{background:var(--t50)}
.list .it b{display:block;font-size:13.5px}.list .it span{font-size:12px;color:var(--mu)}
.chat{display:flex;flex-direction:column;min-width:0;background:#fff;border-radius:24px;overflow:hidden}.msgs{flex:1;overflow:auto;padding:22px;display:flex;flex-direction:column;gap:10px}
.m{max-width:70%;padding:10px 16px;border-radius:18px 18px 18px 4px;background:var(--soft)}.m.me{align-self:flex-end;background:var(--dk);color:#fff;border-radius:18px 18px 4px 18px}
.send{display:flex;gap:10px;padding:14px;background:#fff;border-top:1px solid var(--bd)}.send input{flex:1;border:0;background:var(--soft);border-radius:999px;padding:0 20px;height:44px;font:inherit;outline:0}
@media(max-width:900px){.side{display:none}.stats{grid-template-columns:1fr 1fr}.two{grid-template-columns:1fr}.inb{grid-template-columns:1fr}.list{max-height:220px}}

`}</style>
      <div className="app">
        <aside className="side">
          <a className="logo" href="index.html">
            <svg
              className="lg"
              xmlns="http://www.w3.org/2000/svg"
              width="58"
              height="44"
              viewBox="-2 -2 471 355"
              fill="none"
              role="img"
              aria-label="کاربان"
            >
              <path
                d="M30.5 221.77C24.1 221.77 18.6 220.536 14 218.07C9.46667 215.603 6 212.27 3.6 208.07C1.26667 203.87 0.0666668 199.203 0 194.07C0 187.07 2.5 179.936 7.5 172.67C7.9 172.07 8.36667 171.77 8.9 171.77C9.3 171.77 9.63333 171.87 9.9 172.07L19.4 178.07C19.7333 178.27 19.9667 178.503 20.1 178.77L25.6 168.47C26.1333 167.736 26.7333 167.536 27.4 167.87L37.8 173.57C38.4 174.103 38.5333 174.67 38.2 175.27L32.8 185.97C32.6667 186.37 32.4 186.636 32 186.77C31.6 186.836 31.2333 186.77 30.9 186.57L20.5 180.77L20.1 180.47L20 180.67C17.4667 184.936 16.2 188.836 16.2 192.37C16.2 195.97 17.4333 198.97 19.9 201.37C22.3667 203.77 25.9 204.97 30.5 204.97C35.3667 204.97 38.9667 203.77 41.3 201.37C43.6333 198.97 44.8 195.836 44.8 191.97C44.8 189.836 44.3 187.036 43.3 183.57C42.3 180.103 41.2333 176.803 40.1 173.67C39.9667 173.27 39.9 172.97 39.9 172.77C39.9 172.236 40.2333 171.77 40.9 171.37L52.2 166.07C52.4 165.936 52.7333 165.87 53.2 165.87C53.8667 165.87 54.3333 166.236 54.6 166.97C56.6 171.57 58.1333 175.903 59.2 179.97C60.3333 183.97 60.9 188.003 60.9 192.07C60.9 197.67 59.8 202.703 57.6 207.17C55.4667 211.636 52.1 215.17 47.5 217.77C42.9667 220.436 37.3 221.77 30.5 221.77ZM90.8945 201.97C83.8945 201.97 78.1279 199.97 73.5945 195.97C69.1279 191.903 66.8945 185.203 66.8945 175.87V140.07C66.8945 139.603 67.0279 139.236 67.2945 138.97C67.5612 138.703 67.9279 138.57 68.3945 138.57H80.5945C81.0612 138.57 81.4279 138.703 81.6945 138.97C81.9612 139.236 82.0945 139.603 82.0945 140.07V176.27C82.0945 179.27 82.7945 181.503 84.1945 182.97C85.6612 184.436 87.8945 185.17 90.8945 185.17C93.2279 185.17 95.0945 184.636 96.4945 183.57C97.9612 182.503 98.6945 180.77 98.6945 178.37C98.6945 177.036 98.3279 175.103 97.5945 172.57C96.8612 170.036 96.0945 167.703 95.2945 165.57L95.1945 164.87C95.1945 164.203 95.5279 163.67 96.1945 163.27L107.895 158.17C108.295 158.036 108.595 157.97 108.795 157.97C109.528 157.97 110.028 158.37 110.295 159.17C111.895 163.37 113.061 166.903 113.795 169.77C114.595 172.57 114.995 175.503 114.995 178.57C114.995 183.77 113.895 188.136 111.695 191.67C109.495 195.136 106.561 197.736 102.895 199.47C99.2945 201.136 95.2945 201.97 90.8945 201.97ZM83.0945 220.67C82.8279 220.536 82.6279 220.303 82.4945 219.97C82.4279 219.636 82.4612 219.303 82.5945 218.97L88.1945 208.37C88.7279 207.636 89.3279 207.436 89.9945 207.77L100.395 213.47C100.995 214.003 101.128 214.57 100.795 215.17L95.3945 225.87C95.2612 226.27 94.9945 226.503 94.5945 226.57C94.1945 226.703 93.8279 226.67 93.4945 226.47L83.0945 220.67ZM110.639 221.07C109.706 220.736 109.206 220.07 109.139 219.07L108.039 206.27V206.07C108.039 205.536 108.206 205.136 108.539 204.87C108.806 204.603 109.172 204.536 109.639 204.67C111.239 204.936 112.906 205.07 114.639 205.07C116.372 205.07 117.772 204.936 118.839 204.67C123.572 203.536 125.939 200.17 125.939 194.57C125.939 192.37 125.406 189.47 124.339 185.87C123.339 182.27 122.006 178.503 120.339 174.57C120.206 174.303 120.139 173.97 120.139 173.57C120.139 172.903 120.472 172.436 121.139 172.17L132.339 166.87C132.739 166.67 133.072 166.57 133.339 166.57C133.939 166.57 134.439 166.97 134.839 167.77C137.039 173.103 138.639 177.87 139.639 182.07C140.639 186.27 141.139 190.336 141.139 194.27C141.139 201.936 139.439 207.97 136.039 212.37C132.706 216.77 128.472 219.67 123.339 221.07C121.472 221.603 119.339 221.87 116.939 221.87C114.739 221.87 112.639 221.603 110.639 221.07ZM170.091 201.97C163.091 201.97 157.358 199.97 152.891 195.97C148.425 191.903 146.191 185.203 146.191 175.87V140.07C146.191 139.603 146.325 139.236 146.591 138.97C146.858 138.703 147.225 138.57 147.691 138.57H159.891C160.358 138.57 160.725 138.703 160.991 138.97C161.258 139.236 161.391 139.603 161.391 140.07V176.27C161.391 179.27 162.091 181.503 163.491 182.97C164.891 184.436 167.091 185.17 170.091 185.17C171.358 185.17 172.425 185.97 173.291 187.57C174.158 189.17 174.591 191.136 174.591 193.47C174.591 195.803 174.158 197.803 173.291 199.47C172.425 201.136 171.358 201.97 170.091 201.97ZM170.047 201.97C168.78 201.97 167.714 201.136 166.847 199.47C165.98 197.803 165.547 195.803 165.547 193.47C165.547 191.136 165.98 189.17 166.847 187.57C167.714 185.97 168.78 185.17 170.047 185.17H171.647C182.78 185.17 188.347 183.203 188.347 179.27C188.347 177.47 187.114 175.57 184.647 173.57C182.247 171.503 178.78 169.036 174.247 166.17C171.714 164.636 169.88 163.436 168.747 162.57C168.08 162.103 167.747 161.403 167.747 160.47L168.047 146.97C168.047 145.903 168.547 145.236 169.547 144.97L202.047 135.57L202.747 135.37C203.48 135.37 203.947 135.803 204.147 136.67L207.847 149.27L207.947 149.97C207.947 150.703 207.514 151.203 206.647 151.47L188.047 156.87C193.647 160.336 197.714 164.036 200.247 167.97C202.78 171.836 204.047 175.603 204.047 179.27C204.047 183.336 202.947 187.103 200.747 190.57C198.547 193.97 195.114 196.736 190.447 198.87C185.847 200.936 180.08 201.97 173.147 201.97H170.047Z"
                fill="#FFFFFF"
              ></path>
              <path
                d="M438.965 27.7125L355 83.204"
                stroke="#7FD1C7"
                strokeWidth="40"
                strokeLinecap="square"
              ></path>
              <path
                d="M294.5 30.1839C294.5 30.1839 241.137 133.38 276 207.97C297.5 253.97 349.771 257.47 349.771 257.47C428.889 257.47 451.946 179.599 426.5 138.97C403.903 102.888 303 212.97 303 212.97"
                stroke="#7FD1C7"
                strokeWidth="40"
                strokeLinecap="square"
              ></path>
              <path
                d="M346.879 295.392C348.168 292.95 351.193 292.015 353.635 293.303L384.213 309.441C386.655 310.73 387.59 313.755 386.301 316.197L369.756 347.548C368.467 349.99 365.443 350.925 363 349.636L332.422 333.498C329.98 332.21 329.045 329.185 330.334 326.743L346.879 295.392Z"
                fill="#7FD1C7"
              ></path>
              <path
                d="M377 267.47C377 267.47 364.54 220.888 381.023 206.994C396.241 194.167 446 214.97 446 214.97"
                stroke="#7FD1C7"
                strokeWidth="20"
              ></path>
            </svg>
          </a>
          <a href="dashboard.html" className="on">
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
              className="lucide lucide-layout-dashboard"
            >
              <rect width="7" height="9" x="3" y="3" rx="1"></rect>
              <rect width="7" height="5" x="14" y="3" rx="1"></rect>
              <rect width="7" height="9" x="14" y="12" rx="1"></rect>
              <rect width="7" height="5" x="3" y="16" rx="1"></rect>
            </svg>
            میز کار
          </a>
          <a href="inbox.html">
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
              className="lucide lucide-inbox"
            >
              <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline>
              <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>
            </svg>
            پیام‌ها
          </a>
          <a href="features.html">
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
              className="lucide lucide-calendar-days"
            >
              <path d="M8 2v4"></path>
              <path d="M16 2v4"></path>
              <rect width="18" height="18" x="3" y="4" rx="2"></rect>
              <path d="M3 10h18"></path>
              <path d="M8 14h.01"></path>
              <path d="M12 14h.01"></path>
              <path d="M16 14h.01"></path>
              <path d="M8 18h.01"></path>
              <path d="M12 18h.01"></path>
              <path d="M16 18h.01"></path>
            </svg>
            تقویم محتوا
          </a>
          <a href="features.html">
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
              className="lucide lucide-message-circle"
            >
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
            </svg>
            کامنت‌ها
          </a>
          <a href="features.html">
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
              className="lucide lucide-users"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            تیم
          </a>
          <a href="prices.html">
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
              className="lucide lucide-credit-card"
            >
              <rect width="20" height="14" x="2" y="5" rx="2"></rect>
              <line x1="2" x2="22" y1="10" y2="10"></line>
            </svg>
            اشتراک
          </a>
          <a className="out" href="login.html">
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
              className="lucide lucide-log-out"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" x2="9" y1="12" y2="12"></line>
            </svg>
            خروج
          </a>
        </aside>
        <div className="main">
          <div className="bar">
            <h1>میز کار</h1>
            <div className="sp">
              <a className="btn" href="inbox.html">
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
                  className="lucide lucide-plus"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
                پست جدید
              </a>
              <span className="av">ا</span>
            </div>
          </div>
          <div className="cont">
            <div className="stats">
              <div className="card stat">
                <b>۱۲</b>
                <span>پست زمان‌بندی‌شده</span>
              </div>
              <div className="card stat">
                <b>۲۴</b>
                <span>پیام بدون پاسخ</span>
              </div>
              <div className="card stat">
                <b>۸</b>
                <span>کامنت تازه</span>
              </div>
              <div className="card stat">
                <b>۵</b>
                <span>اکانت متصل</span>
              </div>
            </div>
            <div className="two">
              <div className="card">
                <h3>انتشارهای پیش‌رو</h3>
                <div className="row">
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
                    className="lucide lucide-instagram"
                  >
                    <rect
                      width="20"
                      height="20"
                      x="2"
                      y="2"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                  معرفی محصول جدید<span className="tg">اینستاگرام</span>
                  <small>فردا ۹:۰۰</small>
                </div>
                <div className="row">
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
                    className="lucide lucide-send"
                  >
                    <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path>
                    <path d="m21.854 2.147-10.94 10.939"></path>
                  </svg>
                  اطلاعیهٔ تخفیف آبان<span className="tg">تلگرام</span>
                  <small>پس‌فردا ۱۱:۳۰</small>
                </div>
                <div className="row">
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
                    className="lucide lucide-linkedin"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect width="4" height="12" x="2" y="9"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                  مطالعهٔ موردی مشتری<span className="tg">لینکدین</span>
                  <small>شنبه ۸:۰۰</small>
                </div>
              </div>
              <div className="card">
                <h3>پیام‌های اخیر</h3>
                <a className="row" href="inbox.html">
                  <b>مریم</b>
                  <span className="tg o">جدید</span>
                  <small>۲ دقیقه</small>
                </a>
                <a className="row" href="inbox.html">
                  <b>رضا</b>
                  <span className="tg g">پاسخ داده شد</span>
                  <small>۱ ساعت</small>
                </a>
                <a className="row" href="inbox.html">
                  <b>سارا</b>
                  <span className="tg">در انتظار</span>
                  <small>دیروز</small>
                </a>
              </div>
            </div>
            <div className="card">
              <h3>تعامل هفتگی</h3>
              <div className="bars">
                <i style={{ height: "40%" }}></i>
                <i style={{ height: "65%" }}></i>
                <i style={{ height: "50%" }}></i>
                <i style={{ height: "85%" }}></i>
                <i style={{ height: "60%" }}></i>
                <i style={{ height: "95%" }}></i>
                <i style={{ height: "70%" }}></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
