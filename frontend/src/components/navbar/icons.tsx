type IconProps = {
  filled?: boolean;
};

export const HomeIcon = ({ filled }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={1.8}
    stroke="currentColor"
    className="w-5 h-5"
  >
    {filled ? (
      <path
        d="M3 12L12 3l9 9v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9z"
        fill="currentColor"
        stroke="none"
      />
    ) : (
      <path d="M3 12L12 3l9 9v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9z" />
    )}
  </svg>
);

export const SpecialistIcon = ({ filled }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={1.8}
    stroke="currentColor"
    className="w-5 h-5"
  >
    {filled ? (
      <>
        <circle cx="12" cy="8" r="4" fill="currentColor" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="currentColor" />
      </>
    ) : (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </>
    )}
  </svg>
);

export const AssessmentIcon = ({ filled }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={1.8}
    stroke="currentColor"
    className="w-5 h-5"
  >
    <path
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      fill={filled ? "currentColor" : "none"}
    />
  </svg>
);

export const EducationIcon = ({ filled }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={1.8}
    stroke="currentColor"
    className="w-5 h-5"
  >
    <path
      d="M12 3L2 8l10 5 10-5-10-5zM2 13l10 5 10-5M2 18l10 5 10-5"
      fill={filled ? "currentColor" : "none"}
    />
  </svg>
);

export const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path
      d="M12 21C12 21 3 14.5 3 8.5C3 5.42 5.42 3 8.5 3C10.07 3 11.5 3.74 12 4.5C12.5 3.74 13.93 3 15.5 3C18.58 3 21 5.42 21 8.5C21 14.5 12 21 12 21Z"
      fill="#ffffff"
    />
    <polyline
      points="7,10 9,10 10,8 11.5,12.5 13,9.5 14,10 17,10"
      stroke="#b06ab3"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);