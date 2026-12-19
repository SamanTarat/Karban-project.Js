function Home() {
  return (
    <div>
      <style>{`

:root{--p:#0F766E;--pd:#0B5C56;--dk:#173632;--t50:#F1F8F7;--t100:#DCEFEC;--t200:#B8DDD8;--t300:#85C5BD;--ink:#0A0A0A;--tx:#2B2B2B;--mu:#6A6A6A;--bd:#E7E7E7;--soft:#F6F6F6;--ice:#DCEFEC}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Vazirmatn,Tahoma,sans-serif;color:var(--ink);background:#fff;line-height:1.8;font-size:15px;overflow-x:clip}
a{color:inherit;text-decoration:none}
svg.lucide{width:18px;height:18px}
.wrap{max-width:1232px;margin:auto;padding:0 20px}

/* header: floating pill */
header{position:sticky;top:12px;z-index:9;margin-top:12px}
.hin{height:72px;display:flex;align-items:center;gap:22px;background:#fff;border:1px solid var(--bd);border-radius:999px;padding:0 24px 0 8px;box-shadow:0 8px 24px #1736320f}
.logo{display:flex;align-items:center;gap:8px;font-weight:800}
.logo svg{display:block}
nav{display:flex;gap:2px;font-size:13.5px;font-weight:500;color:var(--tx);margin-inline-start:14px}
nav a{padding:6px 16px;border-radius:999px}
nav a:hover{background:var(--soft)}
nav a.on{background:var(--t100);color:var(--dk);font-weight:700}
.panel{margin-inline-start:auto;background:var(--dk);color:#fff;border-radius:999px;padding:10px 22px;font-size:13px;font-weight:700;display:flex;gap:8px;align-items:center}
.btn{background:var(--p);color:#fff;border-radius:999px;padding:12px 30px;font-weight:700;font-size:14px;display:inline-flex;gap:10px;align-items:center}
.btn.w{background:#fff;color:var(--dk)}
.btn.o{background:transparent;color:var(--dk);border:1.5px solid var(--dk);padding:10.5px 28px}
.btn.f{display:flex;justify-content:center}

/* hero */
.hero{display:grid;grid-template-columns:1.05fr 1fr;gap:48px;align-items:center;padding:56px 0 36px}
.eyebrow{display:inline-flex;gap:8px;align-items:center;background:var(--t100);color:var(--dk);border-radius:999px;padding:4px 16px 4px 12px;font-size:12.5px;font-weight:700}
.eyebrow i{width:9px;height:9px;background:var(--p);border-radius:3px}
h1{font-size:42px;font-weight:900;line-height:1.6;margin:18px 0 14px;text-wrap:balance}
h1 span{display:block;color:var(--p);font-size:30px;line-height:1.7}
.hl>p{font-size:15px;color:var(--mu);max-width:540px;line-height:2.1}
.hero .btns{margin-top:28px}
.pts{display:flex;gap:20px;flex-wrap:wrap;margin-top:26px;font-size:12.5px;color:var(--tx)}
.pts span{display:flex;gap:6px;align-items:center}
.pts svg{color:var(--p);width:16px;height:16px}
.vis{position:relative;height:480px;background:var(--t50);border-radius:44px;overflow:hidden}
.vis .wm{position:absolute;left:-40px;bottom:-60px}
.vc{position:absolute;background:#fff;border-radius:22px;box-shadow:0 16px 36px #17363216;padding:16px 18px;font-size:12px}
.vc h5{font-size:13px;font-weight:800;display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.vc h5 em{font-style:normal;font-weight:700;font-size:11px;background:var(--t100);color:var(--dk);border-radius:999px;padding:0 10px}
.vc.cal{top:34px;right:34px;width:310px}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
.days b{height:34px;border-radius:10px;background:var(--soft);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--mu)}
.days b.a{background:var(--p);color:#fff}.days b.d{background:var(--dk);color:#fff}.days b.l{background:var(--t200);color:var(--dk)}
.vc.dm{top:178px;left:30px;width:268px;background:var(--dk);color:#fff;box-shadow:0 18px 40px #17363240}
.vc.dm .who{display:flex;align-items:center;gap:10px;font-weight:700;font-size:13px}
.vc.dm .who i{width:34px;height:34px;border-radius:50%;background:var(--t200);color:var(--dk);display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800}
.vc.dm .bub{margin-top:12px;background:#ffffff1c;border-radius:14px 14px 14px 4px;padding:8px 12px;line-height:1.9}
.vc.dm .rep{margin-top:8px;background:var(--t200);color:var(--dk);border-radius:14px 14px 4px 14px;padding:8px 12px;font-weight:700;line-height:1.9;margin-inline-start:28px}
.vc.kpi{bottom:34px;right:34px;width:236px}
.vc.kpi b{font-size:38px;font-weight:900;line-height:1.3;display:block}
.vc.kpi span{color:var(--mu)}
.mbars{display:flex;align-items:flex-end;gap:6px;height:44px;margin-top:10px}
.mbars i{flex:1;background:var(--t200);border-radius:6px}.mbars i.h{background:var(--p)}
.vc.sch{bottom:48px;left:70px;width:250px;display:flex;align-items:center;gap:12px}
.vc.sch .ic{background:var(--dk);color:#fff}
.vc.sch b{display:block;font-size:13px}.vc.sch small{color:var(--mu)}
.strip{background:var(--dk);color:#fff;border-radius:34px;display:grid;grid-template-columns:repeat(4,1fr);padding:12px 8px;margin-top:8px}
.strip>div{padding:16px 22px;display:flex;gap:14px;align-items:flex-start;border-inline-start:1px solid #ffffff1f}
.strip>div:first-child{border:0}
.strip .ic{background:#ffffff1c;color:#9fe3d8;flex:none}
.strip h3{font-size:15px;font-weight:800;line-height:1.7}
.strip p{font-size:12px;color:#bdd2ce;line-height:1.9}
.ic{width:40px;height:40px;border-radius:14px;background:var(--t100);color:var(--p);display:inline-flex;align-items:center;justify-content:center}
.card{background:#fff;border:1px solid var(--bd);border-radius:22px}

/* sections */
.sec{padding:72px 0 8px}
.sec h2{font-size:34px;font-weight:900;line-height:1.55}
.sec>p{color:var(--mu);margin:8px 0 30px;max-width:780px;line-height:2}
.kicker{display:inline-block;font-size:12.5px;font-weight:800;color:var(--p);margin-bottom:2px}
.kicker:before{content:"";display:inline-block;width:9px;height:9px;border-radius:3px;background:var(--p);margin-inline-end:8px}
.tiles{display:flex;gap:12px;flex-wrap:wrap}
.tiles i{width:52px;height:52px;background:#fff;border-radius:16px;display:flex;align-items:center;justify-content:center;color:var(--dk)}
.tiles svg{width:22px;height:22px}
.line{border:0}
.team{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.team div{padding:28px 24px;border-radius:26px;background:var(--soft)}
.team div:nth-child(1){background:var(--t100)}
.team div:nth-child(4){background:var(--dk);color:#fff}
.team div:nth-child(4) p{color:#bdd2ce}.team div:nth-child(4) .ic{background:#ffffff1c;color:#9fe3d8}
.team h4,.fg h4{font-size:15px;font-weight:800;margin:14px 0 4px}
.team p,.fg p{font-size:12.5px;color:var(--mu);line-height:2}
.bento{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.bento .card{overflow:hidden;display:flex;flex-direction:column;background:var(--soft);border:0;border-radius:30px}
.bento .big{grid-column:span 2;flex-direction:row;background:var(--dk);color:#fff}
.bento .big .bn p{color:#bdd2ce}.bento .big .tag{color:#9fe3d8}.bento .big .ic{background:#ffffff1c;color:#9fe3d8}
.bento .big .chips b{background:#ffffff14;border:0;color:#fff}
.mock{height:176px;background:var(--t100);border-radius:22px;margin:12px 12px 0;display:flex;align-items:center;justify-content:center;padding:24px}
.big .mock{flex:1;height:auto;margin:12px;flex-direction:column;gap:14px;background:#1f4a44;color:var(--ink)}
.mini{background:#fff;border-radius:16px;padding:12px 16px;width:100%;max-width:260px;box-shadow:0 8px 20px #17363214;font-size:12px;font-weight:700;display:flex;justify-content:space-between;align-items:center;color:var(--ink)}
.mini small{display:block;color:var(--mu);font-weight:400}
.bar{height:6px;background:var(--t100);border-radius:4px;margin-top:8px}
.bn{padding:26px 28px 30px;flex:1}
.tag{font-size:12px;color:var(--mu);display:flex;gap:8px;align-items:center;margin-bottom:20px;font-weight:700}
.bn h3{font-size:22px;font-weight:900;line-height:1.7;margin-bottom:8px}
.bn p{font-size:13px;color:var(--mu);line-height:2}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.chips b{background:#fff;border-radius:999px;padding:2px 14px;font-size:11.5px;font-weight:700}
.fg{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.fg .card{padding:24px 26px;background:var(--soft);border:0;border-radius:26px}
.fg .card:hover{background:var(--t50)}
.more{color:var(--p);font-size:12.5px;font-weight:700;display:flex;gap:6px;align-items:center;margin-top:8px}
.wide{margin-top:16px;padding:30px 36px;display:flex;align-items:center;gap:24px;background:var(--t100);border:0;border-radius:30px}
.wide .tiles{margin-inline-start:auto;flex-wrap:nowrap;flex:none}
.secure{margin:72px 0 0;padding:56px 44px;background:var(--soft);border-radius:38px}
.secure .chips b{padding:6px 16px;font-weight:700}
.tm{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:30px}
.tm .card{padding:26px;font-size:12.5px;color:var(--tx);line-height:2.1;border:0;border-radius:26px}
.tm hr{border:0;border-top:1px solid var(--bd);margin:14px 0}
.tm b{display:block;color:var(--mu);font-weight:500;font-size:13px}
.tm b:first-of-type{color:var(--ink);font-weight:800}
.cta{margin-top:72px;padding:64px 56px;color:#fff;background:var(--dk);border-radius:40px;position:relative;overflow:hidden}
.cta:before{content:"";position:absolute;left:-70px;bottom:-110px;width:360px;height:360px;border-radius:50%;background:#0F766E66}
.cta:after{content:"";position:absolute;left:150px;top:-80px;width:170px;height:170px;border-radius:50%;background:#ffffff12}
.cta>*{position:relative;z-index:1}
.cta h2{font-size:34px;font-weight:900;max-width:640px;line-height:1.6}
.cta p{font-size:14px;font-weight:500;margin:10px 0 26px;max-width:640px;color:#c9dcd8;line-height:2}
.fbox{background:var(--dk);color:#b9cdc9;margin:72px calc(50% - 50vw) 0;width:100vw}
.cta+.fbox{margin-top:-40px;padding-top:40px}
footer{display:grid;grid-template-columns:1.6fr repeat(4,1fr);gap:24px;padding:64px 20px 32px;font-size:12.5px;max-width:1232px;margin:auto}
footer h5{color:#fff;font-size:13px;margin-bottom:14px}
footer a{display:block;margin-bottom:10px}
footer a:hover{color:#fff}
footer .logo{margin-bottom:12px}
footer p{line-height:2.1}
.soc{display:flex;gap:8px;margin-top:16px}
.soc i{width:36px;height:36px;border-radius:50%;background:#ffffff14;display:flex;align-items:center;justify-content:center;color:#9fe3d8}
.copy{border-top:1px solid #ffffff1f;padding:18px 20px 22px;font-size:12px;max-width:1232px;margin:auto;color:#8fa7a2}
.tg{position:fixed;left:22px;bottom:22px;background:var(--dk);color:#fff;border-radius:999px;padding:10px 20px;font-size:13px;font-weight:700;display:flex;gap:8px;align-items:center;box-shadow:0 10px 24px #17363250;z-index:20}
@media(max-width:900px){h1{font-size:34px}h1 span{font-size:24px}.hero,.team,.fg,.tm,.bento,footer,.strip{grid-template-columns:1fr}.vis{height:420px}.bento .big{grid-column:auto;flex-direction:column}nav{display:none}.wide{flex-direction:column;align-items:flex-start}}

nav a.on{color:var(--dk)}
.ph{margin-top:20px;padding:56px 52px 60px;border-radius:40px;background:radial-gradient(circle at 4% 125%,#B8DDD8 0 190px,#DCEFEC 190px 192px,#E6F3F1 192px 300px,#DCEFEC 300px)}
.ph em{font-style:normal;color:var(--p);font-size:13px;font-weight:800}
.ph h1{font-size:42px;margin:6px 0 8px;line-height:1.6}
.ph p{max-width:900px;color:var(--tx);font-size:14px;line-height:2.1}
.btns{display:flex;gap:12px;margin-top:34px}
.sb{background:var(--t100);color:var(--dk);border-radius:999px;padding:2px 16px;font-size:12px;font-weight:700;display:inline-flex;gap:6px;align-items:center;margin-top:16px}
.sb.d{background:var(--soft);color:var(--mu)}
.fg.c4{grid-template-columns:repeat(4,1fr)}
.card.rel{position:relative}
.nw{position:absolute;top:-12px;left:20px;background:var(--p);color:#fff;border-radius:999px;padding:0 14px;font-size:11px;font-weight:700}
.seg{display:flex;width:max-content;margin:0 auto 28px;background:var(--soft);border-radius:999px;padding:4px}
.seg b{padding:2px 30px;font-size:12.5px;border-radius:999px;cursor:pointer;font-weight:700}
.seg b.on{background:var(--dk);color:#fff}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.plan{padding:30px 28px;position:relative;background:var(--soft);border:0;border-radius:32px}
.plan:nth-child(2){background:var(--dk);color:#fff}
.plan:nth-child(2) p,.plan:nth-child(2) small,.plan:nth-child(2) ul{color:#c9dcd8!important}
.plan:nth-child(2) .ic{background:#ffffff1c;color:#9fe3d8}
.plan:nth-child(2) .btn{background:#fff;color:var(--dk)}
.plan .pr{font-size:46px;font-weight:900;line-height:1.5;margin-top:14px}
.plan small{display:block;color:var(--mu);font-size:12px;margin-bottom:20px}
.plan ul{list-style:none;margin-top:22px;display:flex;flex-direction:column;gap:10px;font-size:12.5px;color:var(--tx)}
.plan li:before{content:"✓";color:var(--p);margin-inline-end:10px;font-size:12px;font-weight:800}
.plan:nth-child(2) li:before{color:#9fe3d8}
.note{background:var(--t100);border-radius:20px;padding:16px 22px;font-size:12px;color:var(--tx);margin-bottom:16px;line-height:2}
.tb{border-radius:24px;overflow:hidden;background:var(--soft)}
.tb table{width:100%;border-collapse:collapse;font-size:13px}
.tb th{background:var(--dk);color:#fff;text-align:right;padding:16px 26px;font-weight:700}
.tb td{padding:14px 26px;border-top:1px solid #ececec;color:var(--mu)}
.tb td:first-child{color:var(--ink);font-weight:700;width:38%}
.y{color:var(--p)}.x{color:#9a9a9a}
details{background:var(--soft);border-radius:22px;margin-bottom:12px}
details[open]{background:var(--t50)}
summary{list-style:none;padding:16px 24px;font-weight:700;font-size:13.5px;display:flex;justify-content:space-between;align-items:center;cursor:pointer}
summary::after{content:"+";width:26px;height:26px;border-radius:50%;background:var(--dk);color:#fff;display:inline-flex;align-items:center;justify-content:center}
details[open] summary::after{content:"−"}
details p{padding:14px 24px 18px;border-top:1px solid #e3ecea;font-size:12.5px;color:var(--mu)}
.bg3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:36px 0 0}
.bc{overflow:hidden;background:var(--soft);border:0;border-radius:28px}
.bb{height:128px;background:linear-gradient(135deg,#0F766E,#173632);color:#fff;padding:16px 22px;font-weight:800;font-size:15px;line-height:1.7;display:flex;align-items:center;position:relative;overflow:hidden}
.bb::after{content:"";position:absolute;left:-30px;bottom:-40px;width:140px;height:140px;border-radius:50%;background:#ffffff1f}
.bt{padding:16px 20px 6px;font-weight:800;font-size:14px;line-height:1.9}
.bm{padding:0 20px 18px;font-size:11px;color:var(--mu)}
.mo{text-align:center;padding-bottom:40px}.mo .sb{margin:0}
.email{background:var(--t100);border-radius:999px;padding:2px 16px;font-size:12px;font-weight:700;margin-top:14px;display:inline-block;direction:ltr}
@media(max-width:900px){.plans,.bg3,.fg.c4{grid-template-columns:1fr}.ph h1{font-size:30px}.sub2{overflow-x:auto}.btns{flex-wrap:wrap}}

/* extra pages */
.doc h3{font-size:20px;font-weight:800;margin:26px 0 6px}.doc p,.art p{color:var(--mu);line-height:2.1}.doc{max-width:860px}
.art{max-width:860px}.art h3{font-size:20px;font-weight:800;margin:26px 0 6px}
.code{background:#10201e;color:#dcefec;border-radius:22px;padding:22px 26px;font-size:13px;line-height:1.9;overflow:auto;margin:0 0 24px;white-space:pre}
a.card{display:block;padding:24px 26px;background:var(--soft);border:0;border-radius:26px}a.card:hover{background:var(--t50)}

/* platform pages */
.sec.pl{padding-bottom:20px}
.team.pt{margin-top:0}
.team.c3{grid-template-columns:repeat(3,1fr)}
.team.pt div:nth-child(4){background:var(--dk)}
.fg .card .sb{margin-top:14px}
.fg .card h4{margin-top:14px}
@media(max-width:900px){.team.c3{grid-template-columns:1fr}}
.bc:nth-child(3n+2) .bb{background:linear-gradient(135deg,#173632,#0F766E)}
.bc:nth-child(3n) .bb{background:var(--t200);color:var(--dk)}
.bc:nth-child(3n) .bb::after{background:#ffffff66}

.soc14{display:grid;grid-template-columns:repeat(7,1fr);gap:12px}
.soc14 a{display:flex;align-items:center;gap:10px;border:1px solid var(--bd);border-radius:999px;padding:7px 8px 7px 12px;background:#fff;font-size:12.5px;font-weight:700;color:var(--tx);white-space:nowrap;min-width:0}
.soc14 a:hover,.soc14 a:focus-visible{background:var(--dk);color:#fff;border-color:var(--dk);outline:0}
.soc14 .pi{width:34px;height:34px;border-radius:50%;background:var(--t100);display:flex;align-items:center;justify-content:center;flex:none}
.soc14 svg,.soc14 svg.lucide{width:17px;height:17px}
.sub2{display:flex;gap:8px;align-items:center;padding:16px 0 0;font-size:12.5px;font-weight:500;position:relative;z-index:8}
.sub2>a,.sub2 .dd>a{display:flex;gap:6px;align-items:center;padding:5px 16px;border-radius:999px;background:var(--soft);color:var(--tx)}
.sub2>a:hover,.sub2 .dd>a:hover,.sub2 .dd:focus-within>a,.sub2 .dd:hover>a{background:var(--t100);color:var(--dk)}
.sub2 a.on{background:var(--dk);color:#fff}
.sub2 svg.lucide{width:14px;height:14px}
.sub2 .s{margin-inline-start:auto;background:none!important;color:var(--dk);padding:5px 10px}
.sub2 .dd{position:relative}
.sub2 .menu{display:none;position:absolute;top:100%;right:0;padding-top:8px;min-width:230px}
.sub2 .menu>div{background:#fff;border:1px solid var(--bd);border-radius:20px;padding:8px;box-shadow:0 14px 32px #1736321f}
.sub2 .dd:hover .menu,.sub2 .dd:focus-within .menu{display:block}
.sub2 .menu a{display:block;padding:8px 14px;border-radius:12px;font-size:12.5px;background:none}
.sub2 .menu a:hover{background:var(--t100);color:var(--dk)}
@media(max-width:900px){.soc14{grid-template-columns:repeat(2,1fr)}}

`}</style>

      <div className="wrap">
        <header>
          <div className="hin">
            <a className="logo" href="index.html" aria-label="کاربان">
              <svg
                className="lg"
                xmlns="http://www.w3.org/2000/svg"
                width="66"
                height="50"
                viewBox="-2 -2 471 355"
                fill="none"
                role="img"
                aria-label="کاربان"
              >
                <path
                  d="M30.5 221.77C24.1 221.77 18.6 220.536 14 218.07C9.46667 215.603 6 212.27 3.6 208.07C1.26667 203.87 0.0666668 199.203 0 194.07C0 187.07 2.5 179.936 7.5 172.67C7.9 172.07 8.36667 171.77 8.9 171.77C9.3 171.77 9.63333 171.87 9.9 172.07L19.4 178.07C19.7333 178.27 19.9667 178.503 20.1 178.77L25.6 168.47C26.1333 167.736 26.7333 167.536 27.4 167.87L37.8 173.57C38.4 174.103 38.5333 174.67 38.2 175.27L32.8 185.97C32.6667 186.37 32.4 186.636 32 186.77C31.6 186.836 31.2333 186.77 30.9 186.57L20.5 180.77L20.1 180.47L20 180.67C17.4667 184.936 16.2 188.836 16.2 192.37C16.2 195.97 17.4333 198.97 19.9 201.37C22.3667 203.77 25.9 204.97 30.5 204.97C35.3667 204.97 38.9667 203.77 41.3 201.37C43.6333 198.97 44.8 195.836 44.8 191.97C44.8 189.836 44.3 187.036 43.3 183.57C42.3 180.103 41.2333 176.803 40.1 173.67C39.9667 173.27 39.9 172.97 39.9 172.77C39.9 172.236 40.2333 171.77 40.9 171.37L52.2 166.07C52.4 165.936 52.7333 165.87 53.2 165.87C53.8667 165.87 54.3333 166.236 54.6 166.97C56.6 171.57 58.1333 175.903 59.2 179.97C60.3333 183.97 60.9 188.003 60.9 192.07C60.9 197.67 59.8 202.703 57.6 207.17C55.4667 211.636 52.1 215.17 47.5 217.77C42.9667 220.436 37.3 221.77 30.5 221.77ZM90.8945 201.97C83.8945 201.97 78.1279 199.97 73.5945 195.97C69.1279 191.903 66.8945 185.203 66.8945 175.87V140.07C66.8945 139.603 67.0279 139.236 67.2945 138.97C67.5612 138.703 67.9279 138.57 68.3945 138.57H80.5945C81.0612 138.57 81.4279 138.703 81.6945 138.97C81.9612 139.236 82.0945 139.603 82.0945 140.07V176.27C82.0945 179.27 82.7945 181.503 84.1945 182.97C85.6612 184.436 87.8945 185.17 90.8945 185.17C93.2279 185.17 95.0945 184.636 96.4945 183.57C97.9612 182.503 98.6945 180.77 98.6945 178.37C98.6945 177.036 98.3279 175.103 97.5945 172.57C96.8612 170.036 96.0945 167.703 95.2945 165.57L95.1945 164.87C95.1945 164.203 95.5279 163.67 96.1945 163.27L107.895 158.17C108.295 158.036 108.595 157.97 108.795 157.97C109.528 157.97 110.028 158.37 110.295 159.17C111.895 163.37 113.061 166.903 113.795 169.77C114.595 172.57 114.995 175.503 114.995 178.57C114.995 183.77 113.895 188.136 111.695 191.67C109.495 195.136 106.561 197.736 102.895 199.47C99.2945 201.136 95.2945 201.97 90.8945 201.97ZM83.0945 220.67C82.8279 220.536 82.6279 220.303 82.4945 219.97C82.4279 219.636 82.4612 219.303 82.5945 218.97L88.1945 208.37C88.7279 207.636 89.3279 207.436 89.9945 207.77L100.395 213.47C100.995 214.003 101.128 214.57 100.795 215.17L95.3945 225.87C95.2612 226.27 94.9945 226.503 94.5945 226.57C94.1945 226.703 93.8279 226.67 93.4945 226.47L83.0945 220.67ZM110.639 221.07C109.706 220.736 109.206 220.07 109.139 219.07L108.039 206.27V206.07C108.039 205.536 108.206 205.136 108.539 204.87C108.806 204.603 109.172 204.536 109.639 204.67C111.239 204.936 112.906 205.07 114.639 205.07C116.372 205.07 117.772 204.936 118.839 204.67C123.572 203.536 125.939 200.17 125.939 194.57C125.939 192.37 125.406 189.47 124.339 185.87C123.339 182.27 122.006 178.503 120.339 174.57C120.206 174.303 120.139 173.97 120.139 173.57C120.139 172.903 120.472 172.436 121.139 172.17L132.339 166.87C132.739 166.67 133.072 166.57 133.339 166.57C133.939 166.57 134.439 166.97 134.839 167.77C137.039 173.103 138.639 177.87 139.639 182.07C140.639 186.27 141.139 190.336 141.139 194.27C141.139 201.936 139.439 207.97 136.039 212.37C132.706 216.77 128.472 219.67 123.339 221.07C121.472 221.603 119.339 221.87 116.939 221.87C114.739 221.87 112.639 221.603 110.639 221.07ZM170.091 201.97C163.091 201.97 157.358 199.97 152.891 195.97C148.425 191.903 146.191 185.203 146.191 175.87V140.07C146.191 139.603 146.325 139.236 146.591 138.97C146.858 138.703 147.225 138.57 147.691 138.57H159.891C160.358 138.57 160.725 138.703 160.991 138.97C161.258 139.236 161.391 139.603 161.391 140.07V176.27C161.391 179.27 162.091 181.503 163.491 182.97C164.891 184.436 167.091 185.17 170.091 185.17C171.358 185.17 172.425 185.97 173.291 187.57C174.158 189.17 174.591 191.136 174.591 193.47C174.591 195.803 174.158 197.803 173.291 199.47C172.425 201.136 171.358 201.97 170.091 201.97ZM170.047 201.97C168.78 201.97 167.714 201.136 166.847 199.47C165.98 197.803 165.547 195.803 165.547 193.47C165.547 191.136 165.98 189.17 166.847 187.57C167.714 185.97 168.78 185.17 170.047 185.17H171.647C182.78 185.17 188.347 183.203 188.347 179.27C188.347 177.47 187.114 175.57 184.647 173.57C182.247 171.503 178.78 169.036 174.247 166.17C171.714 164.636 169.88 163.436 168.747 162.57C168.08 162.103 167.747 161.403 167.747 160.47L168.047 146.97C168.047 145.903 168.547 145.236 169.547 144.97L202.047 135.57L202.747 135.37C203.48 135.37 203.947 135.803 204.147 136.67L207.847 149.27L207.947 149.97C207.947 150.703 207.514 151.203 206.647 151.47L188.047 156.87C193.647 160.336 197.714 164.036 200.247 167.97C202.78 171.836 204.047 175.603 204.047 179.27C204.047 183.336 202.947 187.103 200.747 190.57C198.547 193.97 195.114 196.736 190.447 198.87C185.847 200.936 180.08 201.97 173.147 201.97H170.047Z"
                  fill="#173632"
                ></path>
                <path
                  d="M438.965 27.7125L355 83.204"
                  stroke="#0F766E"
                  strokeWidth="40"
                  strokeLinecap="square"
                ></path>
                <path
                  d="M294.5 30.1839C294.5 30.1839 241.137 133.38 276 207.97C297.5 253.97 349.771 257.47 349.771 257.47C428.889 257.47 451.946 179.599 426.5 138.97C403.903 102.888 303 212.97 303 212.97"
                  stroke="#0F766E"
                  strokeWidth="40"
                  strokeLinecap="square"
                ></path>
                <path
                  d="M346.879 295.392C348.168 292.95 351.193 292.015 353.635 293.303L384.213 309.441C386.655 310.73 387.59 313.755 386.301 316.197L369.756 347.548C368.467 349.99 365.443 350.925 363 349.636L332.422 333.498C329.98 332.21 329.045 329.185 330.334 326.743L346.879 295.392Z"
                  fill="#0F766E"
                ></path>
                <path
                  d="M377 267.47C377 267.47 364.54 220.888 381.023 206.994C396.241 194.167 446 214.97 446 214.97"
                  stroke="#0F766E"
                  strokeWidth="20"
                ></path>
              </svg>
            </a>
            <nav>
              <a href="features.html">امکانات</a>
              <a href="prices.html">تعرفه‌ها</a>
              <a href="app.html">اپلیکیشن</a>
              <a href="blog.html">بلاگ</a>
              <a href="contact.html">تماس با ما</a>
            </nav>
            <a className="panel" href="login.html">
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
                className="lucide lucide-layout-grid"
              >
                <rect width="7" height="7" x="3" y="3" rx="1"></rect>
                <rect width="7" height="7" x="14" y="3" rx="1"></rect>
                <rect width="7" height="7" x="14" y="14" rx="1"></rect>
                <rect width="7" height="7" x="3" y="14" rx="1"></rect>
              </svg>
              پنل کاربری
            </a>
          </div>
        </header>
        <section className="hero">
          <div className="hl">
            <span className="eyebrow">
              <i></i>همه شبکه‌های اجتماعی، یک میز کار
            </span>
            <h1>
              از انتشار محتوا تا دایرکت هوشمند
              <span>پلتفرم کامل مدیریت شبکه‌های اجتماعی</span>
            </h1>
            <p>
              کاربان انتشار محتوا، صندوق پیام‌ها، مدیریت کامنت‌ها، پاسخ خودکار و
              همکاری تیمی را در یک داشبورد کنار هم می‌آورد تا کار روزانه
              شبکه‌های اجتماعی منظم و قابل پیگیری شود.
            </p>
            <div className="btns">
              <a className="btn" href="login.html">
                شروع رایگان{" "}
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
                  className="lucide lucide-arrow-left"
                >
                  <path d="m12 19-7-7 7-7"></path>
                  <path d="M19 12H5"></path>
                </svg>
              </a>
              <a className="btn o" href="features.html">
                مشاهده امکانات
              </a>
            </div>
            <div className="pts">
              <span>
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
                  className="lucide lucide-check"
                >
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                بدون دریافت پسورد
              </span>
              <span>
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
                  className="lucide lucide-check"
                >
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                اتصال از طریق API رسمی
              </span>
              <span>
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
                  className="lucide lucide-check"
                >
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                دسترسی‌های قابل کنترل
              </span>
            </div>
          </div>
          <div className="vis">
            <svg
              className="wm"
              xmlns="http://www.w3.org/2000/svg"
              width="192"
              height="300"
              viewBox="242 -2 227 355"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M438.965 27.7125L355 83.204"
                stroke="#DCEFEC"
                strokeWidth="40"
                strokeLinecap="square"
              ></path>
              <path
                d="M294.5 30.1839C294.5 30.1839 241.137 133.38 276 207.97C297.5 253.97 349.771 257.47 349.771 257.47C428.889 257.47 451.946 179.599 426.5 138.97C403.903 102.888 303 212.97 303 212.97"
                stroke="#DCEFEC"
                strokeWidth="40"
                strokeLinecap="square"
              ></path>
              <path
                d="M346.879 295.392C348.168 292.95 351.193 292.015 353.635 293.303L384.213 309.441C386.655 310.73 387.59 313.755 386.301 316.197L369.756 347.548C368.467 349.99 365.443 350.925 363 349.636L332.422 333.498C329.98 332.21 329.045 329.185 330.334 326.743L346.879 295.392Z"
                fill="#DCEFEC"
              ></path>
              <path
                d="M377 267.47C377 267.47 364.54 220.888 381.023 206.994C396.241 194.167 446 214.97 446 214.97"
                stroke="#DCEFEC"
                strokeWidth="20"
              ></path>
            </svg>
            <div className="vc cal">
              <h5>
                تقویم محتوا<em>این هفته</em>
              </h5>
              <div className="days">
                <b>ش</b>
                <b className="a">ی</b>
                <b>د</b>
                <b className="l">س</b>
                <b>چ</b>
                <b className="d">پ</b>
                <b>ج</b>
                <b>۱۲</b>
                <b className="a">۱۳</b>
                <b>۱۴</b>
                <b className="l">۱۵</b>
                <b>۱۶</b>
                <b className="d">۱۷</b>
                <b>۱۸</b>
              </div>
            </div>
            <div className="vc dm">
              <div className="who">
                <i>م</i>دایرکت جدید
              </div>
              <div className="bub">سلام، قیمت پلن حرفه‌ای چقدره؟</div>
              <div className="rep">پاسخ خودکار ارسال شد ✓</div>
            </div>
            <div className="vc kpi">
              <span>پیام ورودی امروز</span>
              <b>۵۲</b>
              <div className="mbars">
                <i style={{ height: "40%" }}></i>
                <i style={{ height: "62%" }}></i>
                <i style={{ height: "48%" }}></i>
                <i className="h" style={{ height: "100%" }}></i>
                <i style={{ height: "70%" }}></i>
                <i style={{ height: "54%" }}></i>
              </div>
            </div>
            <div className="vc sch">
              <span className="ic">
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
                  className="lucide lucide-calendar"
                >
                  <path d="M8 2v4"></path>
                  <path d="M16 2v4"></path>
                  <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                  <path d="M3 10h18"></path>
                </svg>
              </span>
              <div>
                <b>محتوا زمان‌بندی شد</b>
                <small>سه‌شنبه، ۹:۰۰</small>
              </div>
            </div>
          </div>
        </section>
        <section className="strip">
          <div>
            <span className="ic">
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
            </span>
            <div>
              <h3>انتشار محتوا</h3>
              <p>زمان‌بندی پست، استوری، ریلز و ویدیو در چند شبکه اجتماعی</p>
            </div>
          </div>
          <div>
            <span className="ic">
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
                className="lucide lucide-message-square-text"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                <path d="M13 8H7"></path>
                <path d="M17 12H7"></path>
              </svg>
            </span>
            <div>
              <h3>پاسخ هوشمند</h3>
              <p>دایرکت، کامنت و پاسخ خودکار با سناریوهای قابل تنظیم</p>
            </div>
          </div>
          <div>
            <span className="ic">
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
            </span>
            <div>
              <h3>صندوق پیام‌ها</h3>
              <p>مدیریت دایرکت و پیام‌ها در یک صندوق مشترک و منظم</p>
            </div>
          </div>
          <div>
            <span className="ic">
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
            </span>
            <div>
              <h3>مدیریت تیمی</h3>
              <p>تعریف نقش، تقسیم کار و پیگیری عملکرد اعضای تیم‌ها</p>
            </div>
          </div>
        </section>
        <section className="sec">
          <span className="kicker">پلتفرم‌های پشتیبانی‌شده</span>
          <h2>مدیریت همه اکانت‌ها در یک داشبورد</h2>
          <p>
            شبکه‌های اجتماعی و پیام‌رسان‌های اصلی را در یک داشبورد مدیریت کنید؛
            از انتشار محتوا تا پاسخ به پیام‌ها و کامنت‌ها.
          </p>
          <div id="soc" className="soc14">
            <a href="telegram.html" aria-label="تلگرام">
              <span className="pi">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#173632"
                >
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                </svg>
              </span>
              تلگرام
            </a>
            <a href="rubika.html" aria-label="روبیکا">
              <span className="pi">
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
                  className="lucide lucide-box"
                  style={{ color: "#173632" }}
                >
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
                  <path d="m3.3 7 8.7 5 8.7-5"></path>
                  <path d="M12 22V12"></path>
                </svg>
              </span>
              روبیکا
            </a>
            <a href="facebook.html" aria-label="فیس‌بوک">
              <span className="pi">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#173632"
                >
                  <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"></path>
                </svg>
              </span>
              فیس‌بوک
            </a>
            <a href="twitter.html" aria-label="ایکس (توییتر)">
              <span className="pi">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#173632"
                >
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path>
                </svg>
              </span>
              ایکس (توییتر)
            </a>
            <a href="linkedin.html" aria-label="لینکدین">
              <span className="pi">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#173632"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                </svg>
              </span>
              لینکدین
            </a>
            <a href="tumblr.html" aria-label="تامبلر">
              <span className="pi">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#173632"
                >
                  <path d="M14.563 24c-5.093 0-7.031-3.756-7.031-6.411V9.747H5.116V6.648c3.63-1.313 4.512-4.596 4.71-6.469C9.84.051 9.941 0 9.999 0h3.517v6.114h4.801v3.633h-4.82v7.47c.016 1.001.375 2.371 2.207 2.371h.09c.631-.02 1.486-.205 1.936-.419l1.156 3.425c-.436.636-2.4 1.374-4.156 1.404h-.178l.011.002z"></path>
                </svg>
              </span>
              تامبلر
            </a>
            <a href="pinterest.html" aria-label="پینترست">
              <span className="pi">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#173632"
                >
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"></path>
                </svg>
              </span>
              پینترست
            </a>
            <a href="instagram.html" aria-label="اینستاگرام">
              <span className="pi">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#173632"
                >
                  <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"></path>
                </svg>
              </span>
              اینستاگرام
            </a>
            <a href="youtube.html" aria-label="یوتیوب">
              <span className="pi">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#173632"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
                </svg>
              </span>
              یوتیوب
            </a>
            <a href="tiktok.html" aria-label="تیک‌تاک">
              <span className="pi">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#173632"
                >
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"></path>
                </svg>
              </span>
              تیک‌تاک
            </a>
            <a href="aparat.html" aria-label="آپارات">
              <span className="pi">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#173632"
                  strokeWidth="2.6"
                >
                  <circle cx="8" cy="8" r="3.6"></circle>
                  <circle cx="16" cy="8" r="3.6"></circle>
                  <circle cx="8" cy="16" r="3.6"></circle>
                  <circle cx="16" cy="16" r="3.6"></circle>
                </svg>
              </span>
              آپارات
            </a>
            <a href="bale.html" aria-label="بله">
              <span className="pi">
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
                  className="lucide lucide-shield-check"
                  style={{ color: "#173632" }}
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
              </span>
              بله
            </a>
            <a href="gap.html" aria-label="گپ">
              <span className="pi">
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
                  className="lucide lucide-message-circle-more"
                  style={{ color: "#173632" }}
                >
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
                  <path d="M8 12h.01"></path>
                  <path d="M12 12h.01"></path>
                  <path d="M16 12h.01"></path>
                </svg>
              </span>
              گپ
            </a>
            <a href="eitaa.html" aria-label="ایتا">
              <span className="pi">
                <span
                  style={{
                    background: "#173632",
                    color: "#fff",
                    borderRadius: "6px",
                    width: "17px",
                    height: "17px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "900",
                    fontSize: "12px",
                    lineHeight: "1",
                  }}
                >
                  e
                </span>
              </span>
              ایتا
            </a>
          </div>
        </section>
        <section className="sec">
          <span className="kicker">برای چه کسانی؟</span>
          <h2>کاربان برای تیم‌ها و کسب‌وکارها</h2>
          <p>
            از مدیریت یک صفحه تا هماهنگی چند برند، کاربان کار روزانه شبکه‌های
            اجتماعی را برای مدیران شبکه‌های اجتماعی، اینفلوئنسرها، شرکت‌ها و
            آژانس‌ها ساده‌تر و قابل پیگیری‌تر می‌کند.
          </p>
          <div className="team">
            <div>
              <span className="ic">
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
                  className="lucide lucide-user"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </span>
              <h4>مدیر شبکه‌های اجتماعی</h4>
              <p>
                انتشار منظم، پاسخ سریع به پیام‌ها و گزارش‌های کاربردی، مدیریت
                چند اکانت اجتماعی را دقیق‌تر و قابل کنترل‌تر می‌کند.
              </p>
            </div>
            <div>
              <span className="ic">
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
                  className="lucide lucide-store"
                >
                  <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"></path>
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                  <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"></path>
                  <path d="M2 7h20"></path>
                  <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"></path>
                </svg>
              </span>
              <h4>صاحب کسب‌وکار</h4>
              <p>
                حضور منظم در شبکه‌های اجتماعی، معرفی محصول، پاسخ به مشتری و
                پیگیری فروش آنلاین را سریع‌تر و حرفه‌ای‌تر می‌کند.
              </p>
            </div>
            <div>
              <span className="ic">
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
                  className="lucide lucide-pen-line"
                >
                  <path d="M12 20h9"></path>
                  <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"></path>
                </svg>
              </span>
              <h4>تولیدکننده محتوا</h4>
              <p>
                تقویم محتوایی، زمان‌بندی انتشار و ابزارهای تعامل کمک می‌کنند
                ایده، تولید و انتشار محتوا پیوسته‌تر پیش برود.
              </p>
            </div>
            <div>
              <span className="ic">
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
              </span>
              <h4>آژانس یا فریلنسر</h4>
              <p>
                مدیریت چند مشتری، سطح دسترسی اعضای تیم و گزارش‌گیری از یک
                داشبورد، اجرای پروژه‌های آژانسی را منظم‌تر می‌کند.
              </p>
            </div>
          </div>
        </section>
        <section className="sec">
          <span className="kicker">میز کار یکپارچه</span>
          <h2>میز کار یکپارچه شبکه‌های اجتماعی</h2>
          <p>
            انتشار محتوا، مدیریت پیام‌ها و کامنت‌ها، پاسخ هوشمند و تحلیل عملکرد
            در کاربان کنار هم قرار می‌گیرند.
          </p>
          <div className="bento">
            <div className="card big">
              <div className="bn">
                <div className="tag">
                  <span className="ic">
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
                      className="lucide lucide-message-square-text"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      <path d="M13 8H7"></path>
                      <path d="M17 12H7"></path>
                    </svg>
                  </span>
                  پاسخ هوشمند
                </div>
                <h3>دایرکت هوشمند و پاسخ اتوماتیک</h3>
                <p>
                  دایرکت هوشمند اینستاگرام و پاسخ اتوماتیک کاربان، پیام‌ها و
                  کامنت‌های پرتکرار را در اینستاگرام، تلگرام و فیس‌بوک بر اساس
                  سناریوهای تعریف‌شده پاسخ می‌دهد.
                </p>
                <div className="chips">
                  <b>پاسخ خودکار به دایرکت و کامنت</b>
                  <b>ویترین ساز</b>
                  <b>فرم ساز</b>
                  <b>پیام یادآوری</b>
                  <b>ساخت منو</b>
                  <b>شرط فالو</b>
                  <b>خروجی از داده‌ها</b>
                </div>
              </div>
              <div className="mock">
                <div className="mini">
                  <span>
                    <span
                      style={{
                        background: "#173632",
                        color: "#fff",
                        borderRadius: "12px",
                        padding: "0 10px",
                        marginInlineEnd: "8px",
                      }}
                    >
                      جدید
                    </span>
                  </span>
                  <span>
                    دایرکت جدید
                    <div className="bar" style={{ width: "100px" }}></div>
                  </span>
                </div>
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
                  className="lucide lucide-zap"
                  style={{ color: "#0F766E" }}
                >
                  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                </svg>
                <div className="mini">
                  <span style={{ color: "#0F766E" }}>●</span>
                  <span>
                    پاسخ خودکار<small>ارسال شد</small>
                  </span>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="mock">
                <div className="mini">
                  <span>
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
                      className="lucide lucide-calendar"
                      style={{ color: "var(--p)" }}
                    >
                      <path d="M8 2v4"></path>
                      <path d="M16 2v4"></path>
                      <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                      <path d="M3 10h18"></path>
                    </svg>
                  </span>
                  <span>
                    محتوا زمان‌بندی شد.<small>سه‌شنبه، ۹:۰۰</small>
                  </span>
                </div>
              </div>
              <div className="bn">
                <div className="tag">
                  <span className="ic">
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
                  </span>
                  انتشار محتوا
                </div>
                <h3>زمان‌بندی و انتشار منظم محتوا</h3>
                <p>
                  پست، استوری، ویدیو، فایل و ریلز برای چند شبکه اجتماعی در تقویم
                  محتوایی کاربان برنامه‌ریزی و منتشر می‌شود.
                </p>
              </div>
            </div>
            <div className="card">
              <div
                className="mock"
                style={{ flexDirection: "column", gap: "8px" }}
              >
                <div className="mini">
                  <span style={{ color: "#0F766E" }}>۴</span>
                  <span>
                    کامنت تازه<small>منتظر پاسخ تیم</small>
                  </span>
                </div>
                <div className="mini">
                  <span style={{ color: "#0F766E" }}>۸</span>
                  <span>
                    پاسخ داده نشده<small>اولویت پیگیری</small>
                  </span>
                </div>
              </div>
              <div className="bn">
                <div className="tag">
                  <span className="ic">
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
                  </span>
                  مدیریت کامنت
                </div>
                <h3>مدیریت کامنت‌های شبکه‌های اجتماعی</h3>
                <p>
                  همه کامنت‌ها در یک صفحه دیده می‌شوند تا پاسخ‌گویی، دسته‌بندی،
                  برچسب‌گذاری و پیگیری گفتگوها به نظم بیشتری انجام شود.
                </p>
              </div>
            </div>
            <div className="card" style={{ borderColor: "var(--p)" }}>
              <div className="mock">
                <div className="mini" style={{ display: "block" }}>
                  <span>
                    پیام‌های ورودی{" "}
                    <b style={{ float: "left", color: "var(--p)" }}>۵۲</b>
                  </span>
                  <div className="bar"></div>
                  <div className="bar"></div>
                </div>
              </div>
              <div className="bn">
                <div className="tag">
                  <span className="ic">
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
                  </span>
                  صندوق پیام‌ها
                </div>
                <h3>صندوق پیام‌ها و گفتگوها</h3>
                <p>
                  دایرکت‌ها و پیام‌های شبکه‌های اجتماعی در یک صندوق مشترک جمع
                  می‌شوند تا پیگیری مکالمه‌ها، دسته‌بندی و پاسخ تیمی منظم‌تر
                  انجام شود.
                </p>
              </div>
            </div>
            <div className="card">
              <div className="mock">
                <div className="mini" style={{ display: "block" }}>
                  <span>دستیار محتوا</span>
                  <div className="bar"></div>
                  <div className="bar"></div>
                  <div className="bar" style={{ width: "60%" }}></div>
                </div>
              </div>
              <div className="bn">
                <div className="tag">
                  <span className="ic">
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
                      className="lucide lucide-sparkles"
                    >
                      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
                      <path d="M20 3v4"></path>
                      <path d="M22 5h-4"></path>
                      <path d="M4 17v2"></path>
                      <path d="M5 18H3"></path>
                    </svg>
                  </span>
                  هوش مصنوعی
                </div>
                <h3>دستیار هوش مصنوعی (AI)</h3>
                <p>
                  پیشنهاد متن، ایده محتوا، هشتگ مرتبط و پاسخ‌های سریع با کمک هوش
                  مصنوعی به جریان روزانه تولید محتوا و مدیریت پیام‌ها اضافه
                  می‌شود.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec">
          <span className="kicker">امکانات بیشتر</span>
          <h2>امکانات تکمیلی برای مدیریت دقیق‌تر</h2>
          <p>
            این ابزارها کنار انتشار و زمان‌بندی محتوا، مدیریت پیام‌ها و تحلیل
            شبکه‌های اجتماعی قرار می‌گیرند تا کار روزانه تیم‌ها منظم‌تر و قابل
            اندازه‌گیری‌تر شود.
          </p>
          <div className="fg" id="fg">
            <div className="card">
              <span className="ic">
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
              </span>
              <h4>تیم و سطح دسترسی</h4>
              <p>
                هر عضو تیم بر اساس نقش خود به بخش‌های لازم دسترسی دارد و مدیریت
                چند نفره اکانت‌ها شفاف‌تر می‌شود.
              </p>
            </div>
            <div className="card">
              <span className="ic">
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
              </span>
              <h4>انتشار انواع محتوا</h4>
              <p>
                متن، عکس، ویدیو، استوری، گالری، فایل و ریلز در یک تقویم محتوا
                برنامه‌ریزی و در زمان مشخص منتشر می‌شوند.
              </p>
            </div>
            <div className="card">
              <span className="ic">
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
                  className="lucide lucide-hash"
                >
                  <line x1="4" x2="20" y1="9" y2="9"></line>
                  <line x1="4" x2="20" y1="15" y2="15"></line>
                  <line x1="10" x2="8" y1="3" y2="21"></line>
                  <line x1="16" x2="14" y1="3" y2="21"></line>
                </svg>
              </span>
              <h4>هشتگ‌های مرتبط با محتوا</h4>
              <p>
                پیشنهاد هشتگ بر اساس موضوع محتوا، آماده‌سازی پست‌ها را سریع‌تر و
                هدفمندتر می‌کند.
              </p>
            </div>
            <div className="card">
              <span className="ic">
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
                  className="lucide lucide-download"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" x2="12" y1="15" y2="3"></line>
                </svg>
              </span>
              <h4>خروجی کامنت و دایرکت</h4>
              <p>
                کامنت‌ها و دایرکت‌ها به صورت فایل خروجی در دسترس هستند و برای
                تحلیل کمپین یا پیگیری مشتری قابل استفاده‌اند.
              </p>
            </div>
            <div className="card">
              <span className="ic">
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
                  className="lucide lucide-repeat"
                >
                  <path d="m17 2 4 4-4 4"></path>
                  <path d="M3 11v-1a4 4 0 0 1 4-4h14"></path>
                  <path d="m7 22-4-4 4-4"></path>
                  <path d="M21 13v1a4 4 0 0 1-4 4H3"></path>
                </svg>
              </span>
              <h4>پست‌های تکرارشونده</h4>
              <p>
                محتواهای دوره‌ای در بازه‌های مشخص دوباره منتشر می‌شوند و تقویم
                محتوا برای کمپین‌های تکراری آماده می‌ماند.
              </p>
            </div>
            <div className="card">
              <span className="ic">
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
                  className="lucide lucide-clock"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </span>
              <h4>حذف زمان‌دار محتوا</h4>
              <p>
                برای محتواهای موقت، زمان حذف از قبل مشخص می‌شود و پست پس از
                پایان بازه نمایش به صورت خودکار برداشته می‌شود.
              </p>
            </div>
            <div className="card">
              <span className="ic">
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
              </span>
              <h4>تقویم محتوایی شمسی</h4>
              <p>
                مناسبت‌های ملی و بین‌المللی کنار پست‌های زمان‌بندی‌شده نمایش
                داده می‌شوند و برنامه‌ریزی محتوایی دقیق‌تر می‌شود.
              </p>
            </div>
            <div className="card">
              <span className="ic">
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
                  className="lucide lucide-tags"
                >
                  <path d="m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"></path>
                  <path d="M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"></path>
                  <circle cx="6.5" cy="9.5" r=".5" fill="currentColor"></circle>
                </svg>
              </span>
              <h4>برچسب‌گذاری و دسته‌بندی</h4>
              <p>
                محتوا، کامنت و دایرکت با برچسب‌های مشخص دسته‌بندی می‌شوند و
                جست‌وجو و پیگیری آن‌ها ساده‌تر است.
              </p>
            </div>
            <div className="card">
              <span className="ic">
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
                  className="lucide lucide-ellipsis"
                >
                  <circle cx="12" cy="12" r="1"></circle>
                  <circle cx="19" cy="12" r="1"></circle>
                  <circle cx="5" cy="12" r="1"></circle>
                </svg>
              </span>
              <h4>قابلیت‌های بیشتر</h4>
              <p>
                مجموعه قابلیت‌های کاربان برای پوشش نیازهای متنوع مدیریت شبکه‌های
                اجتماعی، انتشار محتوا و پاسخ‌گویی تیمی توسعه پیدا کرده است.
              </p>
              <a className="more" href="features.html">
                جزئیات بیشتر{" "}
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
                  className="lucide lucide-arrow-left"
                >
                  <path d="m12 19-7-7 7-7"></path>
                  <path d="M19 12H5"></path>
                </svg>
              </a>
            </div>
          </div>
          <div className="card wide">
            <div>
              <h3 style={{ fontSize: "20px", fontWeight: "800" }}>
                هماهنگ با ابزارهای روزمره تیم
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--mu)",
                  margin: "6px 0",
                }}
              >
                ادغام با سرویس‌هایی مثل OneDrive، Dropbox، ChatGPT و Google
                Drive باعث می‌شود فایل‌ها، لینک‌ها، تصویرها و محتوای کمکی کنار
                جریان انتشار و مدیریت محتوا در دسترس تیم باشد.
              </p>
              <a className="more" href="integrations.html">
                جزئیات بیشتر{" "}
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
                  className="lucide lucide-arrow-left"
                >
                  <path d="m12 19-7-7 7-7"></path>
                  <path d="M19 12H5"></path>
                </svg>
              </a>
            </div>
            <div className="tiles">
              <i>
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
                  className="lucide lucide-hard-drive"
                >
                  <line x1="22" x2="2" y1="12" y2="12"></line>
                  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>
                  <line x1="6" x2="6.01" y1="16" y2="16"></line>
                  <line x1="10" x2="10.01" y1="16" y2="16"></line>
                </svg>
              </i>
              <i>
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
                  className="lucide lucide-cloud"
                >
                  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path>
                </svg>
              </i>
              <i>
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
                  className="lucide lucide-image"
                >
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
                  <circle cx="9" cy="9" r="2"></circle>
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
                </svg>
              </i>
              <i>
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
                  className="lucide lucide-box"
                >
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
                  <path d="m3.3 7 8.7 5 8.7-5"></path>
                  <path d="M12 22V12"></path>
                </svg>
              </i>
              <i>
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
                  className="lucide lucide-bot"
                >
                  <path d="M12 8V4H8"></path>
                  <rect width="16" height="12" x="4" y="8" rx="2"></rect>
                  <path d="M2 14h2"></path>
                  <path d="M20 14h2"></path>
                  <path d="M15 13v2"></path>
                  <path d="M9 13v2"></path>
                </svg>
              </i>
            </div>
          </div>
        </section>
        <section className="secure">
          <span className="kicker">اتصال امن</span>
          <h2 style={{ fontSize: "34px", fontWeight: "900" }}>
            اتصال امن اکانت‌های شبکه اجتماعی
          </h2>
          <p style={{ color: "var(--mu)", margin: "6px 0 20px" }}>
            اکانت‌های شبکه‌های اجتماعی با روش‌های رسمی و امن به کاربان متصل
            می‌شوند؛ بدون نیاز به دریافت پسورد و مطابق دسترسی‌های تاییدشده هر
            پلتفرم.
          </p>
          <div className="chips">
            <b>بدون دریافت پسورد</b>
            <b>اتصال از طریق API رسمی</b>
            <b>دسترسی‌های قابل کنترل</b>
          </div>
          <div className="tm">
            <div className="card">
              <b>سناریوی کاربردی</b>فروشگاه آنلاین
              <hr />
              پرسش‌های تکراری درباره قیمت و موجودی در دایرکت، با سناریوی پاسخ
              خودکار جواب داده می‌شود و فقط گفتگوهای مهم به اپراتور می‌رسد.
            </div>
            <div className="card">
              <b>سناریوی کاربردی</b>تیم تولید محتوا
              <hr />
              پست‌های هفته در تقویم محتوایی شمسی چیده می‌شود و انتشار هم‌زمان در
              تلگرام، اینستاگرام و لینکدین بدون جابه‌جایی بین ابزارها انجام
              می‌شود.
            </div>
            <div className="card">
              <b>سناریوی کاربردی</b>آژانس شبکه‌های اجتماعی
              <hr />
              هر مشتری اکانت‌ها و اعضای تیم جداگانه دارد؛ سطح دسترسی مشخص است و
              گزارش کار هر برند در یک داشبورد دیده می‌شود.
            </div>
          </div>
        </section>
        <section className="cta">
          <h2>مدیریت شبکه‌های اجتماعی را از همین‌جا شروع کنید</h2>
          <p>
            انتشار محتوا، صندوق پیام‌ها، مدیریت کامنت‌ها، پاسخ خودکار و همکاری
            تیمی را در یک داشبورد کنار هم بیاورید و کار روزانه شبکه‌های اجتماعی
            را قابل پیگیری‌تر جلو ببرید.
          </p>
          <a className="btn w" href="register.html">
            ساخت حساب{" "}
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
              className="lucide lucide-arrow-left"
            >
              <path d="m12 19-7-7 7-7"></path>
              <path d="M19 12H5"></path>
            </svg>
          </a>
        </section>
        <div className="fbox">
          <footer>
            <div>
              <a className="logo" href="index.html" aria-label="کاربان">
                <svg
                  className="lg"
                  xmlns="http://www.w3.org/2000/svg"
                  width="73"
                  height="55"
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
              <p>
                کاربان پلتفرم مدیریت شبکه‌های اجتماعی برای زمان‌بندی و انتشار
                محتوا، مدیریت دایرکت و کامنت، پاسخ خودکار و همکاری تیمی است.
              </p>
              <div className="soc">
                <i>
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
                </i>
                <i>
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
                </i>
                <i>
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
                    className="lucide lucide-twitter"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </i>
                <i>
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
                </i>
              </div>
            </div>
            <div>
              <h5>قابلیت‌ها</h5>
              <a href="feature.html?id=publish">زمان‌بندی و انتشار محتوا</a>
              <a href="feature.html?id=smart">پاسخ هوشمند تلگرام</a>
              <a href="feature.html?id=smart">دایرکت هوشمند اینستاگرام</a>
              <a href="features.html">همه امکانات کاربان</a>
            </div>
            <div>
              <h5>آشنایی با ما</h5>
              <a href="prices.html">تعرفه‌ها</a>
              <a href="about.html">درباره ما</a>
              <a href="privacy.html">حریم خصوصی</a>
              <a href="prices.html#faq">سوالات متداول</a>
            </div>
            <div>
              <h5>منابع</h5>
              <a href="app.html">اپلیکیشن</a>
              <a href="integrations.html">ادغام با ابزارها</a>
              <a href="blog.html">بلاگ</a>
              <a href="developers.html">توسعه‌دهندگان</a>
            </div>
            <div>
              <h5>بیشتر</h5>
              <a href="contact.html">تماس با ما</a>
              <a href="terms.html">قوانین و مقررات</a>
              <a href="jobs.html">فرصت‌های شغلی</a>
            </div>
          </footer>
          <div className="copy">© تمام حقوق برای کاربان محفوظ است.</div>
        </div>
      </div>
      <a
        className="tg"
        href="https://t.me/karban"
        target="_blank"
        rel="noopener"
      >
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
        پشتیبانی تلگرام
      </a>
    </div>
  );
}

export default Home;
