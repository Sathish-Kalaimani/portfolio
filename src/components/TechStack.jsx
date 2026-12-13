import { FaReact, FaJava, FaAngular, FaPython, FaDocker, FaGitAlt, FaMicrosoft } from "react-icons/fa";
import { 
  SiSpringboot, 
  SiMysql, 
  SiJavascript, 
  SiKubernetes, 
  SiGooglecloud,
  SiTypescript,
  SiJenkins,
  SiPostgresql,
  SiGithubcopilot,
  SiClaude,
  SiWalmart
} from "react-icons/si";
import { motion } from "framer-motion";

const skillColor = "#61dafb";

const skillGroups = [
  {
    skills: [
      { name: "GitHub Copilot", icon: <SiGithubcopilot color="#fff" size={30} /> },
  {
    name: "Microsoft Copilot",
    icon: <img className="ai-brand-icon" src={`${process.env.PUBLIC_URL}/copilot-color.svg`} alt="" aria-hidden="true" />,
  },
    { name: "ChatGPT (OpenAI)", icon: <img className="ai-brand-icon" src={`${process.env.PUBLIC_URL}/openai-icon.svg`} alt="" aria-hidden="true" /> },
    { name: "Claude", icon: <SiClaude color="#d97757" size={30} /> },
    { name: "Wibey (Walmart AI)", icon: <SiWalmart color="#0071ce" size={30} /> },
      { name: "Java", icon: <FaJava color={skillColor} size={30} /> },
      { name: "JavaScript", icon: <SiJavascript color={skillColor} size={30} /> },
      { name: "TypeScript", icon: <SiTypescript color={skillColor} size={30} /> },
      { name: "Python", icon: <FaPython color={skillColor} size={30} /> },
      { name: "Spring Boot", icon: <SiSpringboot color={skillColor} size={30} /> },
      { name: "React", icon: <FaReact color={skillColor} size={30} /> },
      { name: "Angular", icon: <FaAngular color={skillColor} size={30} /> },
      { name: "Azure", icon: <FaMicrosoft color={skillColor} size={30} /> },
      { name: "GCP", icon: <SiGooglecloud color={skillColor} size={30} /> },
      { name: "PostgreSQL", icon: <SiPostgresql color={skillColor} size={30} /> },
      { name: "MySQL", icon: <SiMysql color={skillColor} size={30} /> },
      { name: "Git", icon: <FaGitAlt color={skillColor} size={30} /> },
      { name: "Jenkins", icon: <SiJenkins color={skillColor} size={30} /> },
      { name: "Docker", icon: <FaDocker color={skillColor} size={30} /> },
      { name: "Kubernetes", icon: <SiKubernetes color={skillColor} size={30} /> },
    ],
  }
];

const additionalSkills = [
  "JPA/Hibernate",
  "Selenium",
  "Cucumber",
  "Databricks",
  "Cassandra",
  "SQL Server",
  "SAP HANA",
  "IBM MQ",
  "JMS",
  "Splunk",
  "PCF/WCNP",
];

export function TechStack() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  };

  return (
    <section id="stack" className="section skills">
      <h3>SKILLS</h3>
      <div className="ai-tools-group">
        <h4>AI &amp; Developer Tools</h4>
        <motion.div
          className="ai-tools-logos"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={containerVariants}
        >
        </motion.div>
      </div>

      {skillGroups.map((group) => (
        <div className="skill-group" key={group.name}>
          <h4 className="skill-group-title">{group.name}</h4>
          <motion.div
            className="skills-logos"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={containerVariants}
          >
            {group.skills.map((skill) => (
              <motion.div
                key={skill.name}
                className="skill-item"
                title={skill.name}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {skill.icon}
                <span className="skill-label">{skill.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      ))}

      <div className="supplemental-skills" aria-label="Additional skills">
        {additionalSkills.map((skill) => (
          <span key={skill} className="supplemental-skill">{skill}</span>
        ))}
      </div>
    </section>
  );
}