import { Navigate, Route, Routes } from "react-router-dom";

import About from "./pages/about";
import Blog from "./pages/blog";
import Contact from "./pages/contact";
import Features from "./pages/features";
import Feature from "./pages/feature";
import Home from "./pages/home";
import Login from "./pages/Login.jsx";
import Prices from "./pages/prices";
import Register from "./pages/register";
import PageNotFound from "./pages/404";
import Application from "./pages/application";
import Article from "./pages/article";
import Bale from "./pages/bale";
import Dashboard from "./pages/dashboard";
import Developers from "./pages/developers";
import Eitaa from "./pages/eitaa";
import Facebook from "./pages/facebook";
import ForgottenPass from "./pages/forgotPass";
import Gap from "./pages/gap";
import Inbox from "./pages/inbox";
import Instagram from "./pages/instagram";
import Integrations from "./pages/integrations";
import Jobs from "./pages/jobs";
import LinkedIn from "./pages/linkedin";
import Pinterest from "./pages/pinterest";
import Privacy from "./pages/privacy";
import Rubika from "./pages/rubika";
import Telegram from "./pages/telegram";
import Terms from "./pages/terms";
import TikTok from "./pages/tiktok";
import Tumblr from "./pages/tumblr";
import Twitter from "./pages/twitter";
import Youtube from "./pages/youtube";
import "../src/styles/App.css";
import Aparat from "./pages/aparat";

function App() {
  return (
    <Routes>
      <Route index element={<Navigate to="/index.html" replace />} />
      <Route path="/index.html" element={<Home />} />
      <Route path="/about.html" element={<About />} />
      <Route path="/blog.html" element={<Blog />} />
      <Route path="/contact.html" element={<Contact />} />
      <Route path="/features.html" element={<Features />} />
      <Route path="/feature.html" element={<Feature />} />
      <Route path="/login.html" element={<Login />} />
      <Route path="/prices.html" element={<Prices />} />
      <Route path="/register.html" element={<Register />} />
      <Route path="/app.html" element={<Application />} />
      <Route path="/aticle.html" element={<Article />} />
      <Route path="/bale.html" element={<Bale />} />
      <Route path="/dashboard.html" element={<Dashboard />} />
      <Route path="/developers.html" element={<Developers />} />
      <Route path="/eitaa.html" element={<Eitaa />} />
      <Route path="/facebook.html" element={<Facebook />} />
      <Route path="/forgot.html" element={<ForgottenPass />} />
      <Route path="/gap.html" element={<Gap />} />
      <Route path="/inbox.html" element={<Inbox />} />
      <Route path="/instagram.html" element={<Instagram />} />
      <Route path="/integrations.html" element={<Integrations />} />
      <Route path="/jobs.html" element={<Jobs />} />
      <Route path="/linkedIn.html" element={<LinkedIn />} />
      <Route path="/pinterest.html" element={<Pinterest />} />
      <Route path="/privacy.html" element={<Privacy />} />
      <Route path="/rubika.html" element={<Rubika />} />
      <Route path="/telegram.html" element={<Telegram />} />
      <Route path="/terms.html" element={<Terms />} />
      <Route path="/tikTok.html" element={<TikTok />} />
      <Route path="/tumblr.html" element={<Tumblr />} />
      <Route path="/twitter.html" element={<Twitter />} />
      <Route path="/youtube.html" element={<Youtube />} />
      <Route path="/aparat.html" element={<Aparat />} />
      <Route path="/*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
