import React, { useState } from "react";
import styles from "./CurrentOpportunities.module.scss";

interface JobRequirement {
  text: string;
}

interface JobListing {
  id: string;
  title: string;
  department: string;
  location: string;
  workType: string;
  description: string;
  requirements: JobRequirement[];
  responsibilities: JobRequirement[];
}

const CurrentOpportunities: React.FC = () => {
  const [expandedJob, setExpandedJob] = useState<string | null>(
    "web-developer"
  );

  const jobListings: JobListing[] = [
    {
      id: "web-developer",
      title: "Web Developer",
      department: "Engineering",
      location: "On-Site",
      workType: "Full-time",
      description:
        "Join our engineering team to build modern, responsive web applications using cutting-edge technologies.",
      requirements: [
        { text: "Experience with modern web technologies" },
        { text: "Frontend and backend development skills" },
        { text: "Responsive design expertise" },
        { text: "Knowledge of React, Node.js, and databases" },
        { text: "Strong problem-solving abilities" },
      ],
      responsibilities: [
        { text: "Develop and maintain web applications" },
        { text: "Write clean, maintainable code" },
        { text: "Collaborate with design and product teams" },
        { text: "Implement responsive designs" },
        { text: "Optimize application performance" },
      ],
    },
    {
      id: "project-manager",
      title: "Project Management Executive",
      department: "Management",
      location: "On-Site",
      workType: "Full-time",
      description:
        "Lead and manage projects from inception to delivery, ensuring timely execution and client satisfaction.",
      requirements: [
        { text: "Proven project management experience" },
        { text: "Strong leadership and communication skills" },
        { text: "Understanding of software development lifecycle" },
        { text: "Ability to manage multiple projects simultaneously" },
        { text: "PMP or similar certification preferred" },
      ],
      responsibilities: [
        { text: "Plan and execute project timelines" },
        { text: "Coordinate with cross-functional teams" },
        { text: "Manage client relationships and expectations" },
        { text: "Track project progress and deliverables" },
        { text: "Identify and mitigate project risks" },
      ],
    },
    {
      id: "graphic-designer",
      title: "Graphic Designer",
      department: "Design",
      location: "On-Site",
      workType: "Full-time",
      description:
        "Create stunning visual designs that bring brands to life and engage audiences.",
      requirements: [
        { text: "Proficiency in Adobe Creative Suite" },
        { text: "Strong portfolio demonstrating creativity" },
        { text: "Understanding of design principles" },
        { text: "Experience with brand identity design" },
        { text: "Attention to detail and aesthetics" },
      ],
      responsibilities: [
        { text: "Design marketing materials and campaigns" },
        { text: "Create visual assets for digital platforms" },
        { text: "Develop brand identity elements" },
        { text: "Collaborate with marketing team" },
        { text: "Maintain brand consistency" },
      ],
    },
    {
      id: "ui-ux-designer",
      title: "UI/UX Designer",
      department: "Design",
      location: "On-Site",
      workType: "Full-time",
      description:
        "Design intuitive and delightful user experiences for our digital products.",
      requirements: [
        { text: "Experience with Figma, Sketch, or Adobe XD" },
        { text: "Strong understanding of UX principles" },
        { text: "User research and testing experience" },
        { text: "Portfolio showcasing UI/UX projects" },
        { text: "Knowledge of interaction design patterns" },
      ],
      responsibilities: [
        { text: "Design user interfaces and workflows" },
        { text: "Conduct user research and testing" },
        { text: "Create wireframes and prototypes" },
        { text: "Collaborate with development team" },
        { text: "Ensure design consistency across products" },
      ],
    },
    {
      id: "business-development",
      title: "Business Development Executive",
      department: "Business Development",
      location: "On-Site",
      workType: "Full-time",
      description:
        "Drive business growth through client acquisition, relationship building, and strategic partnerships.",
      requirements: [
        { text: "Proven sales and business development experience" },
        { text: "Excellent communication and negotiation skills" },
        { text: "Understanding of IT services industry" },
        { text: "Strong networking abilities" },
        { text: "Target-driven mindset" },
      ],
      responsibilities: [
        { text: "Identify and pursue new business opportunities" },
        { text: "Build and maintain client relationships" },
        { text: "Present company services to potential clients" },
        { text: "Negotiate contracts and close deals" },
        { text: "Achieve sales targets and KPIs" },
      ],
    },
    {
      id: "social-media-manager",
      title: "Social Media Manager",
      department: "Marketing",
      location: "On-Site",
      workType: "Full-time",
      description:
        "Manage our social media presence and create engaging content that builds our brand.",
      requirements: [
        { text: "Experience managing social media platforms" },
        { text: "Content creation and copywriting skills" },
        { text: "Understanding of social media analytics" },
        { text: "Knowledge of current digital trends" },
        { text: "Creative thinking and strategic planning" },
      ],
      responsibilities: [
        { text: "Develop and execute social media strategy" },
        { text: "Create engaging content for various platforms" },
        { text: "Monitor and respond to social media engagement" },
        { text: "Analyze performance metrics" },
        { text: "Stay updated on social media trends" },
      ],
    },
    {
      id: "qa-testers",
      title: "QA Tester",
      department: "Quality Assurance",
      location: "On-Site",
      workType: "Full-time",
      description:
        "Ensure the quality and reliability of our products through comprehensive testing.",
      requirements: [
        { text: "Experience in software testing" },
        { text: "Knowledge of testing methodologies" },
        { text: "Familiarity with testing tools" },
        { text: "Attention to detail and analytical skills" },
        { text: "Understanding of SDLC processes" },
      ],
      responsibilities: [
        { text: "Perform manual and automated testing" },
        { text: "Identify and document bugs and issues" },
        { text: "Create and execute test plans" },
        { text: "Collaborate with development team" },
        { text: "Ensure product quality standards" },
      ],
    },
  ];

  const toggleJob = (jobId: string) => {
    setExpandedJob(expandedJob === jobId ? null : jobId);
  };

  return (
    <section className={styles.opportunitiesSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.mainTitle}>
            CURRENT OPPORTUNITIES AT 10TURTLE
          </h2>
          <p className={styles.subtitle}>Join Our Growing Team</p>
          <p className={styles.description}>
            We're always looking for talented individuals who are passionate
            about technology and eager to make an impact. Whether you're a
            seasoned professional or a fresh graduate with potential, 10turtle
            offers exciting career opportunities.
          </p>
          <div className={styles.filterTags}>
            <span className={styles.tag}>
              <svg
                className={styles.tagIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              On-site only
            </span>
            <span className={styles.tag}>
              <svg
                className={styles.tagIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Full-time
            </span>
          </div>
        </div>

        <div className={styles.jobsList}>
          {jobListings.map((job) => (
            <div
              key={job.id}
              className={`${styles.jobCard} ${
                expandedJob === job.id ? styles.expanded : ""
              }`}
            >
              <div
                className={styles.jobHeader}
                onClick={() => toggleJob(job.id)}
              >
                <div className={styles.jobTitleSection}>
                  <h3 className={styles.jobTitle}>{job.title}</h3>
                  <div className={styles.jobMeta}>
                    <span className={styles.metaItem}>
                      <svg
                        className={styles.metaIcon}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                      {job.department}
                    </span>
                    <span className={styles.metaItem}>
                      <svg
                        className={styles.metaIcon}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      {job.location}
                    </span>
                    <span className={styles.metaItem}>
                      <svg
                        className={styles.metaIcon}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {job.workType}
                    </span>
                  </div>
                  <p className={styles.jobDescription}>{job.description}</p>
                </div>
                <button className={styles.expandButton}>
                  <svg
                    className={styles.expandIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              {expandedJob === job.id && (
                <div className={styles.jobDetails}>
                  <div className={styles.detailsGrid}>
                    <div className={styles.detailColumn}>
                      <h4 className={styles.detailTitle}>Requirements</h4>
                      <ul className={styles.detailList}>
                        {job.requirements.map((req, index) => (
                          <li key={index} className={styles.detailItem}>
                            <span className={styles.bullet}>•</span>
                            <span>{req.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.detailColumn}>
                      <h4 className={styles.detailTitle}>Responsibilities</h4>
                      <ul className={styles.detailList}>
                        {job.responsibilities.map((resp, index) => (
                          <li key={index} className={styles.detailItem}>
                            <span className={styles.bullet}>•</span>
                            <span>{resp.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <a href="mailto:hr@10turtle.com">
                    <button className={styles.applyButton}>
                      Apply For This Position
                    </button>
                  </a>
                </div>
              )}
            </div>
          ))}
          <p className={styles.noRoleMessage}>
            Don't see your role? We're always interested in connecting with
            exceptional talent. Send us your resume at <b>hr@10turtle.com</b>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CurrentOpportunities;
