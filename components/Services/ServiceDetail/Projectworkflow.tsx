import React, { useState } from "react";
import styles from "./ProjectWorkflow.module.scss";

const ProjectWorkflow = () => {
  // State for expanded sections
  const [isExpanded, setIsExpanded] = useState(true);
  const [expandedRequirements, setExpandedRequirements] = useState(null);

  // Toggle functions
  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const toggleRequirements = (stepIndex: any) => {
    if (expandedRequirements === stepIndex) {
      setExpandedRequirements(null);
    } else {
      setExpandedRequirements(stepIndex);
    }
  };

  // Workflow data
  const workflowSteps = [
    {
      title:
        "After purchasing the project, send requirements so Writi can Start the project.",
      description:
        "Delivery time starts when Writi receives requirements from you.",
      hasRequirements: true,
      requirementsContent: "Requirements content would go here...",
    },
    {
      title: "10turtle works on your project following the steps below.",
      description: "Revisions may occur after the delivery date.",
      hasPhases: true,
      phases: [
        {
          name: "Design Phase",
          description:
            'Based on the information gathered, will put together what we call a Homepage "mockup". Once reviewed and approved, we get to work. 1.Receive initial design mock up Of homepage 2.Make revisions 3.Approve design mockup & move to the next phase!',
        },
        {
          name: "Programming Phase",
          description:
            'Once the site "mockup" has been reviewed and approved, we will bring your design to life. 1. Receive demo version of website on our hosted server 2. Design the rest pages in the hosted server. 3.Approve demo and move to the next phase!',
        },
        {
          name: "Revision Process",
          description:
            "You can request a revision on any page of the website during development based on your package. we will provide revision on the existing scope Of work, We do not work on new feature requirements. yes, we will surely change small things or content",
        },
        {
          name: "Live Phase",
          description:
            "Once the revision round finishes and everything is approved. We will upload the new site to your domain and test everything on the live site and fix anything during make site live as well.",
        },
      ],
    },
    {
      title:
        "After purchasing the project, send requirements so Writi can Start the project.",
      description:
        "Delivery time starts when Writi receives requirements from you.",
      hasRequirements: true,
      requirementsContent: "Requirements content would go here...",
    },
  ];

  return (
    <div className={styles.workflowContainer}>
      <div className={styles.border}></div>

      <h1 className={styles.title}>Steps for completing your project</h1>

      {workflowSteps.map((step, index) => (
        <div className={styles.step} key={index}>
          <div className={styles.stepHeader}>
            <div className={styles.stepNumber}>{index + 1}</div>
            <div className={styles.stepContent}>
              <h2 className={styles.stepTitle}>{step.title}</h2>

              {step.description && (
                <p className={styles.stepDescription}>{step.description}</p>
              )}

              {step.hasRequirements && (
                <>
                  <button
                    className={styles.toggleButton}
                    onClick={() => toggleRequirements(index)}
                  >
                    View requirements{" "}
                    <img src="/service/downs.png" alt="down" />
                  </button>

                  {expandedRequirements === index && (
                    <div className={styles.requirementsContent}>
                      <p>{step.requirementsContent}</p>
                    </div>
                  )}
                </>
              )}

              {step.hasPhases && isExpanded && (
                <div className={styles.phasesList}>
                  {step.phases.map((phase, phaseIndex) => (
                    <div className={styles.phase} key={phaseIndex}>
                      <div className={styles.phaseHeader}>
                        <div className={styles.phaseIcon}>
                          <img src="/service/true.png" alt="true" />
                        </div>
                        <h3 className={styles.phaseName}>{phase.name}</h3>
                      </div>
                      <p className={styles.phaseDescription}>
                        {phase.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {step.hasPhases && (
                <button className={styles.toggleButton} onClick={toggleExpand}>
                  {isExpanded ? "Show less" : "Show more"}
                  <img src="/service/downs.png" alt="down" />
                </button>
              )}
              {/* 
              {step.hasFeedbackLink && (
                <p className={styles.feedbackLink}>{step.feedbackLinkText}</p>
              )} */}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectWorkflow;
