import React from "react";

interface ButtonProps {
  href: string;
  text: string;
  variant?: "default" | "white"; // default = blue bg, white = white border/text
}

const Button: React.FC<ButtonProps> = ({ href, text, variant = "default" }) => {
  return (
    <>
      <a
        href={href}
        className={`Progress-module--newBtn--d0189 ${
          variant === "white" ? "Progress-module--white--628f0" : ""
        }`}
      >
        {text}
      </a>

      {/* CSS inside same file */}
      <style>{`
        .Progress-module--newBtn--d0189 {
          border-radius: 50px;
          color: #000;
          cursor: pointer;
          padding: 18px 64px 18px 20px;
          position: relative;
          text-decoration: none;
          transition: all 0.6s ease;
          width: 189px;
          font-family: Arial, sans-serif;
          font-size: 16px;
          font-weight: 600;
          display: inline-block;
          overflow: hidden;
          border: 1px solid transparent;
        }

        .Progress-module--white--628f0 {
          border: 1px solid #fff !important;
          color: #fff !important;
        }

        .Progress-module--newBtn--d0189:before {
          background: #2276ff !important;
          border-radius: 5em;
          bottom: 0;
          content: "";
          margin: 2px;
          position: absolute;
          right: 0;
          top: 0;
          transition: all 0.5s;
          width: 52px;
          z-index: -1;
        }

        .Progress-module--white--628f0.Progress-module--newBtn--d0189:before {
          background: #000 !important;
        }

        .Progress-module--newBtn--d0189:after {
          content: url(https://invozone-backend.s3.us-east-1.amazonaws.com/Vector_Stroke_123158fa91.png);
          position: absolute;
          right: -15px;
          top: 50%;
          transform: translateY(-50%);
          transition: transform 0.2s ease;
          width: 20px;
          height: 20px;
          z-index: 1;
        }

        .Progress-module--newBtn--d0189:hover:before {
          width: 100%;
        }

        .Progress-module--newBtn--d0189:hover:after {
          transform: translateY(-50%) translateX(5px);
        }
      `}</style>
    </>
  );
};

export default Button;
