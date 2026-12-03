import PrivacyPolicyIntro from "../_auth_/PrivacyPolicyIntro";

function Privacy() {
  return (
    <PrivacyPolicyIntro title="Privacy Policy">
      <h1 className="privacy-title">Luminary+ Privacy Policy</h1>
      <p>
        {" "}
        <strong>Sample policy for a fictional streaming website.</strong>
        Bracketed text marks detaills you can fill in or leave as placeholders.
        This draft is for illustrative purposes and is not legal advice.
      </p>
      <p>
        <strong>Last updated: [Date]</strong>
      </p>

      <section className="privacy-container">
        <div className="privacy-content">
          <h2>1. About this policy</h2>
          <p>
            This policy explains how Luminary+ may collect and use information
            when people visit the website, create an account, or stream content.
          </p>

          <p>
            Luminary+ is operated by <strong>[Company or operator name]</strong>{" "}
            at <strong>[Company address]</strong>. Questions can be sent to{" "}
            <strong>[Company email]</strong>.
          </p>

          <h2>2. Information you may provide</h2>
          <p>
            Depending on the features offered, Luminary+ may receive information
            you enter, such as:
          </p>
          <ul>
            <li>
              <strong>Account details:</strong> name, email address, username,
              and password
            </li>
            <li>
              <strong>Subscription details:</strong> plan and billing status
            </li>
            <li>
              <strong>Support messages:</strong> information you include when
              contacting us.
            </li>
            <li>
              <strong>Profile details:</strong> profile names, preferences,
              watchlists, and other information you provide to us.
            </li>
          </ul>

          <h2>3. Information collected when you use the service.</h2>
          <p>
            When you visit or stream from Luminary+, the site may collect
            technical and activity information, such as:
          </p>
          <ul>
            <li>Titles you search and watch</li>
            <li>Playback progress and viewing preferences</li>
            <li>Device, browser, and app information</li>
            <li>Approximate location based on your IP address</li>
            <li>
              Cookie or analytics data <strong>[if used]</strong>
            </li>
          </ul>

          <h2>4. How information may be used</h2>
          <p>
            <strong>Luminary+</strong> may use information to operate the
            website, manage accounts and subscriptions, provide streaming
            features, personalize recommendations, respond to support requests,
            and understand how the service is used.
          </p>

          <h2>5. When information may be shared</h2>
          <p>
            <strong>Luminary+</strong> may share information with{" "}
            <strong>
              [relevant service providers, such as hosting, payment, analytic,
              or customer service providers]
            </strong>{" "}
            so they can help operate the service
          </p>

          <h2>6. Cookies and similar technologies</h2>
          <p>
            <strong>Luminary+</strong> may use cookies or similar technologies
            to keep visitors signed in, remember settings, understand site
            usage, or track user activity{" "}
          </p>

          <h2>7. data rentention and security</h2>
          <p>
            <strong>Luminary+</strong> will keep your information for as long as
            you are a member of the service. We will not share your information
            with third parties without your consent. We will protect your stores
            information with reasonable security measures.
          </p>

          <h2>8. Your choices</h2>
          <p>
            You can choose to opt out of receiving marketing emails from us. You
            can also choose to update or delete your account with accumulating a
            penalty. You can easily manage account notifications and preferences
            at any time.
          </p>

          <h2>9. Children's privacy</h2>
          <p>
            <strong>Luminary+</strong> does not knowingly collect or store
            personal information from children under 13. If you are under 13,
            you must not use this site. If you have any questions about this
            policy, please contact us.
          </p>

          <h2>10. Changes to this policy</h2>
          <p>
            <strong>Luminary+</strong> may update this policy from time to time.
            We will notify you of any changes by posting the new policy on this
            page as well as email notifications.{" "}
          </p>

          <h2>11. Third Party Services</h2>
          <p>
            <strong>Luminary+</strong> does not use third-party services that
            collect personal information through this website.{" "}
          </p>

          <h2>12. Contact</h2>
          <p>
            If you have any questions about this policy, please contact us at{" "}
            <strong>
              234 Movieway Blvd, Suite 100, Brookhaven, Mississippi, 39601
            </strong>{" "}
            or email us at <strong>info@luminaryplus.com</strong>. We will do
            our best to respond to your questions and we will be happy to help
            you.
          </p>
        </div>
      </section>
    </PrivacyPolicyIntro>
  );
}

export default Privacy;
