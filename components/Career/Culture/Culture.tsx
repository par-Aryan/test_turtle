import styles from "./Culture.module.scss";

interface EnvironmentCard {
  id: number;
  icon: string;
  title: string;
  description: string;
  image: string;
}

const environmentData: EnvironmentCard[] = [
  {
    id: 1,
    icon: "/career/workenvironment/leptop.svg",
    title: "Modern, Comfortable Workspace",
    description: "Thoughtfully designed office spaces that inspire creativity",
    image: "/career/space.webp",
  },
  {
    id: 2,
    icon: "/career/workenvironment/earth.svg",
    title: "Collaborative Team Atmosphere",
    description: "Open communication and teamwork at every level",
    image: "/career/team.webp",
  },
  {
    id: 3,
    icon: "/career/workenvironment/circle.svg",
    title: "Flexible Working Arrangements",
    description: "Work hours flexibility to help you balance life and work",
    image: "/career/workenvironment/work.png",
  },
  {
    id: 4,
    icon: "/career/workenvironment/tea.svg",
    title: "Recreation and Relaxation Zones",
    description: "Spaces to unwind and recharge during the day",
    image: "/career/relaxtion.webp",
  },
  {
    id: 5,
    icon: "/career/workenvironment/ai.svg",
    title: "Festival Celebrations",
    description:
      "We celebrate diversity through cultural festivals and team events",
    image: "/career/festive.webp",
  },
  {
    id: 6,
    icon: "/career/workenvironment/star.svg",
    title: "AI-Driven Tools",
    description:
      "Work with the latest AI technologies and smart workplace solutions",
    image: "/career/workenvironment/mobile.png",
  },
];

const Culture = () => {
  return (
    <section className={styles.workEnvironmentSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>WORK ENVIRONMENT YOU'LL LOVE</h2>
          <p className={styles.subtitle}>
            Experience a workplace designed for your success and wellbeing
          </p>
        </div>

        <div className={styles.grid}>
          {environmentData.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img
                  src={item.image}
                  alt={item.title}
                  className={styles.cardImage}
                />
              </div>
              <div className={styles.cardContent}>
                <div className={styles.iconWrapper}>
                  <img src={item.icon} alt={item.title} />
                </div>
                <div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDescription}>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.ctaBox}>
          <h4 className={styles.ctaTitle}>Ready to Join Our Culture??</h4>
          <p className={styles.ctaDescription}>
            Be part of a team that values innovation, collaboration, and your
            personal growth.
          </p>
          <div className={styles.ctaDiv}>
            <a href="mailto:hr@10turtle.com">
              <button className={styles.ctaButton}>Apply Now</button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Culture;
