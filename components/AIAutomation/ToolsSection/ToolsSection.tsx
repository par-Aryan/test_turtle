import React from "react";
import styles from "./ToolsSection.module.scss";

const ToolsSection: React.FC = () => {
  return (
    <section className={styles.toolsSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Our Expertise</span>
          <h2 className={styles.sectionTitle}>
            Automation <span className={styles.highlight}>Platforms We Master</span>
          </h2>
        </div>

        <div className={styles.toolsGrid}>
          <div className={styles.toolCard}>
            <div className={styles.toolIcon}>⚙️</div>
            <h3 className={styles.toolName}>n8n</h3>
            <p className={styles.toolDescription}>Self-hosted & cloud automation</p>
          </div>

          <div className={styles.toolCard}>
            <div className={styles.toolIcon}>🔄</div>
            <h3 className={styles.toolName}>Make.com</h3>
            <p className={styles.toolDescription}>Formerly Integromat</p>
          </div>

          <div className={styles.toolCard}>
            <div className={styles.toolIcon}>⚡</div>
            <h3 className={styles.toolName}>Zapier</h3>
            <p className={styles.toolDescription}>Popular automation platform</p>
          </div>

          <div className={styles.toolCard}>
            <div className={styles.toolIcon}>🔌</div>
            <h3 className={styles.toolName}>Custom APIs</h3>
            <p className={styles.toolDescription}>Tailored integrations</p>
          </div>

          <div className={styles.toolCard}>
            <div className={styles.toolIcon}>🤖</div>
            <h3 className={styles.toolName}>ChatGPT API</h3>
            <p className={styles.toolDescription}>OpenAI integration</p>
          </div>

          <div className={styles.toolCard}>
            <div className={styles.toolIcon}>🧠</div>
            <h3 className={styles.toolName}>Claude API</h3>
            <p className={styles.toolDescription}>Anthropic AI models</p>
          </div>

          <div className={styles.toolCard}>
            <div className={styles.toolIcon}>✨</div>
            <h3 className={styles.toolName}>Gemini API</h3>
            <p className={styles.toolDescription}>Google AI integration</p>
          </div>

          <div className={styles.toolCard}>
            <div className={styles.toolIcon}>🐍</div>
            <h3 className={styles.toolName}>Python Scripts</h3>
            <p className={styles.toolDescription}>Custom automation code</p>
          </div>
        </div>

        <div className={styles.platformsSection}>
          <h3 className={styles.platformsTitle}>
            Platforms We Integrate (1000+)
          </h3>
          <div className={styles.platformsList}>
            <div className={styles.platformCategory}>
              <h4 className={styles.categoryTitle}>CRMs</h4>
              <div className={styles.platformTags}>
                <span className={styles.platformTag}>Salesforce</span>
                <span className={styles.platformTag}>HubSpot</span>
                <span className={styles.platformTag}>Pipedrive</span>
                <span className={styles.platformTag}>Zoho</span>
              </div>
            </div>

            <div className={styles.platformCategory}>
              <h4 className={styles.categoryTitle}>Email</h4>
              <div className={styles.platformTags}>
                <span className={styles.platformTag}>Gmail</span>
                <span className={styles.platformTag}>Outlook</span>
                <span className={styles.platformTag}>Mailchimp</span>
                <span className={styles.platformTag}>SendGrid</span>
              </div>
            </div>

            <div className={styles.platformCategory}>
              <h4 className={styles.categoryTitle}>E-commerce</h4>
              <div className={styles.platformTags}>
                <span className={styles.platformTag}>Shopify</span>
                <span className={styles.platformTag}>WooCommerce</span>
                <span className={styles.platformTag}>Stripe</span>
              </div>
            </div>

            <div className={styles.platformCategory}>
              <h4 className={styles.categoryTitle}>Project Management</h4>
              <div className={styles.platformTags}>
                <span className={styles.platformTag}>Asana</span>
                <span className={styles.platformTag}>Trello</span>
                <span className={styles.platformTag}>Monday.com</span>
              </div>
            </div>

            <div className={styles.platformCategory}>
              <h4 className={styles.categoryTitle}>Communication</h4>
              <div className={styles.platformTags}>
                <span className={styles.platformTag}>Slack</span>
                <span className={styles.platformTag}>Teams</span>
                <span className={styles.platformTag}>Discord</span>
              </div>
            </div>

            <div className={styles.platformCategory}>
              <h4 className={styles.categoryTitle}>Storage</h4>
              <div className={styles.platformTags}>
                <span className={styles.platformTag}>Google Drive</span>
                <span className={styles.platformTag}>Dropbox</span>
                <span className={styles.platformTag}>OneDrive</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;

