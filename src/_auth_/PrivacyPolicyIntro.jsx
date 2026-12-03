import "../styles/PrivacyPolicyIntro.css";

// Lets pass in title and children from react to put semantic tags into
function PrivacyPolicyIntro({ title, children }) {
  return (
    <section className="policy-page">
      <div className="policy-content">
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}

export default PrivacyPolicyIntro;
