document.body.insertAdjacentHTML("beforeend", `<div class="mail-overlay" id="mailOverlay" onclick="if(event.target===this)closeMailModal()" role="dialog" aria-modal="true" aria-labelledby="mailTitle">
  <div class="mail-modal">
    <button type="button" class="mail-close" onclick="closeMailModal()" aria-label="Fermer">✕</button>
    <h3 id="mailTitle"><span class="en">Send me a message</span><span class="fr">M'envoyer un message</span></h3>
    <div class="mail-to">
      <span class="en">To:</span><span class="fr">À :</span>
      <strong>contact@hocine.ca</strong>
      <button type="button" class="mail-copy" id="mailCopyBtn" onclick="copyMailAddress()"><span class="en">Copy</span><span class="fr">Copier</span></button>
    </div>
    <form id="mailForm" onsubmit="sendMail(event)">
      <div class="mail-field">
        <label for="mailName"><span class="en">Your name</span><span class="fr">Votre nom</span></label>
        <input id="mailName" type="text" required autocomplete="name">
      </div>
      <div class="mail-field">
        <label for="mailEmail"><span class="en">Your email</span><span class="fr">Votre courriel</span></label>
        <input id="mailEmail" type="email" required autocomplete="email" placeholder="nom@exemple.com">
      </div>
      <div class="mail-field">
        <label for="mailSubject"><span class="en">Subject</span><span class="fr">Sujet</span></label>
        <input id="mailSubject" type="text" required>
      </div>
      <div class="mail-field">
        <label for="mailMessage"><span class="en">Message</span><span class="fr">Message</span></label>
        <textarea id="mailMessage" required></textarea>
      </div>
      <input type="text" id="mailHoney" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
      <div class="mail-status" id="mailStatus" role="status" aria-live="polite"></div>
      <div class="mail-actions">
        <button type="button" class="btn-outline" onclick="closeMailModal()"><span class="en">Cancel</span><span class="fr">Annuler</span></button>
        <button type="submit" class="btn-primary" id="mailSendBtn"><span class="en">✉ Send</span><span class="fr">✉ Envoyer</span></button>
      </div>
    </form>

  </div>
</div>`);

var MAIL_TO = 'contact@hocine.ca';
function openMailModal(e) {
  if (e) e.preventDefault();
  document.getElementById('mailOverlay').classList.add('open');
  var st = document.getElementById('mailStatus'); st.className = 'mail-status'; st.innerHTML = '';
  document.body.style.overflow = 'hidden';
  setTimeout(function(){ document.getElementById('mailName').focus(); }, 50);
}
function closeMailModal() {
  document.getElementById('mailOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function setMailStatus(type, en, fr) {
  var el = document.getElementById('mailStatus');
  el.className = 'mail-status ' + type;
  el.innerHTML = '<span class="en">' + en + '</span><span class="fr">' + fr + '</span>';
}
async function sendMail(e) {
  e.preventDefault();
  if (document.getElementById('mailHoney').value) return; // anti-spam
  var btn = document.getElementById('mailSendBtn');
  var name = document.getElementById('mailName').value.trim();
  var email = document.getElementById('mailEmail').value.trim();
  var subject = document.getElementById('mailSubject').value.trim();
  var message = document.getElementById('mailMessage').value.trim();
  btn.disabled = true;
  setMailStatus('pending', 'Sending…', 'Envoi en cours…');
  try {
    var res = await fetch('https://formsubmit.co/ajax/' + MAIL_TO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message,
        _subject: '[hocine.ca] ' + subject,
        _replyto: email,
        _template: 'table',
        _captcha: 'false'
      })
    });
    var data = await res.json().catch(function(){ return {}; });
    if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || res.status);
    setMailStatus('ok', '✓ Message sent. Thank you, I will get back to you soon.', '✓ Message envoyé. Merci, je vous réponds rapidement.');
    document.getElementById('mailForm').reset();
    setTimeout(closeMailModal, 2500);
  } catch (err) {
    console.error('Envoi du courriel :', err);
    setMailStatus('error',
      'Sending failed. You can write directly to <a href="mailto:' + MAIL_TO + '">' + MAIL_TO + '</a>.',
      'L\'envoi a échoué. Vous pouvez écrire directement à <a href="mailto:' + MAIL_TO + '">' + MAIL_TO + '</a>.');
  } finally {
    btn.disabled = false;
  }
}
function copyMailAddress() {
  var btn = document.getElementById('mailCopyBtn');
  var done = function(){ var o = btn.innerHTML; btn.textContent = '✓'; setTimeout(function(){ btn.innerHTML = o; }, 1500); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(MAIL_TO).then(done, function(){});
  }
}
document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeMailModal(); });
