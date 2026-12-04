import PrivacyPolicyIntro from "../_auth_/PrivacyPolicyIntro";

function Terms() {
  return (
    <PrivacyPolicyIntro title="Terms Of Use">
      <h1 className="page-title">Luminary+ Terms Of Use</h1>
      <p>
        {" "}
        This draft is for illustrative purposes and is not legal advice. Last
        updated: [Date]
      </p>

      <section className="terms-container">
        <div className="terms-content">
          <h2>1. About Luminary+</h2>
          <p>
            These Terms of Use (“Terms”) apply to your access to and use of
            Luminary+, a fictional streaming service operated by{" "}
            <strong>[Company or operator name]</strong> (“Luminary+,” “we,”
            “us,” or “our”). Our address is <strong>[Company address]</strong>.
            Contact us at <strong>[Contact email]</strong>.
          </p>
          <p>
            By using Luminary+, you agree to these Terms. If you do not agree,
            do not use the service.
          </p>

          <h2>2. Eligibility and accounts</h2>
          <p>
            You must be <strong>[minimum age]</strong> or meet{" "}
            <strong>[other eligibility requirements]</strong> to create an
            account. You are responsible for providing accurate account
            information, keeping your sign-in details secure, and activity under
            your account.
          </p>
          <p>
            Tell us at <strong>[Contact email]</strong> if you believe someone
            has accessed your account without permission.{" "}
            <strong>
              [Describe any household, profile, or account-sharing rules.]
            </strong>
          </p>

          <h2>3. Subscriptions and payments</h2>
          <p>
            Luminary+ may offer free or paid plans.{" "}
            <strong>
              [List plans, prices, billing frequency, trial terms, taxes, and
              payment methods.]
            </strong>
          </p>
          <p>
            If you purchase a subscription, you authorize{" "}
            <strong>[Luminary+ or its payment provider]</strong> to charge your
            selected payment method according to the plan terms.{" "}
            <strong>
              [Describe when subscriptions renew, how to cancel, and when
              cancellation takes effect.]
            </strong>
          </p>
          <p>
            <strong>
              [Describe any refund policy and what happens if a payment fails or
              a plan changes.]
            </strong>
          </p>

          <h2>4. Streaming content and permitted use</h2>
          <p>
            Luminary+ and its licensors own or have permission to provide the
            service and its content. We give you a{" "}
            <strong>
              [limited, personal, non-exclusive, non-transferable]
            </strong>{" "}
            right to access content through Luminary+ for{" "}
            <strong>[personal, non-commercial use]</strong>, subject to these
            Terms and any plan limits.
          </p>
          <p>
            You may not copy, download, distribute, publicly perform, sell, or
            modify content unless the service expressly allows it or you have
            permission from the rights holder.{" "}
            <strong>
              [Describe any download, device, location, or simultaneous-stream
              limits.]
            </strong>
          </p>
          <p>Content availability may change over time or vary by location.</p>

          <h2>5. Acceptable use</h2>
          <p>When using Luminary+, you agree not to:</p>
          <ul>
            <li>Use the service unlawfully or interfere with its operation</li>
            <li>Circumvent access controls or technical protections</li>
            <li>Access another person’s account without permission</li>
            <li>Upload or transmit malicious code</li>
            <li>
              Scrape, copy, or redistribute service content without
              authorization
            </li>
            <li>
              <strong>
                [Add any other rules relevant to the fictional service]
              </strong>
            </li>
          </ul>

          <h2>6. User submissions</h2>
          <p>
            <strong>
              [If Luminary+ allows reviews, comments, profile images, or other
              submissions, describe what users may post, what rights they grant
              Luminary+, and how moderation or removal works. If it does not,
              remove this section.]
            </strong>
          </p>

          <h2>7. Third-party services</h2>
          <p>
            Luminary+ may link to or rely on third-party services, such as
            payment providers or connected devices. Those services may have
            their own terms and privacy practices.{" "}
            <strong>
              [Describe any integrations and who is responsible for them.]
            </strong>
          </p>

          <h2>8. Suspension and termination</h2>
          <p>
            You may stop using Luminary+ at any time.{" "}
            <strong>
              [Describe how users can close accounts or cancel subscriptions.]
            </strong>
          </p>
          <p>
            Luminary+ may{" "}
            <strong>
              [describe when it may restrict, suspend, or close an account, such
              as for a serious violation of these Terms or to protect the
              service]
            </strong>
            .{" "}
            <strong>
              [Explain what happens to access, subscriptions, and account
              information when an account closes.]
            </strong>
          </p>

          <h2>9. Changes to Luminary+</h2>
          <p>
            We may change, suspend, or discontinue parts of Luminary+.{" "}
            <strong>
              [Describe how users will be notified about material changes, if
              applicable.]
            </strong>
          </p>

          <h2>10. Disclaimers</h2>
          <p>
            <strong>
              [Describe the service’s availability and content disclaimers.
              Avoid suggesting that Luminary+ guarantees uninterrupted access,
              error-free streaming, or that all content will suit every viewer.]
            </strong>
          </p>

          <h2>11. Limits on responsibility</h2>
          <p>
            <strong>
              [Add terms that accurately describe the fictional operator’s
              responsibility and any limits. These terms can depend on where the
              service is offered and should be reviewed for the intended
              setting.]
            </strong>
          </p>

          <h2>12. Changes to these Terms</h2>
          <p>
            We may update these Terms.{" "}
            <strong>
              [Describe how users will be notified and when changes take
              effect.]
            </strong>{" "}
            The “Last updated” date at the top shows when this version was
            revised. Continued use after an update means{" "}
            <strong>[state the intended effect of continued use]</strong>.
          </p>

          <h2>13. Governing rules and disputes</h2>
          <p>
            <strong>
              [Specify the intended governing law, location for disputes, and
              any dispute process, if applicable.]
            </strong>
          </p>

          <h2>14. Contact</h2>
          <p>Questions about these Terms can be sent to:</p>
          <address>
            <strong>[Company or operator name]</strong>
            <br />
            <strong>[Company address]</strong>
            <br />
            <strong>[Contact email]</strong>
          </address>
        </div>
      </section>
    </PrivacyPolicyIntro>
  );
}

export default Terms;
