// Exercise state belongs to one browser tab. Each role acts on synthetic data only.
const identity = { created: false, alerted: false, verified: false, referred: false, locked: true };
const mailbox = { approved: false, reader: false, refreshed: false };
const accountActions = {
  create() {
    if (identity.created) return 'Existing ticket SD-09 retrieved. Queue count: 1.';
    identity.created = true;
    for (const button of document.querySelectorAll('#account button:not([data-action="create"])')) button.disabled = false;
    return 'SD-09 open: one clerk blocked, alternate reader available. Minor severity, routine urgency, P3. Desk owns callback.';
  },
  inspect() { return identity.locked ? 'Directory: locked. One reader blocked.' : 'Directory: unlocked.'; },
  unverified() {
    identity.verified = false;
    identity.referred = false;
    return 'Verification incomplete. Hold restoration. Contact the directory-listed callback. Next update in 10 minutes.';
  },
  verify() {
    identity.verified = true;
    return 'Directory-listed callback matched the synthetic role card. Desk logged verification.';
  },
  refer() {
    if (!identity.verified) return 'Referral for verification review only. Unlock withheld.';
    identity.referred = true;
    return 'Desk to identity specialist: verified caller, locked standard account, unlock only. Desk owns the 10-minute update.';
  },
  deadline() {
    if (!identity.locked) return 'Restored; no outstanding lock alert needed.';
    if (identity.alerted) return 'Prior supervisor notification retained. Alert count: 1.';
    identity.alerted = true;
    return 'Supervisor notified for unresolved SD-09 at fictional P3 minute 60. Desk retains ownership.';
  },
  restore() {
    if (!identity.referred || !identity.verified) return 'Blocked: specialist needs verified handoff.';
    identity.locked = false;
    return 'Specialist completed unlock. Account roles unchanged. Robin, please reopen the roster.';
  },
  retest() { return identity.locked ? 'Robin: roster blocked.' : 'Robin: roster opened; Room Cedar confirmed. Close simulated case.'; }
};
const mailActions = {
  approve() { mailbox.approved = true; return 'M-10: manager approved reader only for Jules, Cedar dispatch.'; },
  grant() {
    if (!mailbox.approved) return 'Blocked: inspect manager approval first.';
    mailbox.reader = true;
    return 'Reader assigned. Jules, please check the web mailbox now. Next update in 10 minutes.';
  },
  web() { return mailbox.reader ? 'Web client: Dispatch note 17 opens for Jules.' : 'Web client: access denied.'; },
  desktop() {
    if (!mailbox.reader) return 'Desktop client: access denied.';
    return mailbox.refreshed ? 'Desktop client: Dispatch note 17 opens for Jules.' : 'Desktop client: stale mailbox listing.';
  },
  send() { return 'Send as denied. Reader role lacks sending rights.'; },
  refresh() {
    if (!mailbox.reader) return 'Refresh deferred: confirm access first.';
    mailbox.refreshed = true;
    return 'Desktop listing refreshed; retry the original message.';
  },
  handoff() {
    return 'Incoming desk: M-10 authorizes read only. Reader ' + (mailbox.reader ? 'assigned' : 'pending') +
      '; desktop listing ' + (mailbox.refreshed ? 'refreshed' : 'pending') + '. Confirm the message with Jules; update in 10 minutes.';
  }
};
for (const button of document.querySelectorAll('#account button:not([data-action="create"])')) button.disabled = true;
for (const [id, actions] of Object.entries({account:accountActions, mail:mailActions})) {
  const pane = document.getElementById(id);
  pane.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const row = document.createElement('li');
    row.textContent = actions[button.dataset.action]();
    pane.querySelector('ol').append(row);
  });
}
