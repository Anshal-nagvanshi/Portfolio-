import { Link } from "react-scroll";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
      <h2 className="text-6xl text-accent mb-10">About Me</h2>
      <p className="text-textSecondary">
        I'm Anshal, a passionate Full Stack Developer with 4 months of experience
        in web development. I specialize in both front-end and back-end technologies,
        creating complete web solutions from concept to deployment. I love building
        responsive and user-friendly applications that solve real-world problems.
        My journey in tech is driven by continuous learning and staying updated
        with the latest technologies and best practices. I enjoy collaborating
        with teams and contributing to innovative projects that make a difference.
      </p>
      <button className="border border-primary rounded-full py-2 px-4 text-lg flex gap-2 items-center mt-10 hover:bg-primary transition-all duration-500 cursor-pointer md:self-start sm:self-center">
        <Link
          spy={true}
          smooth={true}
          duration={500}
          offset={-120}
          to="projects"
          className="cursor-pointer text-textPrimary hover:text-accent transition-all duration-500"
        >
          My Projects
        </Link>
      </button>
    </div>
  );
};

export default AboutMeText;
