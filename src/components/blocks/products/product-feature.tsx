import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import { CopyButton } from "../copy-button";
import styles from "./product-feature.module.css";

type BadgeTone = "default" | "ok" | "accent";
type CodeWin = { filename?: string; badge?: string; badgeTone?: BadgeTone; copyable?: boolean; code?: string };

export type ProductFeatureBlockProps = {
  mock?: "payments" | "payouts" | "fx" | "accounts";
  anchor?: string;
  kicker?: string;
  heading?: string;
  lead?: string;
  pills?: string[];
  codeWindows?: CodeWin[];
};

function pillClass(tone: BadgeTone | undefined) {
  return cn("pill", tone === "ok" && "ok", tone === "accent" && "acc");
}

function CodeWindow({ win }: { win: CodeWin }) {
  return (
    <div className="code-win">
      <div className="code-head">
        <span className="fname">{win.filename}</span>
        {win.copyable ? (
          <CopyButton value={win.code ?? ""} />
        ) : win.badge ? (
          <span className={pillClass(win.badgeTone)}>{win.badge}</span>
        ) : null}
      </div>
      <pre className="code-body">
        <code>{win.code}</code>
      </pre>
    </div>
  );
}

function SecHead({ kicker, heading, lead }: { kicker?: string; heading?: string; lead?: string }) {
  return (
    <Reveal className="sec-head">
      {kicker ? <span className={styles.prodKicker}>{kicker}</span> : null}
      <h2 className="t-1">{heading}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </Reveal>
  );
}

/* ---- presentational mocks (decorative sample data) ---- */

function PhoneCheckout() {
  return (
    <div className={styles.phone} aria-label="Checkout preview">
      <div className={styles.phoneScreen}>
        <div className={styles.merchant}>
          <span>Fieldnote Coffee</span>
          <span className="mono" style={{ fontSize: 11 }}>
            order #2841
          </span>
        </div>
        <div className={styles.amount}>€120.00</div>
        <button className={styles.paybtn} type="button">
          {" Pay"}
        </button>
        <div className={styles.divider}>or pay with card</div>
        <div className={styles.pfield}>4242 4242 4242 4242</div>
        <div className={styles.prow}>
          <div className={styles.pfield}>12 / 28</div>
          <div className={styles.pfield}>CVC</div>
        </div>
        <button className={cn(styles.paybtn, styles.alt)} type="button">
          Pay €120.00
        </button>
        <div className={styles.secure}>Encrypted · PCI-DSS L1 · lumina</div>
      </div>
    </div>
  );
}

const PAYOUT_ROWS = [
  { name: "Aurelia Studio", rail: "sepa_instant", amount: "€4,210.00", status: "sent", ok: true },
  { name: "Kojima Parts K.K.", rail: "zengin", amount: "¥812,400", status: "sent", ok: true },
  { name: "Beira Logistics", rail: "pix", amount: "R$ 12,940.55", status: "sent", ok: true },
  { name: "Hartley & Co", rail: "fps", amount: "£2,380.00", status: "queued", ok: false },
  { name: "Mirko Ferro", rail: "sepa_instant", amount: "€640.00", status: "queued", ok: false },
];

function PayoutBatch() {
  return (
    <div className="mock">
      <div className="mock-head">
        <span>batch po_batch_4Tn2 · 1,847 payouts</span>
        <span className="pill ok">processing</span>
      </div>
      <table className={cn("table", styles.payoutMock)}>
        <tbody>
          {PAYOUT_ROWS.map((r) => (
            <tr key={r.name}>
              <td>{r.name}</td>
              <td className="faint">{r.rail}</td>
              <td className="num">{r.amount}</td>
              <td>
                <span className={cn("pill", r.ok && "ok")}>{r.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FX_CURRENCIES = ["EUR", "USD", "GBP", "JPY", "BRL", "PLN"];
const FX_RATES = [
  { pair: "EUR / USD", mid: "1.0842", rate: "1.0815", margin: "25 bps" },
  { pair: "EUR / GBP", mid: "0.8531", rate: "0.8510", margin: "25 bps" },
  { pair: "USD / JPY", mid: "156.24", rate: "155.85", margin: "25 bps" },
  { pair: "EUR / BRL", mid: "5.9806", rate: "5.9657", margin: "25 bps" },
  { pair: "EUR / PLN", mid: "4.2811", rate: "4.2704", margin: "25 bps" },
];

function FxConverter() {
  return (
    <div className={styles.fxConv} aria-label="Currency converter">
      <div className={styles.fxRow}>
        <input type="text" inputMode="decimal" value="10,000.00" readOnly aria-label="Amount" />
        <select defaultValue="EUR" aria-label="From currency">
          {FX_CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.fxMid}>
        <span>mid 1.0842 · margin 25 bps</span>
        <span className={styles.line} />
        <span>t+0</span>
      </div>
      <div className={styles.fxRow}>
        <div>
          <div className={styles.fxOut}>
            10,814.89 <small>USD</small>
          </div>
        </div>
        <select defaultValue="USD" aria-label="To currency">
          {FX_CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

function FxRates() {
  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th>Pair</th>
            <th>Mid</th>
            <th>Your rate</th>
            <th>Margin</th>
          </tr>
        </thead>
        <tbody>
          {FX_RATES.map((r) => (
            <tr key={r.pair}>
              <td className="num">{r.pair}</td>
              <td className="num">{r.mid}</td>
              <td className="num">{r.rate}</td>
              <td className="num faint">{r.margin}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="caption" style={{ marginTop: 14 }}>
        Indicative rates. Live quotes stream over the API and hold for 30 seconds.
      </p>
    </>
  );
}

const BALANCES = [
  { cur: "EUR · main", iban: "DE89 3704…", amt: "€1,284,902.44" },
  { cur: "USD · operating", iban: "0284 7716…", amt: "$402,118.07" },
  { cur: "GBP · payroll", iban: "GB29 NWBK…", amt: "£88,340.00" },
];
const LEDGER_ROWS = [
  { id: "le_2vN8xR", desc: "charge ch_9fKb2Lq settled", debit: "", credit: "€119.64", balance: "€1,284,902.44" },
  { id: "le_2vN8xQ", desc: "payout po_5cD1mT funded", debit: "€4,210.00", credit: "", balance: "€1,284,782.80" },
  { id: "le_2vN8xP", desc: "fx fx_2Nv8xR eur→usd", debit: "€10,000.00", credit: "", balance: "€1,288,992.80" },
  { id: "le_2vN8xN", desc: "charge ch_9fKb1Xw settled", debit: "", credit: "€1,236.28", balance: "€1,298,992.80" },
];

function AccountsLedger() {
  return (
    <Reveal>
      <div className={styles.balCards}>
        {BALANCES.map((b) => (
          <div className={styles.balCard} key={b.cur}>
            <div className={styles.cur}>
              <span>{b.cur}</span>
              <span>{b.iban}</span>
            </div>
            <div className={styles.amt}>{b.amt}</div>
          </div>
        ))}
      </div>
      <div className="mock">
        <div className="mock-head">
          <span>ledger · acct_main_eur</span>
          <span>11 Jun 2026</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Entry</th>
              <th>Description</th>
              <th>Debit</th>
              <th>Credit</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {LEDGER_ROWS.map((r) => (
              <tr key={r.id}>
                <td className="num">{r.id}</td>
                <td className="faint">{r.desc}</td>
                <td className="num">{r.debit}</td>
                <td className="num">{r.credit}</td>
                <td className="num">{r.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

export default function ProductFeatureBlock({
  mock = "payments",
  anchor,
  kicker,
  heading,
  lead,
  pills = [],
  codeWindows = [],
}: ProductFeatureBlockProps) {
  return (
    <section className={styles.prod} id={anchor}>
      <div className="container">
        <SecHead kicker={kicker} heading={heading} lead={lead} />

        {mock === "payments" ? (
          <div className={styles.prodGrid}>
            <Reveal>
              {codeWindows.map((win, i) => (
                <div key={i} style={i > 0 ? { marginTop: 12 } : undefined}>
                  <CodeWindow win={win} />
                </div>
              ))}
              {pills.length ? (
                <div className={styles.methodsRow}>
                  {pills.map((p) => (
                    <span className="pill" key={p}>
                      {p}
                    </span>
                  ))}
                </div>
              ) : null}
            </Reveal>
            <Reveal delay={1} className={styles.phoneWrap}>
              <PhoneCheckout />
            </Reveal>
          </div>
        ) : null}

        {mock === "payouts" ? (
          <div className={styles.prodGrid}>
            <Reveal>
              <PayoutBatch />
            </Reveal>
            <Reveal delay={1}>{codeWindows[0] ? <CodeWindow win={codeWindows[0]} /> : null}</Reveal>
          </div>
        ) : null}

        {mock === "fx" ? (
          <div className={styles.prodGrid}>
            <Reveal>
              <FxConverter />
            </Reveal>
            <Reveal delay={1}>
              <FxRates />
            </Reveal>
          </div>
        ) : null}

        {mock === "accounts" ? <AccountsLedger /> : null}
      </div>
    </section>
  );
}
