import ExperienceInfo from "./ExperienceInfo";

const ExperienceTopLeft = () => {
  return (
    <div className="flex flex-col gap-6 w-[300px]">
      <p className="text-primary font-bold uppercase text-3xl font-special text-center">
        Since 2025
      </p>
      <div className="flex justify-center items-center gap-4">
        <ExperienceInfo number="4" text="Months" />
        <p className="font-bold text-6xl text-textMuted">-</p>
        <ExperienceInfo number="4" text="Projects" />
      </div>
      <p className="text-center text-textSecondary">
        With 4 months of focused experience building responsive and functional web
        applications.
      </p>
    </div>
  );
};

export default ExperienceTopLeft;
