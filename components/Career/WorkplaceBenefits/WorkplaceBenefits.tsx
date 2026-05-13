import React from "react";
import styles from "./WorkplaceBenefits.module.scss";

interface Benefit {
  id: number;
  icon: string;
  iconColor: string;
  title: string;
  description: string;
}

interface Perk {
  id: number;
  icon: string;
  title: string;
}

const benefitsData: Benefit[] = [
  {
    id: 1,
    icon: "clock",
    iconColor: "#5EBFB3",
    title: "Work Hours Flexibility",
    description:
      "We understand that everyone has different productivity peaks. Our flexible working hours policy allows you to work when you're most effective, helping you maintain a healthy work-life balance.",
  },
  {
    id: 2,
    icon: "celebration",
    iconColor: "#FF7A3D",
    title: "Festival Celebrations",
    description:
      "Celebrate diversity and tradition with us. From Diwali to Christmas, Utrayan to Holi, we bring our team together to honor all cultures and create memorable experiences.",
  },
  {
    id: 3,
    icon: "users",
    iconColor: "#A29BED",
    title: "Supportive Team Culture",
    description:
      "You're never alone at 10turtle. Our collaborative environment ensures you have the support, guidance, and mentorship you need to excel in your role and grow your career.",
  },
  {
    id: 4,
    icon: "briefcase",
    iconColor: "#5B6FD8",
    title: "AI-Driven Workplace",
    description:
      "Work smarter, not harder. We integrate AI tools and technologies into our daily workflows, giving you exposure to cutting-edge innovations while enhancing your productivity.",
  },
  {
    id: 5,
    icon: "heart",
    iconColor: "#4A5FC1",
    title: "Employee-Centric HR Practices",
    description:
      "From onboarding to career development, our HR policies are designed with you in mind. We listen, adapt, and create an environment where you can thrive both personally and professionally.",
  },
  {
    id: 6,
    icon: "chart",
    iconColor: "#5EBFB3",
    title: "Diverse Project Exposure",
    description:
      "Variety fuels growth. Work on projects across different industries, technologies, and challenges. Every project is an opportunity to learn something new and expand your skill set.",
  },
  {
    id: 7,
    icon: "award",
    iconColor: "#FF6B35",
    title: "Performance-Based Rewards",
    description:
      "Your hard work doesn't go unnoticed. Our performance-based reward system includes monthly performance awards, competitive increments, and recognition programs that celebrate your achievements.",
  },
];

const perksData: Perk[] = [
  { id: 1, icon: "gift", title: "Leave encashment policy" },
  { id: 2, icon: "graduation", title: "Professional development programs" },
  { id: 3, icon: "lightbulb", title: "Professional training" },
  { id: 4, icon: "puzzle", title: "Team building activities" },
  { id: 5, icon: "plane", title: "Annual company retreats" },
  { id: 6, icon: "building", title: "Modern office amenities" },
];

const WorkplaceBenefits = () => {
  const scrollToOpportunities = () => {
    const element = document.getElementById("current-opportunities");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  const renderIcon = (iconType: string) => {
    switch (iconType) {
      case "clock":
        return (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        );
      case "celebration":
        return (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
      case "users":
        return (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case "briefcase":
        return (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
        );
      case "heart":
        return (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        );
      case "chart":
        return (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
            <path d="M22 12A10 10 0 0 0 12 2v10z" />
          </svg>
        );
      case "award":
        return (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="8" r="7" />
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
          </svg>
        );
      case "gift":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M20 8H4C3.44772 8 3 8.44772 3 9V11C3 11.5523 3.44772 12 4 12H20C20.5523 12 21 11.5523 21 11V9C21 8.44772 20.5523 8 20 8Z"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 8V21"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M19 12V19C19 19.5304 18.7893 20.0391 18.4142 20.4142C18.0391 20.7893 17.5304 21 17 21H7C6.46957 21 5.96086 20.7893 5.58579 20.4142C5.21071 20.0391 5 19.5304 5 19V12"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.5 8.00044C6.83696 8.00044 6.20107 7.73705 5.73223 7.2682C5.26339 6.79936 5 6.16348 5 5.50044C5 4.8374 5.26339 4.20151 5.73223 3.73267C6.20107 3.26383 6.83696 3.00044 7.5 3.00044C8.46469 2.98363 9.41003 3.4517 10.2127 4.3436C11.0154 5.2355 11.6383 6.50984 12 8.00044C12.3617 6.50984 12.9846 5.2355 13.7873 4.3436C14.59 3.4517 15.5353 2.98363 16.5 3.00044C17.163 3.00044 17.7989 3.26383 18.2678 3.73267C18.7366 4.20151 19 4.8374 19 5.50044C19 6.16348 18.7366 6.79936 18.2678 7.2682C17.7989 7.73705 17.163 8.00044 16.5 8.00044"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        );
      case "graduation":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M21.4208 10.9224C21.5998 10.8434 21.7517 10.7136 21.8577 10.5492C21.9637 10.3847 22.0191 10.1927 22.0171 9.99709C22.0151 9.80144 21.9557 9.61068 21.8463 9.44844C21.737 9.2862 21.5824 9.15961 21.4018 9.08436L12.8308 5.18036C12.5702 5.06151 12.2872 5 12.0008 5C11.7144 5 11.4313 5.06151 11.1708 5.18036L2.60077 9.08036C2.42274 9.15833 2.27129 9.28649 2.16494 9.44917C2.05859 9.61185 2.00195 9.802 2.00195 9.99636C2.00195 10.1907 2.05859 10.3809 2.16494 10.5435C2.27129 10.7062 2.42274 10.8344 2.60077 10.9124L11.1708 14.8204C11.4313 14.9392 11.7144 15.0007 12.0008 15.0007C12.2872 15.0007 12.5702 14.9392 12.8308 14.8204L21.4208 10.9224Z"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M22 10V16"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6 12.5V16C6 16.7956 6.63214 17.5587 7.75736 18.1213C8.88258 18.6839 10.4087 19 12 19C13.5913 19 15.1174 18.6839 16.2426 18.1213C17.3679 17.5587 18 16.7956 18 16V12.5"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        );
      case "lightbulb":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M15.4768 12.8906L16.9918 21.4166C17.0087 21.517 16.9946 21.6202 16.9514 21.7124C16.9081 21.8046 16.8377 21.8813 16.7497 21.9324C16.6616 21.9835 16.56 22.0065 16.4586 21.9983C16.3571 21.9902 16.2605 21.9512 16.1818 21.8866L12.6018 19.1996C12.4289 19.0705 12.219 19.0007 12.0033 19.0007C11.7875 19.0007 11.5776 19.0705 11.4048 19.1996L7.81875 21.8856C7.74007 21.9501 7.64361 21.989 7.54225 21.9972C7.44088 22.0054 7.33942 21.9825 7.25141 21.9315C7.16341 21.8805 7.09303 21.804 7.04967 21.712C7.00631 21.62 6.99204 21.5169 7.00875 21.4166L8.52275 12.8906"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 14C15.3137 14 18 11.3137 18 8C18 4.68629 15.3137 2 12 2C8.68629 2 6 4.68629 6 8C6 11.3137 8.68629 14 12 14Z"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        );
      case "puzzle":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <g clip-path="url(#clip0_40003068_40646)">
              <path
                d="M17.5964 12.7687C17.9715 13.1439 18.4803 13.3546 19.0109 13.3546C19.5414 13.3546 20.0502 13.1439 20.4254 12.7687C20.8005 12.3936 21.0113 11.8848 21.0113 11.3542C21.0113 10.8237 20.8005 10.3149 20.4254 9.93974L18.6574 8.17274C19.0325 8.54776 19.5413 8.75838 20.0717 8.75829C20.3344 8.75824 20.5945 8.70647 20.8371 8.60591C21.0797 8.50536 21.3002 8.35799 21.4859 8.17224C21.6716 7.98648 21.8189 7.76597 21.9193 7.5233C22.0198 7.28062 22.0715 7.02054 22.0714 6.75789C22.0714 6.49523 22.0196 6.23517 21.9191 5.99253C21.8185 5.74989 21.6711 5.52943 21.4854 5.34374L18.6574 2.51574C18.2824 2.14059 17.7737 1.92978 17.2432 1.92969C16.7128 1.92959 16.204 2.14022 15.8289 2.51524C15.4537 2.89026 15.2429 3.39894 15.2428 3.92939C15.2427 4.45983 15.4534 4.96859 15.8284 5.34374L14.0614 3.57574C13.8756 3.38998 13.6551 3.24264 13.4124 3.14211C13.1697 3.04158 12.9096 2.98983 12.6469 2.98983C12.3842 2.98983 12.1241 3.04158 11.8814 3.14211C11.6387 3.24264 11.4181 3.38998 11.2324 3.57574C11.0466 3.76149 10.8993 3.98202 10.7988 4.22472C10.6982 4.46742 10.6465 4.72754 10.6465 4.99024C10.6465 5.25294 10.6982 5.51306 10.7988 5.75576C10.8993 5.99846 11.0466 6.21898 11.2324 6.40474L17.5964 12.7687Z"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M2.5 21.4996L3.9 20.0996"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M20.0996 3.9L21.4996 2.5"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M5.34374 21.4854C5.71876 21.8605 6.22744 22.0713 6.75789 22.0714C7.02054 22.0715 7.28062 22.0198 7.5233 21.9193C7.76597 21.8189 7.98648 21.6716 8.17224 21.4859C8.35799 21.3002 8.50536 21.0797 8.60591 20.8371C8.70647 20.5945 8.75824 20.3344 8.75829 20.0717C8.75834 19.8091 8.70665 19.549 8.60618 19.3063C8.50571 19.0637 8.35843 18.8431 8.17274 18.6574L9.93974 20.4254C10.3149 20.8005 10.8237 21.0113 11.3542 21.0113C11.8848 21.0113 12.3936 20.8005 12.7687 20.4254C13.1439 20.0502 13.3546 19.5414 13.3546 19.0109C13.3546 18.4803 13.1439 17.9715 12.7687 17.5964L6.40474 11.2324C6.21898 11.0466 5.99846 10.8993 5.75576 10.7988C5.51306 10.6982 5.25294 10.6465 4.99024 10.6465C4.72754 10.6465 4.46742 10.6982 4.22472 10.7988C3.98202 10.8993 3.76149 11.0466 3.57574 11.2324C3.38998 11.4181 3.24264 11.6387 3.14211 11.8814C3.04158 12.1241 2.98983 12.3842 2.98983 12.6469C2.98983 12.9096 3.04158 13.1697 3.14211 13.4124C3.24264 13.6551 3.38998 13.8756 3.57574 14.0614L5.34374 15.8284C4.96859 15.4534 4.45983 15.2427 3.92939 15.2428C3.39894 15.2429 2.89026 15.4537 2.51524 15.8289C2.14022 16.204 1.92959 16.7128 1.92969 17.2432C1.92978 17.7737 2.14059 18.2824 2.51574 18.6574L5.34374 21.4854Z"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M9.59961 14.3996L14.3996 9.59961"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_40003068_40646">
                <rect width="24" height="24" fill="white" />
              </clipPath>
            </defs>
          </svg>
        );
      case "plane":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M17.8 19.2L16 11L19.5 7.5C21 6 21.5 4 21 3C20 2.5 18 3 16.5 4.5L13 8L4.8 6.2C4.3 6.1 3.9 6.3 3.7 6.7L3.4 7.2C3.2 7.7 3.3 8.2 3.7 8.5L9 12L7 15H4L3 16L6 18L8 21L9 20V17L12 15L15.5 20.3C15.8 20.7 16.3 20.8 16.8 20.6L17.3 20.4C17.7 20.1 17.9 19.7 17.8 19.2Z"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        );
      case "building":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M18 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V4C20 2.89543 19.1046 2 18 2Z"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M9 22V18H15V22"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8 6H8.01"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M16 6H16.01"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 6H12.01"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 10H12.01"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 14H12.01"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M16 10H16.01"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M16 14H16.01"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8 10H8.01"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8 14H8.01"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className={styles.uniqueBenefitsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>UNIQUE BENEFITS AT 10TURTLE</h2>
          <p className={styles.subtitle}>Why Our Team Loves Working Here</p>
        </div>

        <div className={styles.benefitsGrid}>
          {benefitsData.map((benefit) => (
            <div key={benefit.id} className={styles.benefitCard}>
              <div
                className={styles.iconWrapper}
                style={{ backgroundColor: benefit.iconColor }}
              >
                {renderIcon(benefit.icon)}
              </div>
              <div className={styles.benefitContent}>
                <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                <p className={styles.benefitDescription}>
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.perksSection}>
          <h3 className={styles.perksTitle}>Additional Perks</h3>
          <div className={styles.perksGrid}>
            {perksData.map((perk) => (
              <div key={perk.id} className={styles.perkCard}>
                <div className={styles.perkIcon}>{renderIcon(perk.icon)}</div>
                <span className={styles.perkTitle}>{perk.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.cta}>
          <p className={styles.ctaText}>
            Ready to experience these amazing benefits? 🚀
          </p>
          <button onClick={scrollToOpportunities} className={styles.ctaButton}>
            Explore Open Positions
          </button>
        </div>
      </div>
    </section>
  );
};

export default WorkplaceBenefits;
