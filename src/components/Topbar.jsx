import "./Topbar.css";

function Topbar() {
  return (
    <div className="topbar" role="region" aria-label="Top contact bar">
      <div className="container">
        <div className="left">
          📞 +91 8087659549 &nbsp;|&nbsp; ✉️ suscomgroup.sits2018@gmail.com
        </div>
        <div className="right">
          <span>Office: Bhopal</span>
          <a href="#careers">Careers</a>
        </div>
      </div>
    </div>
  );
}

export default Topbar;
