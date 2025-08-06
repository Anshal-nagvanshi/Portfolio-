import SingleExperience from "./SingleExperience";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const experiences = [
  {
    job: "Full Stack Developer",
    company: "Personal Projects",
    date: "2025 - Present",
    responsibilities: [
      "Building responsive web applications using MERN stack (MongoDB, Express.js, React, Node.js).",
      "Creating dynamic user interfaces with modern design principles.",
    ],
  },
  {
    job: "Web Developer",
    company: "Freelance Projects",
    date: "2025 - Present",
    responsibilities: [
      "Working with TypeScript, PHP, and MySQL for full-stack development.",
      "Building clean, maintainable code with best practices.",
      "Delivering smooth user experiences with solid database support.",
    ],
  },
  {
    job: "Portfolio Development",
    company: "Self-Learning Projects",
    date: "2025 - Present",
    responsibilities: [
      "Creating showcase projects to demonstrate technical skills.",
      "Experimenting with different technologies and frameworks.",
      "Building a strong foundation in full-stack development.",
    ],
  },
];

const AllExperiences = () => {
  return (
    <div className="flex md:flex-row sm:flex-col items-center justify-between">
      {experiences.map((experience, index) => {
        return (
          <>
            <SingleExperience key={index} experience={experience} />
            {index < 2 ? (
              <motion.div
                variants={fadeIn("right", 0)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.7 }}
              >
                <FaArrowRightLong className="text-6xl text-orange lg:block sm:hidden" />
              </motion.div>
            ) : (
              ""
            )}
          </>
        );
      })}
    </div>
  );
};

export default AllExperiences;
