import type { Metadata } from 'next';
import { COMPANY, SUPPORT_EMAIL } from '@/lib/legal';

export const metadata: Metadata = { title: 'Privacy policy' };

export default function Privacy() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p className="text-sm text-muted">Last updated 30 November 2026</p>
      <p>TillMate is a till (point of sale) and back-office system for independent UK shops. This policy explains what
        personal data TillMate handles, why, and your rights under UK GDPR. {COMPANY} runs TillMate.</p>

      <h2>Who is responsible</h2>
      <p>For the shop’s own records (its staff, sales and suppliers) the <b>shop is the data controller</b> and {COMPANY} is its
        data processor. For the shop owner’s account and billing, {COMPANY} is the controller. Contact: <a className="text-brand underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>

      <h2>What we hold</h2>
      <ul>
        <li><b>Account:</b> name, email address and a scrambled (hashed) password of shop owners and managers.</li>
        <li><b>Staff:</b> names, role, the branches they work at, and a hashed till PIN. Optional: email and contract type.</li>
        <li><b>Sales:</b> items, prices, VAT, payment method, the staff member who served, and age-check results (pass or
          refuse only — we do not store ID documents). Card payments store only the card brand and last four digits.</li>
        <li><b>Purchasing:</b> supplier details and photos or PDFs of supplier invoices you upload.</li>
        <li><b>Device:</b> a random device identifier for each paired till.</li>
      </ul>
      <p>The till app does not track you, show adverts, or collect location, contacts, photos or health data.</p>

      <h2>Why we use it</h2>
      <ul>
        <li>To run the shop’s till, stock, purchasing and reports (contract).</li>
        <li>To keep records the law requires, such as VAT and Challenge 25 checks (legal obligation).</li>
        <li>To keep the service secure, for example locking repeated wrong passwords or PINs (legitimate interests).</li>
      </ul>

      <h2>Who else sees it</h2>
      <ul>
        <li>Our hosting provider, on servers in the United Kingdom.</li>
        <li>Anthropic, only when you upload a supplier invoice, to read the invoice text. Invoices are not used to train models.</li>
        <li>Suppliers, only when you choose to email them an order.</li>
      </ul>
      <p>We never sell personal data.</p>

      <h2>How long we keep it</h2>
      <p>Sales and VAT records: 6 years (HMRC). Everything else: while the shop uses TillMate, then deleted within 90 days of the
        account closing, unless the law requires longer.</p>

      <h2>Your rights</h2>
      <p>You can ask to see, correct, export or delete your data, or object to how we use it. Staff and customers of a shop should
        ask the shop first. Email <a className="text-brand underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. If you are not happy with our answer,
        you can complain to the Information Commissioner’s Office (ico.org.uk).</p>
    </>
  );
}
