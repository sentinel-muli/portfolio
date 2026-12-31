import React from 'react';

export interface GradientTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  colors?: string[];
  animationSpeed?: number;
  variant?: 'linear' | 'radial';
  glow?: number;
  className?: string;
  children: React.ReactNode;
}

export const GradientText: React.FC<GradientTextProps> = ({
  colors = ['#5227FF', '#FF9FFC', '#B497CF'],
  animationSpeed = 8,
  variant = 'linear',
  glow = 0,
  className = '',
  children,
  style = {},
  ...props
}) => {
  // Construct the gradient string
  // Append the first color to the end to ensure seamless looping
  const loopColors = [...colors, colors[0]].join(', ');

  const gradientBackground =
    variant === 'radial'
      ? `radial-gradient(circle at 50% 50%, ${colors.join(', ')})`
      : `linear-gradient(90deg, ${loopColors})`;

  const glowStyle: React.CSSProperties =
    glow > 0
      ? {
          filter: `drop-shadow(0 0 ${glow}px ${colors[1] || colors[0]})`,
        }
      : {};

  return (
    <>
      <style>
        {`
          @keyframes gradientTextShift {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .animated-gradient-text {
              animation: none !important;
            }
          }
        `}
      </style>
      <span
        className={`animated-gradient-text inline-block ${className}`}
        style={{
          backgroundImage: gradientBackground,
          backgroundSize: variant === 'radial' ? '200% 200%' : '300% 100%',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
          animation: `gradientTextShift ${animationSpeed}s ease infinite`,
          ...glowStyle,
          ...style,
        }}
        {...props}
      >
        {children}
      </span>
    </>
  );
};

export default GradientText;
