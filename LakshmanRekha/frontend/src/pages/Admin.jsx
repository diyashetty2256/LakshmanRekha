import { useState } from "react";
import { Check, ClipboardList, MapPin, ShieldCheck, X } from "lucide-react";

const initialItems = {
  reports: [
    { id: "r1", title: "Dark street", detail: "Sample sector A · 9:41 PM · Medium", status: "Pending review" },
    { id: "r2", title: "Isolated area", detail: "Sample sector C · 8:16 PM · Low", status: "Pending review" },
    { id: "r3", title: "Stray dogs", detail: "Sample sector B · 7:52 PM · High", status: "Pending review" },
  ],
  zones: [
    { id: "z1", title: "Sample Zone A", detail: "3 demo reports · last 7 days", status: "Needs review" },
    { id: "z2", title: "Sample Zone B", detail: "1 demo report · last 7 days", status: "Needs review" },
  ],
  help: [
    { id: "h1", title: "Sample police station", detail: "Demo listing · location not verified", status: "Needs verification" },
    { id: "h2", title: "Sample medical center", detail: "Demo listing · location not verified", status: "Needs verification" },
  ],
};

const tabs = [
  { id: "reports", label: "Pending Reports", Icon: ClipboardList },
  { id: "zones", label: "Crime Zones", Icon: MapPin },
  { id: "help", label: "Help Points", Icon: ShieldCheck },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState("reports");
  const [items, setItems] = useState(initialItems);
  const [message, setMessage] = useState("");
  const activeTabInfo = tabs.find((tab) => tab.id === activeTab);

  function reviewItem(id, action) {
    setItems((current) => ({
      ...current,
      [activeTab]: current[activeTab].map((item) =>
        item.id === id ? { ...item, status: action === "approve" ? "Approved in preview" : "Rejected in preview" } : item,
      ),
    }));
    setMessage("This sample item changed in your browser only. Nothing was published.");
  }

  return (
    <section className="admin-page page-width">
      <div className="page-heading">
        <div><p className="eyebrow">SAFE ROUTE · REVIEW TOOLS</p><h1>Admin console.</h1><p className="page-heading__description">Review demo content with care before it appears on a map.</p></div>
        <span className="preview-tag"><span aria-hidden="true" /> SAMPLE DATA ONLY</span>
      </div>
      <div className="admin-disclaimer"><ShieldCheck size={18} aria-hidden="true" /><p><strong>Preview console.</strong> These examples are fictional. Approve and reject actions only change this page; no real reports or places are published.</p></div>

      <div className="admin-board">
        <div className="admin-tabs" role="tablist" aria-label="Review category">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              id={`tab-${id}`}
              className={`admin-tab${activeTab === id ? " admin-tab--active" : ""}`}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              aria-controls="admin-tabpanel"
              onClick={() => {
                setActiveTab(id);
                setMessage("");
              }}
            >
              <Icon size={17} aria-hidden="true" />{label}<span>{items[id].length}</span>
            </button>
          ))}
        </div>

        <section className="admin-list" role="tabpanel" id="admin-tabpanel" aria-labelledby={`tab-${activeTab}`}>
          <div className="admin-list__heading">
            <div><p className="eyebrow">DEMO QUEUE</p><h2>{activeTabInfo.label}</h2></div>
            <span>{items[activeTab].length} examples</span>
          </div>
          {message && <p className="inline-notice" role="status">{message}</p>}
          <div className="admin-items">
            {items[activeTab].map((item) => {
              const reviewed = item.status.includes("preview");
              return (
                <article className="admin-item" key={item.id}>
                  <div className="admin-item__copy">
                    <span className={`admin-item__status${reviewed ? " admin-item__status--reviewed" : ""}`}>{item.status}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <div className="admin-item__actions">
                    <button type="button" className="review-button review-button--approve" disabled={reviewed} onClick={() => reviewItem(item.id, "approve")}>
                      <Check size={15} aria-hidden="true" />{activeTab === "reports" ? "Approve" : "Verify"}
                    </button>
                    <button type="button" className="review-button review-button--reject" disabled={reviewed} onClick={() => reviewItem(item.id, "reject")}>
                      <X size={15} aria-hidden="true" />Reject
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="preview-disclaimer">No live user-generated content is loaded in this prototype.</p>
        </section>
      </div>
    </section>
  );
}
