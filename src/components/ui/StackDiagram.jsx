import { useLanguage } from "@/localization";
import "@/styles/stack.css";

export default function StackDiagram({ stack, tested, className = "" }) {
  const { t } = useLanguage();
  return (
    <div className={`stk ${className}`} style={{ "--n": stack.length }}>
      <ol className="stk-layers" aria-label={t("Tech stack, top layer first")}>
        {stack.map((l, i) => (
          <li key={t(l.layer)} className="stk-layer" style={{ "--i": i }}>
            <span className="stk-label">{t(l.layer)}</span>
            <span className="stk-items">
              {l.items.map((t) => (
                <span key={t} className="stk-item">
                  {t}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
      {tested && <p className="stk-foot">{t("Tested with")} {tested.join(" + ")}</p>}
    </div>
  );
}
