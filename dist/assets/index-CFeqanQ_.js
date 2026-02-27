(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const o of t.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function l(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function i(e){if(e.ep)return;e.ep=!0;const t=l(e);fetch(e.href,t)}})();const c="/assets/logo-BQLzisal.png";document.querySelector("#app").innerHTML=`
<div id="demo-gate" class="gate">
  <div class="gate-card">
    <h2>Protected Demo</h2>
    <p>Enter password to view JMR Fencing demo.</p>
    <form id="gate-form">
      <input id="gate-input" type="password" placeholder="Password" required />
      <button type="submit">Enter</button>
    </form>
    <p id="gate-error" class="gate-error"></p>
  </div>
</div>

<header class="topbar">
  <div class="container top-inner">
    <a class="brand" href="#">
      <img src="${c}" alt="JMR Fencing logo" />
      <div>
        <strong>JMR Fencing</strong>
        <small>Harlingen, TX • Rio Grande Valley</small>
      </div>
    </a>
    <a class="btn call" href="tel:+19560000000">Call Now</a>
  </div>
</header>

<main>
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <p class="kicker">Fence Builds & Repairs</p>
        <h1>Strong Fences. Honest Work. Built for the Valley.</h1>
        <p class="lead">JMR Fencing helps homeowners across Harlingen and the RGV with custom fence builds, repairs, and gate work using materials that hold up in South Texas conditions.</p>
        <div class="actions">
          <a class="btn" href="tel:+19560000000">Call Now</a>
          <a class="btn ghost" href="#quote">Get Free Estimate</a>
        </div>
        <ul class="bullets">
          <li>Local, homeowner-focused service</li>
          <li>Fast quote turnaround</li>
          <li>Rustic style with clean finish options</li>
        </ul>
      </div>
      <aside id="quote" class="quote-card">
        <h2>Request an Estimate</h2>
        <form>
          <input placeholder="Name" required />
          <input placeholder="Phone" required />
          <input placeholder="City" value="Harlingen" />
          <select>
            <option>Fence Build</option>
            <option>Fence Repair</option>
            <option>Gate Work</option>
          </select>
          <textarea rows="4" placeholder="Tell us about your project"></textarea>
          <button type="submit">Send Request</button>
        </form>
        <small>Demo form only.</small>
      </aside>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Services</h2>
      <div class="grid three">
        <article><h3>Wood Privacy Fencing</h3><p>Classic, durable builds with a rustic look.</p></article>
        <article><h3>Fence Repairs</h3><p>Storm damage, leaning posts, and panel replacement.</p></article>
        <article><h3>Custom Gates</h3><p>Walk-through and driveway gate installs/repairs.</p></article>
        <article><h3>Perimeter Fencing</h3><p>Secure boundaries for larger residential lots.</p></article>
        <article><h3>Stain & Finish Options</h3><p>Wood-tone treatments to protect and elevate appearance.</p></article>
        <article><h3>Post/Panel Replacement</h3><p>Targeted fixes without full rebuild costs.</p></article>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container split">
      <div>
        <h2>Service Area</h2>
        <p>Based in Harlingen, serving homeowners across the Rio Grande Valley including San Benito, La Feria, Mercedes, Weslaco, and nearby communities.</p>
      </div>
      <div>
        <h2>Facebook</h2>
        <p>Find us on Facebook: <a target="_blank" rel="noreferrer" href="https://www.facebook.com/search/top?q=JMR%20fencing">JMR fencing</a></p>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="container">
    <p>© <span id="year"></span> JMR Fencing • Harlingen, TX</p>
  </div>
</footer>

<a class="webrgv-badge" href="https://webrgv.com" target="_blank" rel="noopener noreferrer">Powered by WebRGV</a>
`;document.getElementById("year").textContent=new Date().getFullYear();const n=document.getElementById("demo-gate"),d=document.getElementById("gate-form"),p=document.getElementById("gate-input"),u=document.getElementById("gate-error"),s="jmr-demo-auth";localStorage.getItem(s)==="ok"&&n.classList.add("hidden");d.addEventListener("submit",a=>{a.preventDefault(),p.value==="Fence"?(localStorage.setItem(s,"ok"),n.classList.add("hidden")):u.textContent="Wrong password."});
