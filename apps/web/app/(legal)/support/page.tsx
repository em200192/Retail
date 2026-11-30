import type { Metadata } from 'next';
import { SUPPORT_EMAIL } from '@/lib/legal';

export const metadata: Metadata = { title: 'Support' };

export default function Support() {
  return (
    <>
      <h1>Support</h1>
      <p>Email <a className="text-brand underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and we’ll reply within one working day.
        Tell us your shop name and what you were doing.</p>
      <h2>Setting up the till</h2>
      <ul>
        <li>Sign in to the back office and go to <b>Settings → Tills</b>, then choose <b>Register a till</b>.</li>
        <li>Open the TillMate app on the iPad or tablet and paste the pairing code (it is shown only once).</li>
        <li>Each person signs in on the till with their own 4-digit PIN.</li>
      </ul>
      <h2>Common questions</h2>
      <ul>
        <li><b>The till says offline.</b> Keep selling: sales are saved on the till and sent when the connection is back.</li>
        <li><b>Locked out after wrong PINs.</b> Wait 5 minutes, or ask a manager to set a new PIN in Staff.</li>
        <li><b>Arabic.</b> Switch language at the top of the PIN screen or in Menu. Customer receipts stay in English unless you change it.</li>
      </ul>
    </>
  );
}
