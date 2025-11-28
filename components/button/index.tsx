"use client";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "primary" | "secondary" | "tertiary";
}

const styles = {
  primary: "bg-blue-500 text-white px-4 py-2 rounded-md",
  secondary: "bg-gray-500 text-white px-4 py-2 rounded-md",
  tertiary:
    "bg-transparent text-blue-500 px-4 py-2 rounded-md border border-blue-500",
};

export default function Button({
  children,
  onClick,
  disabled,
  type = "primary",
}: ButtonProps) {
  return (
    <button
      className={`p-d rounded-md cursor-pointer ${styles[type as keyof typeof styles]}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
